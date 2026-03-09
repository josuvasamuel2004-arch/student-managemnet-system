const db = require('../config/database');

exports.getClasses = async (req, res) => {
    try {
        const { user_id } = req.query;
        if (!user_id) {
            return res.status(400).json({ error: 'user_id is required' });
        }
        const [rows] = await db.query('SELECT * FROM classes WHERE user_id = ? ORDER BY class_name ASC', [user_id]);
        res.json(rows);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.createClass = async (req, res) => {
    try {
        const { class_name, user_id } = req.body;
        if (!class_name || !user_id) {
            return res.status(400).json({ error: 'class_name and user_id are required' });
        }

        const [result] = await db.query('INSERT INTO classes (class_name, user_id) VALUES (?, ?)', [class_name, user_id]);
        const [rows] = await db.query('SELECT * FROM classes WHERE id = ?', [result.insertId]);
        res.status(201).json(rows[0]);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.deleteClass = async (req, res) => {
    try {
        const { id } = req.params;
        const { user_id } = req.query;
        if (!user_id) {
            return res.status(400).json({ error: 'user_id is required' });
        }
        await db.query('DELETE FROM classes WHERE id = ? AND user_id = ?', [id, user_id]);
        res.json({ message: 'Class deleted successfully' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};
