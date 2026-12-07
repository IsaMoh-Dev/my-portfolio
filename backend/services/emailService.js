import nodemailer from 'nodemailer';

let transporter = null;

function getTransporter() {
  if (transporter) return transporter;

  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS } = process.env;
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS) return null;

  transporter = nodemailer.createTransport({
    host: SMTP_HOST,
    port: Number(SMTP_PORT) || 587,
    secure: Number(SMTP_PORT) === 465,
    auth: { user: SMTP_USER, pass: SMTP_PASS },
  });
  return transporter;
}

/**
 * Best-effort notification when a new contact message arrives.
 * Never throws — a mail failure must not break the contact API.
 */
export async function notifyNewMessage(contact) {
  const transport = getTransporter();
  const to = process.env.NOTIFY_EMAIL || process.env.ADMIN_EMAIL;
  if (!transport || !to) {
    console.log('Email notifications not configured — skipping message alert.');
    return;
  }

  try {
    await transport.sendMail({
      from: `"Portfolio Site" <${process.env.SMTP_USER}>`,
      to,
      subject: `New portfolio message: ${contact.subject}`,
      text:
        `From: ${contact.name} <${contact.email}>\n\n` +
        `${contact.message}\n\n` +
        `Open the admin panel to reply: /admin`,
    });
  } catch (err) {
    console.error('Failed to send notification email:', err.message);
  }
}
