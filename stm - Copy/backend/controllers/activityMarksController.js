const db = require('../config/database');

exports.getActivityMarks = async (req, res) => {
    try {
        const { activity_id, user_id } = req.query;
        if (!user_id) {
            return res.status(400).json({ error: 'user_id is required' });
        }
        if (activity_id) {
            const [rows] = await db.query(
                'SELECT am.* FROM activity_marks am INNER JOIN activities a ON am.activity_id = a.id INNER JOIN classes c ON a.class_id = c.id WHERE am.activity_id = ? AND c.user_id = ?',
                [activity_id, user_id]
            );
            return res.json(rows);
        }
        const [rows] = await db.query(
            'SELECT am.* FROM activity_marks am INNER JOIN activities a ON am.activity_id = a.id INNER JOIN classes c ON a.class_id = c.id WHERE c.user_id = ?',
            [user_id]
        );
        res.json(rows);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.saveActivityMarks = async (req, res) => {
    try {
        const { activity_id, student_id, marks } = req.body;

        await db.query(
            `INSERT INTO activity_marks (activity_id, student_id, marks)
             VALUES (?, ?, ?)
             ON DUPLICATE KEY UPDATE marks = VALUES(marks), updated_at = CURRENT_TIMESTAMP`,
            [activity_id, student_id, marks]
        );

        const [rows] = await db.query(
            'SELECT * FROM activity_marks WHERE activity_id = ? AND student_id = ? LIMIT 1',
            [activity_id, student_id]
        );

        return res.status(200).json(rows[0]);
    } catch (error) {
        return res.status(500).json({ error: error.message });
    }
};
