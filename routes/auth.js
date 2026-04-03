const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');

// @route   POST /api/auth/login
// @desc    Authenticate user / Login (Auto-register if not exists)
// @access  Public
router.post('/login', async (req, res, next) => {
    const { email, password } = req.body;

    // Basic Input Validation
    if (!email || !password) {
        return res.status(400).json({ message: 'Please enter all fields' });
    }

    // Email format validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        return res.status(400).json({ message: 'Invalid email format' });
    }

    // Password length validation
    if (password.length < 6) {
        return res.status(400).json({ message: 'Password must be at least 6 characters long' });
    }

    try {
        // Check for existing user
        let user = await User.findOne({ email });

        if (!user) {
            // Auto-register logic: create user if they don't exist.
            const salt = await bcrypt.genSalt(10);
            const hashedPassword = await bcrypt.hash(password, salt);

            user = new User({
                email,
                password: hashedPassword
            });
            await user.save();
        } else {
            // Validate password for existing user
            const isMatch = await bcrypt.compare(password, user.password);
            if (!isMatch) {
                return res.status(401).json({ message: 'Invalid credentials' });
            }
        }

        // Create JWT token
        const payload = {
            id: user._id,
            email: user.email
        };

        const token = jwt.sign(
            payload,
            process.env.JWT_SECRET || 'fallback_secret_development',
            { expiresIn: '7d' } // Token expires in 7 days
        );

        res.status(user.isNew ? 201 : 200).json({
            token,
            user: {
                id: user._id,
                email: user.email
            },
            message: user.isNew ? 'Account created successfully' : 'Login successful' // Send context back to frontend
        });

    } catch (err) {
        // Pass error to centralized error handler
        next(err);
    }
});

module.exports = router;
