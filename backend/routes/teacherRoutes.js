const express = require('express');
const router = express.Router();
const { registerTeacher, verifyEmail } = require('../controllers/teacherController');
const { validateTeacherRegistration } = require('../middleware/validation');

// Register teacher
router.post('/register', validateTeacherRegistration, registerTeacher);

// Verify teacher email
router.get('/verify/:token', verifyEmail);

module.exports = router;
