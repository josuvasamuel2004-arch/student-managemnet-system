const db = require('../config/database');
const xlsx = require('xlsx');

exports.getStudents = async (req, res) => {
    try {
        const { class_id, user_id } = req.query;
        if (!user_id) {
            return res.status(400).json({ error: 'user_id is required' });
        }
        if (class_id) {
            const [rows] = await db.query(
                'SELECT s.* FROM students s INNER JOIN classes c ON s.class_id = c.id WHERE s.class_id = ? AND c.user_id = ? ORDER BY s.reg_no ASC',
                [class_id, user_id]
            );
            return res.json(rows);
        }
        const [rows] = await db.query(
            'SELECT s.* FROM students s INNER JOIN classes c ON s.class_id = c.id WHERE c.user_id = ? ORDER BY s.reg_no ASC',
            [user_id]
        );
        res.json(rows);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.createStudent = async (req, res) => {
    try {
        const { name, reg_no, class_id, photo_url, phone, email, gender, batch, comments } = req.body;
        const finalComments = comments ? comments.substring(0, 200) : null;

        if (!name || !reg_no || !class_id) {
            return res.status(400).json({ error: 'name, reg_no, and class_id are required fields.' });
        }

        const [result] = await db.query(
            `INSERT INTO students (name, reg_no, class_id, photo_url, phone, email, gender, batch, comments)
             VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
            [name, reg_no, class_id, photo_url || null, phone || null, email || null, gender || null, batch || null, finalComments]
        );

        const [rows] = await db.query('SELECT * FROM students WHERE id = ?', [result.insertId]);
        res.status(201).json(rows[0]);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.updateStudent = async (req, res) => {
    try {
        const { id } = req.params;
        const { name, reg_no, class_id, photo_url, phone, email, gender, batch, comments } = req.body;
        const finalComments = comments ? comments.substring(0, 200) : null;

        await db.query(
            `UPDATE students
             SET name = ?, reg_no = ?, class_id = ?, photo_url = ?, phone = ?, email = ?, gender = ?, batch = ?, comments = ?
             WHERE id = ?`,
            [name, reg_no, class_id, photo_url || null, phone || null, email || null, gender || null, batch || null, finalComments, id]
        );

        const [rows] = await db.query('SELECT * FROM students WHERE id = ?', [id]);
        res.json(rows[0]);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.deleteStudent = async (req, res) => {
    try {
        const { id } = req.params;
        await db.query('DELETE FROM students WHERE id = ?', [id]);
        res.json({ message: 'Student deleted successfully' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.importStudents = async (req, res) => {
    try {
        if (!req.file) return res.status(400).json({ error: 'No file uploaded' });
        const { class_id } = req.body;
        if (!class_id) return res.status(400).json({ error: 'Class ID is required' });

        const workbook = xlsx.read(req.file.buffer, { type: 'buffer' });
        const sheetName = workbook.SheetNames[0];
        const sheet = workbook.Sheets[sheetName];
        if (!sheet) return res.status(400).json({ error: 'Excel file is empty' });

        const rawData = xlsx.utils.sheet_to_json(sheet, { defval: "" });
        const toInsert = [];

        for (let row of rawData) {
            let name = null;
            let reg_no = null;
            let phone = null;
            let email = null;
            let gender = null;
            let batch = null;
            let comments = null;

            for (let key in row) {
                const k = key.trim().toLowerCase();
                const value = row[key] ? String(row[key]).trim() : null;
                
                if (k === 'name') name = value;
                else if (['register number', 'reg number', 'reg_no', 'regno'].includes(k)) {
                    reg_no = value;
                }
                else if (k === 'phone' || k === 'mobile' || k === 'contact') phone = value;
                else if (k === 'email' || k === 'e-mail') email = value;
                else if (k === 'gender' || k === 'sex') gender = value;
                else if (k === 'batch' || k === 'year') batch = value;
                else if (k === 'comments' || k === 'remarks' || k === 'notes') {
                    comments = value ? value.substring(0, 200) : null;
                }
            }

            if (name && reg_no) {
                toInsert.push({ 
                    name, 
                    reg_no, 
                    class_id, 
                    phone: phone || null, 
                    email: email || null, 
                    gender: gender || null, 
                    batch: batch || null, 
                    comments: comments || null 
                });
            }
        }

        if (toInsert.length === 0) {
            return res.status(400).json({ error: 'No valid rows found. Please ensure Name and Register Number columns exist.' });
        }

        const values = toInsert.map((s) => [
            s.name, 
            s.reg_no, 
            s.class_id, 
            null, // photo_url
            s.phone, 
            s.email, 
            s.gender, 
            s.batch, 
            s.comments
        ]);
        
        const [result] = await db.query(
            'INSERT IGNORE INTO students (name, reg_no, class_id, photo_url, phone, email, gender, batch, comments) VALUES ?',
            [values]
        );

        res.json({ message: `Successfully imported ${result.affectedRows} students with all details.`, count: result.affectedRows });
    } catch (e) {
        res.status(500).json({ error: e.message || 'Error processing Excel file' });
    }
};

exports.exportStudents = async (req, res) => {
    try {
        const { class_id } = req.query;
        let rows;
        if (class_id) {
            [rows] = await db.query('SELECT name, reg_no, phone, email, gender, batch, comments FROM students WHERE class_id = ? ORDER BY reg_no ASC', [class_id]);
        } else {
            [rows] = await db.query('SELECT name, reg_no, phone, email, gender, batch, comments FROM students ORDER BY reg_no ASC');
        }

        const worksheet = xlsx.utils.json_to_sheet(rows);
        const workbook = xlsx.utils.book_new();
        xlsx.utils.book_append_sheet(workbook, worksheet, 'Students');

        const buffer = xlsx.write(workbook, { type: 'buffer', bookType: 'xlsx' });

        res.setHeader('Content-Disposition', 'attachment; filename="students_export.xlsx"');
        res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
        res.send(buffer);
    } catch (e) {
        res.status(500).json({ error: e.message });
    }
};
