const { google } = require('googleapis');
const logger = require('./logger');

let sheetsClient = null;

const getGoogleSheetsClient = () => {
  if (sheetsClient) return sheetsClient;
  const privateKey = process.env.GOOGLE_SHEETS_PRIVATE_KEY;
  const clientEmail = process.env.GOOGLE_SHEETS_CLIENT_EMAIL;
  if (!privateKey || !clientEmail) {
    logger.warn('Google Sheets credentials not configured');
    return null;
  }
  const auth = new google.auth.GoogleAuth({
    credentials: {
      private_key: privateKey.replace(/\\n/g, '\n'),
      client_email: clientEmail,
    },
    scopes: ['https://www.googleapis.com/auth/spreadsheets'],
  });
  sheetsClient = google.sheets({ version: 'v4', auth });
  return sheetsClient;
};

const appendLeadToSheet = async (lead) => {
  try {
    const sheets = getGoogleSheetsClient();
    if (!sheets) {
      throw new Error('Google Sheets client not configured');
    }
    const spreadsheetId = process.env.GOOGLE_SHEETS_SPREADSHEET_ID;
    if (!spreadsheetId) {
      throw new Error('Google Sheets spreadsheet ID not configured');
    }
    const values = [
      [
        lead.id,
        lead.full_name,
        lead.phone,
        lead.whatsapp || '',
        lead.email,
        lead.city || '',
        lead.highest_qualification || '',
        lead.passing_year || '',
        lead.percentage_cgpa || '',
        lead.preferred_intake || '',
        lead.ielts_status || '',
        lead.passport_available || '',
        lead.work_experience || '',
        lead.message || '',
        lead.study_destination || 'Cyprus',
        lead.status,
        new Date(lead.created_at).toLocaleString()
      ]
    ];
    await sheets.spreadsheets.values.append({
      spreadsheetId,
      range: 'Leads!A:Q',
      valueInputOption: 'RAW',
      insertDataOption: 'INSERT_ROWS',
      resource: { values }
    });
    logger.info(`Lead ${lead.id} synced to Google Sheets`);
    return true;
  } catch (error) {
    logger.error(`Google Sheets sync failed for lead ${lead.id}:`, error.message);
    throw error;
  }
};

const retryGoogleSheetsSync = async (leadId, maxRetries = 3) => {
  const pool = require('../config/database');
  for (let attempt = 1; attempt <= maxRetries; attempt++) {
    try {
      const [leads] = await pool.query('SELECT * FROM leads WHERE id = ?', [leadId]);
      if (leads.length === 0) return false;
      await appendLeadToSheet(leads[0]);
      await pool.query('UPDATE leads SET google_sheets_synced = 1, google_sheets_error = NULL WHERE id = ?', [leadId]);
      return true;
    } catch (error) {
      logger.error(`Retry ${attempt}/${maxRetries} failed for lead ${leadId}:`, error.message);
      if (attempt === maxRetries) {
        await pool.query('UPDATE leads SET google_sheets_error = ? WHERE id = ?', [error.message, leadId]);
        return false;
      }
      await new Promise(resolve => setTimeout(resolve, 1000 * attempt));
    }
  }
  return false;
};

module.exports = { appendLeadToSheet, retryGoogleSheetsSync };
