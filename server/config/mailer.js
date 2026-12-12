import nodemailer from 'nodemailer';

let transporter = null;

const getTransporter = () => {
  if (transporter) return transporter;

  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS } = process.env;
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS) {
    return null;
  }

  transporter = nodemailer.createTransport({
    host: SMTP_HOST,
    port: Number(SMTP_PORT) || 587,
    secure: Number(SMTP_PORT) === 465,
    auth: {
      user: SMTP_USER,
      pass: SMTP_PASS,
    },
  });

  return transporter;
};

export const sendInquiryNotification = async (inquiry) => {
  const mailer = getTransporter();
  const recipient = process.env.AGENCY_EMAIL || 'thewebcraft30@gmail.com';

  if (!mailer) {
    console.info('[Mailer] SMTP not configured. Inquiry notification preview:', {
      to: recipient,
      subject: `New WEBCRAFT Inquiry: ${inquiry.serviceRequired} — ${inquiry.fullName}`,
      from: inquiry.email,
      budget: inquiry.projectBudget,
    });
    return { sent: false, mode: 'preview' };
  }

  const mailOptions = {
    from: `"WEBCRAFT Website" <${process.env.SMTP_USER}>`,
    to: recipient,
    replyTo: inquiry.email,
    subject: `New Project Inquiry: ${inquiry.serviceRequired} (${inquiry.fullName})`,
    html: `
      <div style="font-family: Inter, Arial, sans-serif; background:#090909; color:#ffffff; padding:24px; border-radius:12px;">
        <h2 style="color:#FF6B2C; margin-top:0;">New Project Inquiry — WEBCRAFT</h2>
        <p><strong>Full Name:</strong> ${inquiry.fullName}</p>
        <p><strong>Email:</strong> ${inquiry.email}</p>
        <p><strong>Phone:</strong> ${inquiry.phone}</p>
        <p><strong>Service Required:</strong> ${inquiry.serviceRequired}</p>
        <p><strong>Project Budget:</strong> ${inquiry.projectBudget}</p>
        <hr style="border-color:rgba(255,255,255,0.1); margin:16px 0;" />
        <p><strong>Project Description:</strong></p>
        <p style="white-space:pre-wrap; color:#A1A1AA;">${inquiry.projectDescription}</p>
      </div>
    `,
  };

  await mailer.sendMail(mailOptions);
  return { sent: true, mode: 'smtp' };
};
