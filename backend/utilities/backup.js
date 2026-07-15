const pool = require('../config/database');
const fs = require('fs');
const path = require('path');

const createBackup = async () => {
  const backupDir = path.join(__dirname, '..', 'backups');
  if (!fs.existsSync(backupDir)) {
    fs.mkdirSync(backupDir, { recursive: true });
  }
  const date = new Date().toISOString().split('T')[0];
  const backupFile = path.join(backupDir, `backup_${date}.sql`);
  try {
    const tables = ['admins', 'agents', 'users', 'leads', 'lead_notes', 'appointments', 'follow_ups', 'blogs', 'testimonials', 'universities', 'contact_submissions', 'activity_logs', 'settings'];
    let sqlDump = `-- Cyprus Visa CRM Database Backup\n-- Date: ${new Date().toISOString()}\n\n`;
    for (const table of tables) {
      const [rows] = await pool.query(`SELECT * FROM ${table}`);
      if (rows.length > 0) {
        sqlDump += `-- Table: ${table}\n`;
        sqlDump += `TRUNCATE TABLE ${table};\n`;
        for (const row of rows) {
          const values = Object.values(row).map(v => v === null ? 'NULL' : typeof v === 'string' ? `'${v.replace(/'/g, "\\'")}'` : v);
          sqlDump += `INSERT INTO ${table} VALUES (${values.join(', ')});\n`;
        }
        sqlDump += '\n';
      }
    }
    fs.writeFileSync(backupFile, sqlDump);
    console.log(`Backup created: ${backupFile}`);
    return backupFile;
  } catch (error) {
    console.error('Backup failed:', error);
    throw error;
  }
};

module.exports = { createBackup };
