const db = require('../config/database');

exports.getActivities = async (req, res) => {
    try {
        const { class_id, user_id } = req.query;
        if (!user_id) {
            return res.status(400).json({ error: 'user_id is required' });
        }
        if (class_id) {
            const [rows] = await db.query(
                'SELECT a.* FROM activities a INNER JOIN classes c ON a.class_id = c.id WHERE a.class_id = ? AND c.user_id = ? ORDER BY a.created_at DESC',
                [class_id, user_id]
            );
            return res.json(rows);
        }
        const [rows] = await db.query(
            'SELECT a.* FROM activities a INNER JOIN classes c ON a.class_id = c.id WHERE c.user_id = ? ORDER BY a.created_at DESC',
            [user_id]
        );
        res.json(rows);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.createActivity = async (req, res) => {
    try {
        const { class_id, title, max_marks } = req.body;
        const [result] = await db.query(
            'INSERT INTO activities (class_id, title, max_marks) VALUES (?, ?, ?)',
            [class_id, title, max_marks]
        );
        const [rows] = await db.query('SELECT * FROM activities WHERE id = ?', [result.insertId]);
        res.status(201).json(rows[0]);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.updateActivity = async (req, res) => {
    try {
        const { id } = req.params;
        const { title, max_marks } = req.body;
        await db.query('UPDATE activities SET title = ?, max_marks = ? WHERE id = ?', [title, max_marks, id]);
        const [rows] = await db.query('SELECT * FROM activities WHERE id = ?', [id]);
        res.json(rows[0]);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.deleteActivity = async (req, res) => {
    try {
        const { id } = req.params;
        await db.query('DELETE FROM activities WHERE id = ?', [id]);
        res.json({ message: 'Activity deleted successfully' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};
