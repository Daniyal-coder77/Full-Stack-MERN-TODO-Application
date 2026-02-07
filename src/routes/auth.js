const express = require('express');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const usersDb = require('../db/users');
const { authMiddleware, JWT_SECRET } = require('../middleware/auth');

const router = express.Router();
const SALT_ROUNDS = 10;

// Signup: POST /auth/signup
router.post('/signup', async (req, res) => {
  try {
    const { email, password, name, phone } = req.body;

    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password are required' });
    }

    const trimmedEmail = String(email).trim();
    if (!trimmedEmail) {
      return res.status(400).json({ error: 'Email is required' });
    }

    const trimmedName = name ? String(name).trim() : '';
    if (!trimmedName) {
      return res.status(400).json({ error: 'Full name is required' });
    }

    const trimmedPhone = phone ? String(phone).trim() : '';
    if (!trimmedPhone) {
      return res.status(400).json({ error: 'Phone number is required' });
    }

    if (password.length < 8) {
      return res.status(400).json({ error: 'Password must be at least 8 characters' });
    }

    const existing = usersDb.findByEmail(trimmedEmail);
    if (existing) {
      return res.status(409).json({ error: 'User with this email already exists' });
    }

    const passwordHash = await bcrypt.hash(password, SALT_ROUNDS);
    const user = usersDb.create({
      email: trimmedEmail,
      passwordHash,
      name: trimmedName,
      phone: trimmedPhone,
    });

    if (!user) {
      return res.status(409).json({ error: 'User with this email already exists' });
    }

    const token = jwt.sign(
      { sub: user.id, email: user.email },
      JWT_SECRET,
      { expiresIn: '7d' }
    );

    res.status(201).json({
      message: 'User created successfully',
      user: { id: user.id, email: user.email, name: user.name, phone: user.phone },
      token,
    });
  } catch (err) {
    console.error('Signup error:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Login: POST /auth/login
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password are required' });
    }

    const user = usersDb.findByEmail(String(email).trim());
    if (!user) {
      return res.status(401).json({ error: 'Invalid email or password' });
    }

    const match = await bcrypt.compare(password, user.passwordHash);
    if (!match) {
      return res.status(401).json({ error: 'Invalid email or password' });
    }

    const token = jwt.sign(
      { sub: user.id, email: user.email },
      JWT_SECRET,
      { expiresIn: '7d' }
    );

    res.json({
      message: 'Login successful',
      user: { id: user.id, email: user.email, name: user.name || '', phone: user.phone || '' },
      token,
    });
  } catch (err) {
    console.error('Login error:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Get current user (protected): GET /auth/me
router.get('/me', authMiddleware, (req, res) => {
  const user = usersDb.findById(req.user.id);
  if (!user) {
    return res.status(404).json({ error: 'User not found' });
  }
  res.json({
    user: {
      id: user.id,
      email: user.email,
      name: user.name || '',
      phone: user.phone || '',
      createdAt: user.createdAt,
    },
  });
});

module.exports = router;
