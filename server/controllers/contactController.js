const Message = require('../models/Message');
const { validationResult } = require('express-validator');
const nodemailer = require('nodemailer');

// Configure email transporter
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  }
});

// Send contact message
exports.sendMessage = async (req, res, next) => {
  try {
    // Validate input
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { name, email, message } = req.body;

    // Save to database
    const newMessage = await Message.create({
      name,
      email,
      message
    });

    // Send email notification
    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: process.env.EMAIL_USER, // Send to yourself
      subject: `New Portfolio Message from ${name}`,
      html: `
        <h2>New Contact Form Submission</h2>
        <p><strong>From:</strong> ${name} (${email})</p>
        <p><strong>Message:</strong></p>
        <p>${message}</p>
        <hr>
        <p>Received at: ${new Date().toLocaleString()}</p>
      `
    };

    await transporter.sendMail(mailOptions);

    // Send response to client
    res.status(201).json({
      success: true,
      message: 'Message sent successfully!',
      data: {
        id: newMessage._id,
        name: newMessage.name,
        email: newMessage.email
      }
    });

  } catch (error) {
    next(error);
  }
};

// Get all messages (admin)
exports.getMessages = async (req, res, next) => {
  try {
    // In production, add authentication middleware here
    const { page = 1, limit = 20, archived = false } = req.query;
    
    const messages = await Message.find({ archived })
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(parseInt(limit))
      .select('-__v');

    const total = await Message.countDocuments({ archived });

    res.json({
      success: true,
      data: messages,
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        total,
        pages: Math.ceil(total / limit)
      }
    });
  } catch (error) {
    next(error);
  }
};

// Mark message as read
exports.markAsRead = async (req, res, next) => {
  try {
    const { id } = req.params;
    
    const message = await Message.findByIdAndUpdate(
      id,
      { read: true },
      { new: true, runValidators: true }
    );

    if (!message) {
      return res.status(404).json({
        success: false,
        error: 'Message not found'
      });
    }

    res.json({
      success: true,
      data: message
    });
  } catch (error) {
    next(error);
  }
}