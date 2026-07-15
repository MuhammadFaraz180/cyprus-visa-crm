const pool = require('../config/database');

exports.createTestimonial = async (req, res) => {
  try {
    const { student_name, university, country, image, rating, testimonial, is_featured } = req.body;
    if (!student_name || !testimonial) {
      return res.status(400).json({ error: 'Student name and testimonial are required' });
    }
    const [result] = await pool.query(
      'INSERT INTO testimonials (student_name, university, country, image, rating, testimonial, is_featured) VALUES (?, ?, ?, ?, ?, ?, ?)',
      [student_name, university || null, country || 'Cyprus', image || null, rating || 5, testimonial, is_featured || 0]
    );
    res.status(201).json({ message: 'Testimonial created successfully', id: result.insertId });
  } catch (error) {
    res.status(500).json({ error: 'Internal server error' });
  }
};

exports.getTestimonials = async (req, res) => {
  try {
    const [testimonials] = await pool.query('SELECT * FROM testimonials ORDER BY created_at DESC');
    res.json(testimonials);
  } catch (error) {
    res.status(500).json({ error: 'Internal server error' });
  }
};

exports.updateTestimonial = async (req, res) => {
  try {
    const { id } = req.params;
    const { student_name, university, country, image, rating, testimonial, is_featured, is_active } = req.body;
    await pool.query(
      'UPDATE testimonials SET student_name=?, university=?, country=?, image=?, rating=?, testimonial=?, is_featured=?, is_active=? WHERE id=?',
      [student_name, university, country, image, rating, testimonial, is_featured, is_active, id]
    );
    res.json({ message: 'Testimonial updated successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Internal server error' });
  }
};

exports.deleteTestimonial = async (req, res) => {
  try {
    await pool.query('DELETE FROM testimonials WHERE id = ?', [req.params.id]);
    res.json({ message: 'Testimonial deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Internal server error' });
  }
};

// Public
exports.getActiveTestimonials = async (req, res) => {
  try {
    const [testimonials] = await pool.query('SELECT * FROM testimonials WHERE is_active = 1 ORDER BY created_at DESC');
    res.json(testimonials);
  } catch (error) {
    res.status(500).json({ error: 'Internal server error' });
  }
};
