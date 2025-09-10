const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const crypto = require('crypto');
const { 
    createUser, 
    findUserByEmail, 
    findUserByUsername, 
    updateUserResetToken, 
    findUserByResetToken, 
    updateUserPassword 
} = require('../models/userModel');


const register = async (req, res, next) => {
    try {
        const { username, email, password } = req.body;
        if (!username || !email || !password) {
            return res.status(400).json({ message: 'All fields are required' });
        }

        
        const existingUserByUsername = await findUserByUsername(username);
        if (existingUserByUsername) {
            return res.status(400).json({ message: 'Username already exists' });
        }

        
        const existingUserByEmail = await findUserByEmail(email);
        if (existingUserByEmail) {
            return res.status(400).json({ message: 'Email already exists' });
        }

        const hashedPassword = await bcrypt.hash(password, 10);
        await createUser(username, email, hashedPassword);
        res.status(201).json({ message: 'User registered successfully' });
    } catch (err) {
        next(err);
    }
};


const login = async (req, res) => {
    try {
        const { email, password } = req.body;
        if (!email || !password) 
            return res.status(400).json({ message: 'Email and password are required' });

        const user = await findUserByEmail(email);
        if (!user) return res.status(401).json({ message: 'Invalid credentials' });

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) return res.status(401).json({ message: 'Invalid credentials' });

        const token = jwt.sign(
            { id: user.id, role: user.role },
            process.env.JWT_SECRET,
            { expiresIn: process.env.JWT_EXPIRES_IN }
        );
        res.json({ token });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};


const requestPasswordReset = async (req, res) => {
    try {
        const { email } = req.body;
        if (!email) return res.status(400).json({ message: 'Email is required' });

        const user = await findUserByEmail(email);
        if (!user) return res.status(404).json({ message: 'User not found' });

        const token = crypto.randomBytes(32).toString('hex');
        const expiry = new Date(Date.now() + 3600000); 

        await updateUserResetToken(user.id, token, expiry);

        
        console.log(`Password reset link: http://localhost:3000/reset-password?token=${token}`);

        res.json({ message: 'Password reset link sent (check console in demo)' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};


const resetPassword = async (req, res) => {
    try {
        const { token, newPassword } = req.body;
        if (!token || !newPassword) 
            return res.status(400).json({ message: 'Token and new password are required' });

        const user = await findUserByResetToken(token);
        if (!user) return res.status(400).json({ message: 'Invalid or expired token' });

        if (new Date() > new Date(user.resetTokenExpiry)) {
            return res.status(400).json({ message: 'Token expired' });
        }

        const hashedPassword = await bcrypt.hash(newPassword, 10);
        await updateUserPassword(user.id, hashedPassword);

        res.json({ message: 'Password reset successfully' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

module.exports = { register, login, requestPasswordReset, resetPassword };
