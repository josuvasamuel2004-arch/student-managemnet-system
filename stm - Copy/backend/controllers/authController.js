const crypto = require('crypto');
const bcrypt = require('bcrypt');
const nodemailer = require('nodemailer');
const db = require('../config/database');

const resetRateStore = new Map();
const RESET_WINDOW_MS = 15 * 60 * 1000;
const RESET_MAX_ATTEMPTS = 5;
const RESET_CODE_TTL_MINUTES = 10;

function normalizeEmail(value) {
    return (value || '').trim().toLowerCase();
}

function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function hashResetCode(code) {
    return crypto.createHash('sha256').update(code).digest('hex');
}

function generateResetCode() {
    return String(crypto.randomInt(100000, 1000000));
}

function getRateLimitKey(email, ip) {
    return `${email}:${ip || 'unknown'}`;
}

function allowResetAttempt(email, ip) {
    const key = getRateLimitKey(email, ip);
    const now = Date.now();
    const data = resetRateStore.get(key);

    if (!data || now - data.windowStart > RESET_WINDOW_MS) {
        resetRateStore.set(key, { count: 1, windowStart: now });
        return { allowed: true };
    }

    if (data.count >= RESET_MAX_ATTEMPTS) {
        const waitMs = RESET_WINDOW_MS - (now - data.windowStart);
        return { allowed: false, waitMs };
    }

    data.count += 1;
    resetRateStore.set(key, data);
    return { allowed: true };
}

async function sendResetCodeEmail(email, code) {
    const host = process.env.SMTP_HOST;
    const port = Number(process.env.SMTP_PORT || 587);
    const user = process.env.SMTP_USER;
    const pass = process.env.SMTP_PASS;
    const from = process.env.SMTP_FROM || user;

    if (!host || !user || !pass) {
        console.warn('SMTP not configured - password reset email not sent');
        return; // Silently skip if not configured
    }

    const transporter = nodemailer.createTransport({
        host,
        port,
        secure: port === 465,
        auth: { user, pass }
    });

    await transporter.sendMail({
        from: from || user,
        to: email,
        subject: 'Password Reset Code - Student Management System',
        html: `
            <h2>Password Reset Request</h2>
            <p>Your password reset code is:</p>
            <h1 style="color: #6366f1; letter-spacing: 5px;">${code}</h1>
            <p>This code expires in ${RESET_CODE_TTL_MINUTES} minutes.</p>
            <p>If you did not request this reset, please ignore this email.</p>
        `
    });
}

exports.login = async (req, res) => {
    try {
        const email = normalizeEmail(req.body.email);
        const { password } = req.body;

        if (!email || !password) {
            return res.status(400).json({ error: 'Email and password are required.' });
        }

        const [users] = await db.query(
            'SELECT id, email, password FROM users WHERE email = ? LIMIT 1',
            [email]
        );

        if (!users.length) {
            return res.status(401).json({ error: 'Invalid email or password.' });
        }

        const user = users[0];
        const storedPassword = user.password || '';
        const looksHashed = storedPassword.startsWith('$2a$') || storedPassword.startsWith('$2b$') || storedPassword.startsWith('$2y$');
        let valid = false;

        if (looksHashed) {
            valid = await bcrypt.compare(password, storedPassword);
        } else {
            valid = password === storedPassword;
            if (valid) {
                const upgradedHash = await bcrypt.hash(password, 12);
                await db.query('UPDATE users SET password = ? WHERE id = ?', [upgradedHash, user.id]);
            }
        }

        if (!valid) {
            return res.status(401).json({ error: 'Invalid email or password.' });
        }

        res.json({
            session: {
                user: {
                    id: user.id,
                    email: user.email
                }
            }
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.logout = async (req, res) => {
    res.json({ message: 'Logged out successfully' });
};

exports.requestPasswordReset = async (req, res) => {
    try {
        const email = normalizeEmail(req.body.email);

        if (!email || !isValidEmail(email)) {
            return res.status(400).json({ error: 'Valid email is required.' });
        }

        const rate = allowResetAttempt(email, req.ip);
        if (!rate.allowed) {
            return res.status(429).json({ error: 'Too many reset requests. Please try again shortly.' });
        }

        const [users] = await db.query('SELECT id FROM users WHERE email = ? LIMIT 1', [email]);

        if (users.length) {
            const code = generateResetCode();
            const codeHash = hashResetCode(code);

            await db.query('UPDATE password_resets SET used_at = NOW() WHERE email = ? AND used_at IS NULL', [email]);

            await db.query(
                'INSERT INTO password_resets (email, code_hash, expires_at) VALUES (?, ?, DATE_ADD(NOW(), INTERVAL ? MINUTE))',
                [email, codeHash, RESET_CODE_TTL_MINUTES]
            );

            try {
                await sendResetCodeEmail(email, code);
            } catch (mailError) {
                console.error('Reset mail error:', mailError.message);
            }
        }

        res.json({ message: 'If this email exists, a reset code has been sent.' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.resetPasswordWithCode = async (req, res) => {
    try {
        const email = normalizeEmail(req.body.email);
        const code = (req.body.code || '').trim();
        const newPassword = req.body.newPassword || '';

        if (!email || !code || !newPassword) {
            return res.status(400).json({ error: 'Email, code and new password are required.' });
        }

        if (!isValidEmail(email)) {
            return res.status(400).json({ error: 'Invalid email format.' });
        }

        if (newPassword.length < 8) {
            return res.status(400).json({ error: 'Password must be at least 8 characters.' });
        }

        const [rows] = await db.query(
            `SELECT id, code_hash
             FROM password_resets
             WHERE email = ? AND used_at IS NULL AND expires_at > NOW()
             ORDER BY id DESC
             LIMIT 1`,
            [email]
        );

        if (!rows.length) {
            return res.status(400).json({ error: 'Invalid or expired reset code.' });
        }

        const latest = rows[0];
        const submittedHash = hashResetCode(code);
        if (submittedHash !== latest.code_hash) {
            return res.status(400).json({ error: 'Invalid or expired reset code.' });
        }

        const hashedPassword = await bcrypt.hash(newPassword, 12);
        await db.query('UPDATE users SET password = ? WHERE email = ?', [hashedPassword, email]);
        await db.query('UPDATE password_resets SET used_at = NOW() WHERE id = ?', [latest.id]);

        res.json({ message: 'Password reset successful. Please login with your new password.' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};
