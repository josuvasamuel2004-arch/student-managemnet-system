const express = require('express');
const router = express.Router();
const attendanceController = require('../controllers/attendanceController');

router.get('/', attendanceController.getAttendance);
router.get('/report', attendanceController.getAttendanceReport);
router.post('/', attendanceController.markAttendance);

module.exports = router;
