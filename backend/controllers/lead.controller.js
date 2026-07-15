const pool = require('../config/database');
const { appendLeadToSheet, retryGoogleSheetsSync } = require('../utilities/googleSheets');
const { sendNewLeadNotification, sendStudentConfirmation } = require('../utilities/emailService');
const { logActivity } = require('../utilities/activityLogger');
const logger = require('../utilities/logger');

exports.createLead = async (req, res) => {
  try {
    const {
      full_name, phone, whatsapp, email, city, highest_qualification,
      passing_year, percentage_cgpa, preferred_intake, ielts_status,
      passport_available, work_experience, message
    } = req.body;

    if (!full_name || !phone || !email) {
      return res.status(400).json({ error: 'Full name, phone, and email are required' });
    }

    const [existingPhone] = await pool.query('SELECT id FROM leads WHERE phone = ?', [phone]);
    if (existingPhone.length > 0) {
      return res.status(400).json({ error: 'A lead with this phone number already exists' });
    }

    const [existingEmail] = await pool.query('SELECT id FROM leads WHERE email = ?', [email]);
    if (existingEmail.length > 0) {
      return res.status(400).json({ error: 'A lead with this email already exists' });
    }

    const [result] = await pool.query(
      `INSERT INTO leads (full_name, phone, whatsapp, email, city, highest_qualification,
        passing_year, percentage_cgpa, preferred_intake, ielts_status,
        passport_available, work_experience, message, study_destination, status)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'Cyprus', 'new')`,
      [full_name, phone, whatsapp || null, email, city || null, highest_qualification || null,
       passing_year || null, percentage_cgpa || null, preferred_intake || null, ielts_status || null,
       passport_available || 'No', work_experience || null, message || null]
    );

    const leadId = result.insertId;
    const [newLead] = await pool.query('SELECT * FROM leads WHERE id = ?', [leadId]);

    await logActivity(null, 'system', 'lead_created', `New lead created: ${full_name}`, req.ip);

    // Async: Google Sheets sync
    appendLeadToSheet(newLead[0]).then(() => {
      pool.query('UPDATE leads SET google_sheets_synced = 1 WHERE id = ?', [leadId]);
    }).catch(err => {
      logger.error('Google Sheets sync failed:', err.message);
      pool.query('UPDATE leads SET google_sheets_error = ? WHERE id = ?', [err.message, leadId]);
      // Retry
      setTimeout(() => retryGoogleSheetsSync(leadId), 5000);
    });

    // Async: Email notifications
    sendNewLeadNotification(newLead[0]).catch(err => logger.error('Admin notification failed:', err.message));
    sendStudentConfirmation(newLead[0]).catch(err => logger.error('Student confirmation failed:', err.message));

    res.status(201).json({
      message: 'Application submitted successfully! We will contact you soon.',
      lead: { id: leadId, full_name, phone, email }
    });
  } catch (error) {
    console.error('Create lead error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

exports.getLeads = async (req, res) => {
  try {
    const { page = 1, limit = 20, status, search, sort = 'created_at', order = 'DESC' } = req.query;
    const offset = (page - 1) * limit;
    let query = 'SELECT * FROM leads WHERE 1=1';
    let countQuery = 'SELECT COUNT(*) as total FROM leads WHERE 1=1';
    const params = [];
    const countParams = [];

    if (status) {
      query += ' AND status = ?';
      countQuery += ' AND status = ?';
      params.push(status);
      countParams.push(status);
    }
    if (search) {
      query += ' AND (full_name LIKE ? OR email LIKE ? OR phone LIKE ?)';
      countQuery += ' AND (full_name LIKE ? OR email LIKE ? OR phone LIKE ?)';
      const searchTerm = `%${search}%`;
      params.push(searchTerm, searchTerm, searchTerm);
      countParams.push(searchTerm, searchTerm, searchTerm);
    }

    const allowedSorts = ['created_at', 'full_name', 'status', 'updated_at'];
    const sortField = allowedSorts.includes(sort) ? sort : 'created_at';
    const sortOrder = order.toUpperCase() === 'ASC' ? 'ASC' : 'DESC';
    query += ` ORDER BY ${sortField} ${sortOrder} LIMIT ? OFFSET ?`;
    params.push(parseInt(limit), parseInt(offset));

    const [leads] = await pool.query(query, params);
    const [countResult] = await pool.query(countQuery, countParams);

    res.json({
      leads,
      pagination: {
        total: countResult[0].total,
        page: parseInt(page),
        limit: parseInt(limit),
        totalPages: Math.ceil(countResult[0].total / limit)
      }
    });
  } catch (error) {
    console.error('Get leads error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

exports.getLeadById = async (req, res) => {
  try {
    const [leads] = await pool.query('SELECT * FROM leads WHERE id = ?', [req.params.id]);
    if (leads.length === 0) {
      return res.status(404).json({ error: 'Lead not found' });
    }
    const [notes] = await pool.query('SELECT * FROM lead_notes WHERE lead_id = ? ORDER BY created_at DESC', [req.params.id]);
    const [followUps] = await pool.query('SELECT * FROM follow_ups WHERE lead_id = ? ORDER BY reminder_date DESC', [req.params.id]);
    const [appointments] = await pool.query('SELECT * FROM appointments WHERE lead_id = ? ORDER BY appointment_date DESC', [req.params.id]);
    res.json({ ...leads[0], notes, followUps, appointments });
  } catch (error) {
    res.status(500).json({ error: 'Internal server error' });
  }
};

exports.updateLead = async (req, res) => {
  try {
    const { id } = req.params;
    const [existing] = await pool.query('SELECT * FROM leads WHERE id = ?', [id]);
    if (existing.length === 0) {
      return res.status(404).json({ error: 'Lead not found' });
    }
    const {
      full_name, phone, whatsapp, email, city, highest_qualification,
      passing_year, percentage_cgpa, preferred_intake, ielts_status,
      passport_available, work_experience, message, status, assigned_to, assigned_type
    } = req.body;

    if (status && status !== existing[0].status) {
      await pool.query('UPDATE leads SET status = ? WHERE id = ?', [status, id]);
      await logActivity(req.user.id, req.user.role, 'status_changed', `Lead #${id} status changed from ${existing[0].status} to ${status}`, req.ip);
    }

    await pool.query(
      `UPDATE leads SET full_name = ?, phone = ?, whatsapp = ?, email = ?, city = ?,
        highest_qualification = ?, passing_year = ?, percentage_cgpa = ?, preferred_intake = ?,
        ielts_status = ?, passport_available = ?, work_experience = ?, message = ?,
        assigned_to = ?, assigned_type = ? WHERE id = ?`,
      [full_name || existing[0].full_name, phone || existing[0].phone, whatsapp || existing[0].whatsapp,
       email || existing[0].email, city || existing[0].city, highest_qualification || existing[0].highest_qualification,
       passing_year || existing[0].passing_year, percentage_cgpa || existing[0].percentage_cgpa,
       preferred_intake || existing[0].preferred_intake, ielts_status || existing[0].ielts_status,
       passport_available || existing[0].passport_available, work_experience || existing[0].work_experience,
       message || existing[0].message, assigned_to || existing[0].assigned_to, assigned_type || existing[0].assigned_type, id]
    );

    await logActivity(req.user.id, req.user.role, 'lead_updated', `Lead #${id} updated`, req.ip);
    res.json({ message: 'Lead updated successfully' });
  } catch (error) {
    console.error('Update lead error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

exports.deleteLead = async (req, res) => {
  try {
    const { id } = req.params;
    const [existing] = await pool.query('SELECT * FROM leads WHERE id = ?', [id]);
    if (existing.length === 0) {
      return res.status(404).json({ error: 'Lead not found' });
    }
    await pool.query('DELETE FROM leads WHERE id = ?', [id]);
    await logActivity(req.user.id, req.user.role, 'lead_deleted', `Lead #${id} deleted`, req.ip);
    res.json({ message: 'Lead deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Internal server error' });
  }
};

exports.assignLead = async (req, res) => {
  try {
    const { id } = req.params;
    const { assigned_to, assigned_type } = req.body;
    await pool.query('UPDATE leads SET assigned_to = ?, assigned_type = ? WHERE id = ?', [assigned_to, assigned_type, id]);
    await logActivity(req.user.id, req.user.role, 'lead_assigned', `Lead #${id} assigned to ${assigned_type} #${assigned_to}`, req.ip);
    res.json({ message: 'Lead assigned successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Internal server error' });
  }
};

exports.addNote = async (req, res) => {
  try {
    const { id } = req.params;
    const { note } = req.body;
    if (!note) {
      return res.status(400).json({ error: 'Note is required' });
    }
    await pool.query(
      'INSERT INTO lead_notes (lead_id, user_id, user_type, note) VALUES (?, ?, ?, ?)',
      [id, req.user.id, req.user.role, note]
    );
    res.status(201).json({ message: 'Note added successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Internal server error' });
  }
};

exports.exportLeads = async (req, res) => {
  try {
    const { format = 'csv', status, search } = req.query;
    let query = 'SELECT * FROM leads WHERE 1=1';
    const params = [];
    if (status) {
      query += ' AND status = ?';
      params.push(status);
    }
    if (search) {
      query += ' AND (full_name LIKE ? OR email LIKE ? OR phone LIKE ?)';
      const searchTerm = `%${search}%`;
      params.push(searchTerm, searchTerm, searchTerm);
    }
    query += ' ORDER BY created_at DESC';
    const [leads] = await pool.query(query, params);

    if (format === 'csv') {
      const headers = 'ID,Full Name,Phone,WhatsApp,Email,City,Qualification,Passing Year,Percentage/CGPA,Intake,IELTS,Passport,Work Exp,Message,Destination,Status,Created At\n';
      const csvData = leads.map(l =>
        `${l.id},"${l.full_name}","${l.phone}","${l.whatsapp || ''}","${l.email}","${l.city || ''}","${l.highest_qualification || ''}","${l.passing_year || ''}","${l.percentage_cgpa || ''}","${l.preferred_intake || ''}","${l.ielts_status || ''}","${l.passport_available || ''}","${l.work_experience || ''}","${(l.message || '').replace(/"/g, '""')}","${l.study_destination || ''}","${l.status}","${l.created_at}"`
      ).join('\n');
      res.setHeader('Content-Type', 'text/csv');
      res.setHeader('Content-Disposition', 'attachment; filename=leads.csv');
      res.send(headers + csvData);
    } else {
      res.json({ leads });
    }
  } catch (error) {
    res.status(500).json({ error: 'Internal server error' });
  }
};
