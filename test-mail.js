const nodemailer = require('nodemailer');
require('dotenv').config();

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  },
  tls: {
    rejectUnauthorized: false
  }
});

transporter.sendMail({
  from: process.env.EMAIL_USER,
  to: "your-personal-email@example.com",
  subject: "Test Nodemailer",
  text: "Nodemailer setup is working!"
}, (err, info) => {
  if (err) return console.error("Mail Error:", err);
  console.log("Email sent successfully:", info.response);
});
