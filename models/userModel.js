const db = require('./db');

// -------------------- CREATE USER --------------------
const createUser = async (username, email, hashedPassword) => {
    const [result] = await db.execute(
        'INSERT INTO users (username, email, password) VALUES (?, ?, ?)',
        [username, email, hashedPassword]
    );
    return result;
};

// -------------------- FIND USER BY EMAIL --------------------
const findUserByEmail = async (email) => {
    const [rows] = await db.execute('SELECT * FROM users WHERE email = ?', [email]);
    return rows[0];
};

// -------------------- FIND USER BY USERNAME --------------------
const findUserByUsername = async (username) => {
    const [rows] = await db.execute('SELECT * FROM users WHERE username = ?', [username]);
    return rows[0];
};

// -------------------- UPDATE RESET TOKEN --------------------
const updateUserResetToken = async (userId, token, expiry) => {
    await db.execute(
        'UPDATE users SET resetToken = ?, resetTokenExpiry = ? WHERE id = ?',
        [token, expiry, userId]
    );
};

// -------------------- FIND USER BY RESET TOKEN --------------------
const findUserByResetToken = async (token) => {
    const [rows] = await db.execute('SELECT * FROM users WHERE resetToken = ?', [token]);
    return rows[0];
};

// -------------------- UPDATE PASSWORD --------------------
const updateUserPassword = async (userId, hashedPassword) => {
    await db.execute(
        'UPDATE users SET password = ?, resetToken = NULL, resetTokenExpiry = NULL WHERE id = ?',
        [hashedPassword, userId]
    );
};

module.exports = { 
    createUser, 
    findUserByEmail, 
    findUserByUsername, 
    updateUserResetToken, 
    findUserByResetToken, 
    updateUserPassword 
};
