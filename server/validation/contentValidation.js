const { body } = require("express-validator");

exports.createCategoryRules = [
  body("fname").notEmpty().withMessage("Title is required."),

  body("email")
    .notEmpty()
    .withMessage("Email is required.")
    .isEmail()
    .withMessage("Invalid email format."),

  body("contact")
    .notEmpty()
    .withMessage("Contact is required.")
    .isLength({ min: 10 })
    .withMessage("Contact must be at least 10 digits."),

  body("location").notEmpty().withMessage("Content is required."),
];

exports.putCategoryRules = [
  body("fname").notEmpty().withMessage("Name is required."),

  body("email")
    .notEmpty()
    .withMessage("Email is required.")
    .isEmail()
    .withMessage("Invalid email format."),

  body("contact")
    .notEmpty()
    .withMessage("Contact is required.")
    .isLength({ min: 10 })
    .withMessage("Contact must be at least 10 digits."),

  body("location").notEmpty().withMessage("Location is required."),
];
