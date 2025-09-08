import Booking from '../models/Booking.js';
import nodemailer from 'nodemailer';
import dotenv from 'dotenv';
dotenv.config();

console.log('EMAIL_USER:', process.env.EMAIL_USER);
console.log('EMAIL_PASS:', process.env.EMAIL_PASS ? 'SET' : 'NOT SET');

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user:process.env.EMAIL_USER,
    pass:process.env.EMAIL_PASS,
  },
});

export const createBooking = async (req, res) => {
  try {
    const { destinationId, name, email, phone, travelers, date, message } = req.body;
    if (!destinationId || !name || !email || !phone || !travelers || !date) {
      return res.status(400).json({ message: 'All fields are required.' });
    }
    if (Number(travelers) < 1) {
      return res.status(400).json({ message: 'Number of travelers must be at least 1.' });
    }
    if (date < new Date().toISOString().split('T')[0]) {
      return res.status(400).json({ message: 'Travel date cannot be in the past.' });
    }
    if (!/^\S+@\S+\.\S+$/.test(email)) {
      return res.status(400).json({ message: 'Enter a valid email address.' });
    }
    if (!/^\+?\d{7,15}$/.test(phone)) {
      return res.status(400).json({ message: 'Enter a valid phone number.' });
    }
    const booking = await Booking.create({ destinationId, name, email, phone, travelers, date, message });

    // Send confirmation email
    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: email,
      subject: 'Your Booking Confirmation',
      html: `<h2>Thank you for your booking!</h2>
        <p>Dear ${name},</p>
        <p>Your booking for <b>${destinationId}</b> on <b>${date}</b> for <b>${travelers}</b> traveler(s) has been received.</p>
        <p>We will contact you soon. If you have questions, reply to this email.</p>
        <hr />
        <p><b>Booking Details:</b></p>
        <ul>
          <li>Name: ${name}</li>
          <li>Email: ${email}</li>
          <li>Phone: ${phone}</li>
          <li>Travelers: ${travelers}</li>
          <li>Date: ${date}</li>
          <li>Message: ${message || 'N/A'}</li>
        </ul>
        <p>Thank you for choosing us!</p>`
    };
    transporter.sendMail(mailOptions, (err, info) => {
      if (err) {
        // Don't fail booking if email fails, but log error
        console.error('Email error:', err);
      }
    });

    res.status(201).json({ message: 'Booking successful! Confirmation email sent.', booking });
  } catch (err) {
    res.status(500).json({ message: 'Server error.' });
  }
};

export const getAllBookings = async (req, res) => {
  try {
    const bookings = await Booking.find().sort({ createdAt: -1 });
    res.json(bookings);
  } catch (err) {
    res.status(500).json({ message: 'Server error.' });
  }
}; 