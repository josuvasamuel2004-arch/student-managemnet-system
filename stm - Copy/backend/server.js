const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const path = require('path');
const db = require('./config/database');

dotenv.config();

const authRoutes = require('./routes/authRoutes');
const classesRoutes = require('./routes/classesRoutes');
const studentsRoutes = require('./routes/studentsRoutes');
const attendanceRoutes = require('./routes/attendanceRoutes');
const activitiesRoutes = require('./routes/activitiesRoutes');
const activityMarksRoutes = require('./routes/activityMarksRoutes');

const app = express();
const port = process.env.PORT || 3000;

app.use(cors());
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ limit: '10mb', extended: true }));

// Serve static frontend files
app.use(express.static(path.join(__dirname, '../frontend')));

// Default route to load login.html
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, '../frontend/login.html'));
});

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/classes', classesRoutes);
app.use('/api/students', studentsRoutes);
app.use('/api/attendance', attendanceRoutes);
app.use('/api/activities', activitiesRoutes);
app.use('/api/activity-marks', activityMarksRoutes);

// MySQL Connection Test
db.query('SELECT 1')
  .then(() => {
    console.log('MySQL connection successful.');
  })
  .catch((error) => {
    console.error('MySQL connection failed:', error.message);
  });

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
