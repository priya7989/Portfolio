const Contact = require('../models/Contact');
const nodemailer = require('nodemailer');
const fs = require('fs');
const path = require('path');
const mongoose = require('mongoose');

// Helper to check if DB is connected
const isDbConnected = () => mongoose.connection.readyState === 1;

// @desc    Save contact form message and send email notification
// @route   POST /api/contact
// @access  Public
exports.sendContact = async (req, res, next) => {
  try {
    const { name, email, subject, message } = req.body;

    // Simple validation
    if (!name || !email || !subject || !message) {
      res.status(400);
      throw new Error('Please fill in all fields');
    }

    let contactData;
    let savedToDb = false;
    let savedToFile = false;

    // Save contact details
    if (isDbConnected()) {
      contactData = await Contact.create({
        name,
        email,
        subject,
        message,
      });
      savedToDb = true;
    } else {
      console.warn('MongoDB connection status: OFFLINE. Logging message to local logs.');
      const logDir = path.join(__dirname, '..');
      const logPath = path.join(logDir, 'contacts_offline.log');
      
      const logEntry = `[${new Date().toISOString()}] FROM: ${name} <${email}> | SUBJECT: ${subject}\nMESSAGE: ${message}\n========================================\n`;
      
      // Append entry to local file
      fs.appendFileSync(logPath, logEntry, 'utf8');
      
      contactData = {
        name,
        email,
        subject,
        message,
        createdAt: new Date(),
        fallback: true
      };
      savedToFile = true;
    }

    // Send email using Nodemailer
    const emailUser = process.env.EMAIL_USER;
    const emailPass = process.env.EMAIL_PASS;
    const emailTo = process.env.EMAIL_TO;

    let emailSent = false;
    let emailError = null;

    if (emailUser && emailPass && emailTo && emailUser !== 'dummy_user@gmail.com') {
      try {
        const transporter = nodemailer.createTransport({
          service: 'gmail',
          auth: {
            user: emailUser,
            pass: emailPass,
          },
        });

        const mailOptions = {
          from: `"${name}" <${email}>`,
          to: emailTo,
          subject: `Portfolio Contact: ${subject}`,
          html: `
            <h3>New Contact Form Message</h3>
            <p><strong>Name:</strong> ${name}</p>
            <p><strong>Email:</strong> ${email}</p>
            <p><strong>Subject:</strong> ${subject}</p>
            <p><strong>Message:</strong></p>
            <p>${message.replace(/\n/g, '<br>')}</p>
          `,
        };

        await transporter.sendMail(mailOptions);
        emailSent = true;
      } catch (err) {
        console.error('Nodemailer Error:', err.message);
        emailError = err.message;
      }
    } else {
      console.log('Nodemailer skipped: credentials not configured or dummy settings used.');
    }

    res.status(201).json({
      success: true,
      message: 'Message sent successfully!',
      data: contactData,
      emailSent,
      savedToDb,
      savedToFile,
      ...(emailError && { emailError }),
    });
  } catch (error) {
    next(error);
  }
};
