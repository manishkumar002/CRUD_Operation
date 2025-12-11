const { body } = require("express-validator");

exports.loginInstructorRules = [
  body("email")
    .notEmpty()
    .withMessage("Email is required")
    .isEmail()
    .withMessage("Email is invalid"),

  body("password")
    .notEmpty()
    .withMessage("Password is required")
    .isLength({ min: 6 })
    .withMessage("Password must be at least 6 characters long"),
];

exports.createInstructorRules = [
  body('name')
    .notEmpty().withMessage('Name is required.'),
  body('email')
    .isEmail().withMessage('Please enter a valid email address.'),
  body('contact')
    .isLength({ min: 10 }).withMessage('Contact number must be at least 10 digits long.'),
  body('password')
    .isLength({ min: 6 }).withMessage('Password must be at least 6 characters long.')
];

