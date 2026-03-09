const db = require('../config/database');

exports.getAttendance = async (req, res) => {
    try {
        const { class_id, date, user_id } = req.query;
        if (!user_id) {
            return res.status(400).json({ error: 'user_id is required' });
        }
        
        const conditions = ['c.user_id = ?'];
        const params = [user_id];

        if (class_id) {
            conditions.push('a.class_id = ?');
            params.push(class_id);
        }
        if (date) {
            conditions.push('a.date = ?');
            params.push(date);
        }

        const whereClause = `WHERE ${conditions.join(' AND ')}`;
        const [rows] = await db.query(
            `SELECT a.* FROM attendance a INNER JOIN classes c ON a.class_id = c.id ${whereClause}`,
            params
        );
        res.json(rows);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.markAttendance = async (req, res) => {
    try {
        const { student_id, class_id, date, status } = req.body;

        await db.query(
            `INSERT INTO attendance (student_id, class_id, date, status)
             VALUES (?, ?, ?, ?)
             ON DUPLICATE KEY UPDATE status = VALUES(status)`,
            [student_id, class_id, date, status]
        );

        const [rows] = await db.query(
            'SELECT * FROM attendance WHERE student_id = ? AND class_id = ? AND date = ? LIMIT 1',
            [student_id, class_id, date]
        );
        return res.json(rows[0]);
    } catch (error) {
        return res.status(500).json({ error: error.message });
    }
};

exports.getAttendanceReport = async (req, res) => {
    try {
        const { class_id, user_id } = req.query;
        if (!class_id) return res.status(400).json({ error: 'class_id is required' });
        if (!user_id) return res.status(400).json({ error: 'user_id is required' });

        // Verify class belongs to user
        const [classCheck] = await db.query('SELECT id FROM classes WHERE id = ? AND user_id = ?', [class_id, user_id]);
        if (!classCheck.length) return res.status(403).json({ error: 'Access denied' });

        const [students] = await db.query('SELECT * FROM students WHERE class_id = ? ORDER BY reg_no ASC', [class_id]);
        const [attendance] = await db.query('SELECT * FROM attendance WHERE class_id = ?', [class_id]);

        const report = students.map((st) => {
            const stAtt = attendance.filter((a) => a.student_id === st.id);
            const present = stAtt.filter((a) => a.status === 'Present').length;
            const absent = stAtt.filter((a) => a.status === 'Absent').length;
            const total = present + absent;
            const percentage = total === 0 ? 0 : Math.round((present / total) * 100);
            return {
                student_id: st.id,
                reg_no: st.reg_no,
                name: st.name,
                present,
                absent,
                percentage
            };
        });

        res.json(report);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};
