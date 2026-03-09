const express = require('express');
const router = express.Router();
const activityMarksController = require('../controllers/activityMarksController');
router.get('/', activityMarksController.getActivityMarks);
router.get('/get', activityMarksController.getActivityMarks);
router.post('/save', activityMarksController.saveActivityMarks);
router.post('/', activityMarksController.saveActivityMarks);

module.exports = router;
