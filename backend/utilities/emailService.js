const nodemailer = require('nodemailer');
const logger = require('./logger');

let transporter = null;

const getTransporter = () => {
  if (transporter) return transporter;
  if (!process.env.SMTP_HOST || !process.env.SMTP_USER) {
    logger.warn('Email configuration not set up');
    return null;
  }
  transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: parseInt(process.env.SMTP_PORT || '587'),
    secure: false,
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASSWORD,
    },
  });
  return transporter;
};

const sendEmail = async (to, subject, html) => {
  try {
    const transport = getTransporter();
    if (!transport) {
      logger.warn('Email not sent - SMTP not configured');
      return false;
    }
    await transport.sendMail({
      from: process.env.EMAIL_FROM || process.env.SMTP_USER,
      to,
      subject,
      html
    });
    logger.info(`Email sent to ${to}: ${subject}`);
    return true;
  } catch (error) {
    logger.error('Email send failed:', error.message);
    return false;
  }
};

const sendNewLeadNotification = async (lead) => {
  const adminEmail = process.env.COMPANY_EMAIL || process.env.SMTP_USER;
  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
      <h2 style="color: #1e40af;">New Lead Received</h2>
      <table style="width: 100%; border-collapse: collapse;">
        <tr><td style="padding: 8px; font-weight: bold;">Name:</td><td style="padding: 8px;">${lead.full_name}</td></tr>
        <tr><td style="padding: 8px; font-weight: bold;">Email:</td><td style="padding: 8px;">${lead.email}</td></tr>
        <tr><td style="padding: 8px; font-weight: bold;">Phone:</td><td style="padding: 8px;">${lead.phone}</td></tr>
        <tr><td style="padding: 8px; font-weight: bold;">WhatsApp:</td><td style="padding: 8px;">${lead.whatsapp || 'N/A'}</td></tr>
        <tr><td style="padding: 8px; font-weight: bold;">City:</td><td style="padding: 8px;">${lead.city || 'N/A'}</td></tr>
        <tr><td style="padding: 8px; font-weight: bold;">Qualification:</td><td style="padding: 8px;">${lead.highest_qualification || 'N/A'}</td></tr>
        <tr><td style="padding: 8px; font-weight: bold;">Intake:</td><td style="padding: 8px;">${lead.preferred_intake || 'N/A'}</td></tr>
        <tr><td style="padding: 8px; font-weight: bold;">Message:</td><td style="padding: 8px;">${lead.message || 'N/A'}</td></tr>
      </table>
      <p style="margin-top: 16px;"><a href="${process.env.FRONTEND_URL}/admin/leads/${lead.id}" style="background: #1e40af; color: white; padding: 10px 20px; text-decoration: none; border-radius: 5px;">View Lead</a></p>
    </div>
  `;
  await sendEmail(adminEmail, 'New Lead - Study Cyprus Consultancy', html);
};

const sendStudentConfirmation = async (lead) => {
  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
      <h2 style="color: #1e40af;">Thank You for Your Interest!</h2>
      <p>Dear ${lead.full_name},</p>
      <p>Thank you for your interest in studying in Cyprus. We have received your application and our team will contact you shortly.</p>
      <p>Your application details:</p>
      <table style="width: 100%; border-collapse: collapse;">
        <tr><td style="padding: 8px; font-weight: bold;">Name:</td><td style="padding: 8px;">${lead.full_name}</td></tr>
        <tr><td style="padding: 8px; font-weight: bold;">Email:</td><td style="padding: 8px;">${lead.email}</td></tr>
        <tr><td style="padding: 8px; font-weight: bold;">Phone:</td><td style="padding: 8px;">${lead.phone}</td></tr>
      </table>
      <p style="margin-top: 16px;">If you have any questions, please don't hesitate to contact us.</p>
      <p>Best regards,<br>Study Cyprus Consultancy Team</p>
    </div>
  `;
  await sendEmail(lead.email, 'Thank You for Your Application - Study Cyprus', html);
};

module.exports = { sendEmail, sendNewLeadNotification, sendStudentConfirmation };
