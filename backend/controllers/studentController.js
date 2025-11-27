const Student = require('../models/Student');
const { sendVerificationEmail } = require('../utils/email');
const crypto = require('crypto');

// @desc    Register a new student
// @route   POST /api/students/register
// @access  Public
exports.registerStudent = async (req, res) => {
try {
const {
firstName,
lastName,
email,
password,
dateOfBirth,
phone,
educationLevel,
salesInterests,
craInterests
} = req.body;

```
// Check if student already exists
const existingStudent = await Student.findOne({ email });
if (existingStudent) {
  return res.status(400).json({
    success: false,
    message: 'Email already registered'
  });
}

// Generate verification token
const verificationToken = crypto.randomBytes(32).toString('hex');

// Create new student
const student = await Student.create({
  firstName,
  lastName,
  email,
  password,
  dateOfBirth,
  phone,
  educationLevel,
  salesInterests,
  craInterests,
  verificationToken,
  isVerified: false
});

// Send verification email (non-blocking)
try {
  await sendVerificationEmail(email, verificationToken, 'student');
} catch (emailError) {
  console.error('Email send failed:', emailError);
}

res.status(201).json({
  success: true,
  message: 'Registration successful! Please check your email to verify your account.',
  data: {
    id: student._id,
    email: student.email,
    firstName: student.firstName,
    lastName: student.lastName
  }
});
```

} catch (error) {
console.error('Registration error:', error);
res.status(500).json({
success: false,
message: 'Registration failed. Please try again.',
error: error.message
});
}
};

// @desc    Verify student email
// @route   GET /api/students/verify/:token
// @access  Public
exports.verifyEmail = async (req, res) => {
try {
const { token } = req.params;

```
const student = await Student.findOne({ verificationToken: token });

if (!student) {
  return res.status(400).json({
    success: false,
    message: 'Invalid or expired verification token'
  });
}

if (student.isVerified) {
  return res.status(200).json({
    success: true,
    message: 'Email is already verified'
  });
}

student.isVerified = true;
student.verificationToken = undefined;
await student.save();

res.status(200).json({
  success: true,
  message: 'Email verified successfully!'
});
```

} catch (error) {
console.error('Verification error:', error);
res.status(500).json({
success: false,
message: 'Verification failed',
error: error.message
});
}
};
