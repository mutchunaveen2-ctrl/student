const Teacher = require('../models/Teacher');
const { sendVerificationEmail } = require('../utils/email');
const crypto = require('crypto');

// @desc    Register a new teacher
// @route   POST /api/teachers/register
// @access  Public
exports.registerTeacher = async (req, res) => {
  try {
    const { firstName, lastName, email, password, phone, subject } = req.body;

    // Check if teacher already exists
    const existingTeacher = await Teacher.findOne({ email });
    if (existingTeacher) {
      return res.status(400).json({
        success: false,
        message: 'Email already registered'
      });
    }

    // Generate verification token
    const verificationToken = crypto.randomBytes(32).toString('hex');

    // Create new teacher
    const teacher = await Teacher.create({
      firstName,
      lastName,
      email,
      password,
      phone,
      subject,
      verificationToken
    });

    // Send verification email
    await sendVerificationEmail(email, verificationToken, 'teacher');

    res.status(201).json({
      success: true,
      message: 'Registration successful! Please check your email to verify your account.',
      data: {
        id: teacher._id,
        email: teacher.email,
        firstName: teacher.firstName,
        lastName: teacher.lastName
      }
    });

  } catch (error) {
    console.error('Registration error:', error);
    res.status(500).json({
      success: false,
      message: 'Registration failed. Please try again.',
      error: error.message
    });
  }
};

// @desc    Verify teacher email
// @route   GET /api/teachers/verify/:token
// @access  Public
exports.verifyEmail = async (req, res) => {
  try {
    const { token } = req.params;

    const teacher = await Teacher.findOne({ verificationToken: token });
    if (!teacher) {
      return res.status(400).json({
        success: false,
        message: 'Invalid or expired verification token'
      });
    }

    teacher.isVerified = true;
    teacher.verificationToken = undefined;
    await teacher.save();

    res.status(200).json({
      success: true,
      message: 'Email verified successfully!'
    });

  } catch (error) {
    console.error('Verification error:', error);
    res.status(500).json({
      success: false,
      message: 'Verification failed',
      error: error.message
    });
  }
};
