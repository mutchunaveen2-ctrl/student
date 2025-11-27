const express = require('express');
const router = express.Router();
const { registerStudent, verifyEmail } = require('../controllers/studentController');
const { validateStudentRegistration } = require('../middleware/validation');

// POST /api/students/register
router.post('/register', validateStudentRegistration, registerStudent);

console.log("hello naveen")

// GET /api/students/verify/:token
router.get('/verify/:token', verifyEmail);

module.exports = router;



