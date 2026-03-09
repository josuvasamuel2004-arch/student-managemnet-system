const express = require('express');
const router = express.Router();
const studentsController = require('../controllers/studentsController');
const multer = require('multer');

// Configure multer for memory storage
const upload = multer({ storage: multer.memoryStorage() });

router.get('/', studentsController.getStudents);
router.post('/', studentsController.createStudent);
router.post('/import', upload.single('file'), studentsController.importStudents);
router.get('/export', studentsController.exportStudents);
router.put('/:id', studentsController.updateStudent);
router.delete('/:id', studentsController.deleteStudent);

module.exports = router;
