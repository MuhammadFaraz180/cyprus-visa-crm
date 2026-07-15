const pool = require('../config/database');
const { logActivity } = require('../utilities/activityLogger');

exports.createUniversity = async (req, res) => {
  try {
    const { name, slug, description, image, website, city, programs, tuition_fees, scholarships, eligibility, ranking, established_year, is_featured } = req.body;
    if (!name) {
      return res.status(400).json({ error: 'University name is required' });
    }
    const uniSlug = slug || name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
    const [result] = await pool.query(
      `INSERT INTO universities (name, slug, description, image, website, city, programs, tuition_fees, scholarships, eligibility, ranking, established_year, is_featured)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [name, uniSlug, description || null, image || null, website || null, city || null, programs || null, tuition_fees || null, scholarships || null, eligibility || null, ranking || null, established_year || null, is_featured || 0]
    );
    await logActivity(req.user.id, 'admin', 'university_created', `University "${name}" created`, req.ip);
    res.status(201).json({ message: 'University created successfully', id: result.insertId });
  } catch (error) {
    if (error.code === 'ER_DUP_ENTRY') {
      return res.status(400).json({ error: 'A university with this slug already exists' });
    }
    res.status(500).json({ error: 'Internal server error' });
  }
};

exports.getUniversities = async (req, res) => {
  try {
    const { page = 1, limit = 20, search } = req.query;
    const offset = (page - 1) * limit;
    let query = 'SELECT * FROM universities WHERE 1=1';
    let countQuery = 'SELECT COUNT(*) as total FROM universities WHERE 1=1';
    const params = [];
    const countParams = [];
    if (search) {
      query += ' AND (name LIKE ? OR city LIKE ?)';
      countQuery += ' AND (name LIKE ? OR city LIKE ?)';
      params.push(`%${search}%`, `%${search}%`);
      countParams.push(`%${search}%`, `%${search}%`);
    }
    query += ' ORDER BY name ASC LIMIT ? OFFSET ?';
    params.push(parseInt(limit), parseInt(offset));
    const [universities] = await pool.query(query, params);
    const [countResult] = await pool.query(countQuery, countParams);
    res.json({
      universities,
      pagination: { total: countResult[0].total, page: parseInt(page), limit: parseInt(limit), totalPages: Math.ceil(countResult[0].total / limit) }
    });
  } catch (error) {
    res.status(500).json({ error: 'Internal server error' });
  }
};

exports.getUniversityBySlug = async (req, res) => {
  try {
    const [unis] = await pool.query('SELECT * FROM universities WHERE slug = ?', [req.params.slug]);
    if (unis.length === 0) {
      return res.status(404).json({ error: 'University not found' });
    }
    res.json(unis[0]);
  } catch (error) {
    res.status(500).json({ error: 'Internal server error' });
  }
};

exports.updateUniversity = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, slug, description, image, website, city, programs, tuition_fees, scholarships, eligibility, ranking, established_year, is_featured } = req.body;
    await pool.query(
      `UPDATE universities SET name=?, slug=?, description=?, image=?, website=?, city=?, programs=?,
        tuition_fees=?, scholarships=?, eligibility=?, ranking=?, established_year=?, is_featured=? WHERE id=?`,
      [name, slug, description, image, website, city, programs, tuition_fees, scholarships, eligibility, ranking, established_year, is_featured || 0, id]
    );
    await logActivity(req.user.id, 'admin', 'university_updated', `University #${id} updated`, req.ip);
    res.json({ message: 'University updated successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Internal server error' });
  }
};

exports.deleteUniversity = async (req, res) => {
  try {
    await pool.query('DELETE FROM universities WHERE id = ?', [req.params.id]);
    await logActivity(req.user.id, 'admin', 'university_deleted', `University #${req.params.id} deleted`, req.ip);
    res.json({ message: 'University deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Internal server error' });
  }
};

// Public
exports.getFeaturedUniversities = async (req, res) => {
  try {
    const [unis] = await pool.query('SELECT * FROM universities WHERE is_active = 1 AND is_featured = 1 ORDER BY name ASC LIMIT 6');
    res.json(unis);
  } catch (error) {
    res.status(500).json({ error: 'Internal server error' });
  }
};

exports.getAllActiveUniversities = async (req, res) => {
  try {
    const { page = 1, limit = 12 } = req.query;
    const offset = (page - 1) * limit;
    const [unis] = await pool.query('SELECT * FROM universities WHERE is_active = 1 ORDER BY name ASC LIMIT ? OFFSET ?', [parseInt(limit), parseInt(offset)]);
    const [count] = await pool.query('SELECT COUNT(*) as total FROM universities WHERE is_active = 1');
    res.json({
      universities: unis,
      pagination: { total: count[0].total, page: parseInt(page), limit: parseInt(limit), totalPages: Math.ceil(count[0].total / limit) }
    });
  } catch (error) {
    res.status(500).json({ error: 'Internal server error' });
  }
};
