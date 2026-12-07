import { validationResult } from 'express-validator';
import Contact from '../models/Contact.js';
import { notifyNewMessage } from '../services/emailService.js';

export const submitContact = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  try {
    const { name, email, subject, message } = req.body;
    const contact = await Contact.create({ name, email, subject, message });

    // Fire-and-forget: a mail failure must never break the contact API.
    notifyNewMessage(contact).catch(() => {});

    res.status(201).json({ message: 'Message sent successfully', id: contact._id });
  } catch (error) {
    res.status(500).json({ message: 'Failed to send message' });
  }
};
