import jwt from 'jsonwebtoken';
import { validationResult } from 'express-validator';

export const login = (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  const { email, password } = req.body;
  const adminEmail = process.env.ADMIN_EMAIL;
  const adminPassword = process.env.ADMIN_PASSWORD;

  if (!adminEmail || !adminPassword) {
    return res.status(500).json({ message: 'Admin credentials not configured' });
  }

  if (!process.env.JWT_SECRET) {
    return res.status(500).json({ message: 'Server auth is not configured' });
  }

  if (email !== adminEmail || password !== adminPassword) {
    return res.status(401).json({ message: 'Invalid email or password' });
  }

  const token = jwt.sign({ role: 'admin', email }, process.env.JWT_SECRET, {
    expiresIn: '7d',
  });

  res.json({ token, email });
};

export const verify = (req, res) => {
  res.json({ email: req.admin.email, role: req.admin.role });
};
