const pool = require('../config/database');
const { logActivity } = require('../utilities/activityLogger');

exports.createBlog = async (req, res) => {
  try {
    const { title, slug, content, excerpt, featured_image, seo_title, meta_description, status } = req.body;
    if (!title || !content) {
      return res.status(400).json({ error: 'Title and content are required' });
    }
    const blogSlug = slug || title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
    const [result] = await pool.query(
      `INSERT INTO blogs (title, slug, content, excerpt, featured_image, seo_title, meta_description, author_id, status)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [title, blogSlug, content, excerpt || null, featured_image || null, seo_title || title, meta_description || excerpt || '', req.user.id, status || 'draft']
    );
    await logActivity(req.user.id, 'admin', 'blog_created', `Blog "${title}" created`, req.ip);
    res.status(201).json({ message: 'Blog created successfully', id: result.insertId });
  } catch (error) {
    if (error.code === 'ER_DUP_ENTRY') {
      return res.status(400).json({ error: 'A blog with this slug already exists' });
    }
    res.status(500).json({ error: 'Internal server error' });
  }
};

exports.getBlogs = async (req, res) => {
  try {
    const { page = 1, limit = 10, status, search } = req.query;
    const offset = (page - 1) * limit;
    let query = 'SELECT * FROM blogs WHERE 1=1';
    let countQuery = 'SELECT COUNT(*) as total FROM blogs WHERE 1=1';
    const params = [];
    const countParams = [];
    if (status) {
      query += ' AND status = ?';
      countQuery += ' AND status = ?';
      params.push(status);
      countParams.push(status);
    }
    if (search) {
      query += ' AND (title LIKE ? OR content LIKE ?)';
      countQuery += ' AND (title LIKE ? OR content LIKE ?)';
      params.push(`%${search}%`, `%${search}%`);
      countParams.push(`%${search}%`, `%${search}%`);
    }
    query += ' ORDER BY created_at DESC LIMIT ? OFFSET ?';
    params.push(parseInt(limit), parseInt(offset));
    const [blogs] = await pool.query(query, params);
    const [countResult] = await pool.query(countQuery, countParams);
    res.json({
      blogs,
      pagination: {
        total: countResult[0].total,
        page: parseInt(page),
        limit: parseInt(limit),
        totalPages: Math.ceil(countResult[0].total / limit)
      }
    });
  } catch (error) {
    res.status(500).json({ error: 'Internal server error' });
  }
};

exports.getBlogBySlug = async (req, res) => {
  try {
    const [blogs] = await pool.query('SELECT * FROM blogs WHERE slug = ?', [req.params.slug]);
    if (blogs.length === 0) {
      return res.status(404).json({ error: 'Blog not found' });
    }
    await pool.query('UPDATE blogs SET views = views + 1 WHERE id = ?', [blogs[0].id]);
    res.json(blogs[0]);
  } catch (error) {
    res.status(500).json({ error: 'Internal server error' });
  }
};

exports.getBlogById = async (req, res) => {
  try {
    const [blogs] = await pool.query('SELECT * FROM blogs WHERE id = ?', [req.params.id]);
    if (blogs.length === 0) {
      return res.status(404).json({ error: 'Blog not found' });
    }
    res.json(blogs[0]);
  } catch (error) {
    res.status(500).json({ error: 'Internal server error' });
  }
};

exports.updateBlog = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, slug, content, excerpt, featured_image, seo_title, meta_description, status } = req.body;
    await pool.query(
      `UPDATE blogs SET title = ?, slug = ?, content = ?, excerpt = ?, featured_image = ?,
        seo_title = ?, meta_description = ?, status = ? WHERE id = ?`,
      [title, slug, content, excerpt, featured_image, seo_title, meta_description, status, id]
    );
    await logActivity(req.user.id, 'admin', 'blog_updated', `Blog #${id} updated`, req.ip);
    res.json({ message: 'Blog updated successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Internal server error' });
  }
};

exports.deleteBlog = async (req, res) => {
  try {
    const { id } = req.params;
    await pool.query('DELETE FROM blogs WHERE id = ?', [id]);
    await logActivity(req.user.id, 'admin', 'blog_deleted', `Blog #${id} deleted`, req.ip);
    res.json({ message: 'Blog deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Internal server error' });
  }
};

// Public: get published blogs
exports.getPublishedBlogs = async (req, res) => {
  try {
    const { page = 1, limit = 10 } = req.query;
    const offset = (page - 1) * limit;
    const [blogs] = await pool.query(
      'SELECT id, title, slug, excerpt, featured_image, seo_title, meta_description, views, created_at FROM blogs WHERE status = ? ORDER BY created_at DESC LIMIT ? OFFSET ?',
      ['published', parseInt(limit), parseInt(offset)]
    );
    const [countResult] = await pool.query('SELECT COUNT(*) as total FROM blogs WHERE status = ?', ['published']);
    res.json({
      blogs,
      pagination: {
        total: countResult[0].total,
        page: parseInt(page),
        limit: parseInt(limit),
        totalPages: Math.ceil(countResult[0].total / limit)
      }
    });
  } catch (error) {
    res.status(500).json({ error: 'Internal server error' });
  }
};
