const express = require("express");
const Router = express.Router();
const {
  loginInstrucor,
  createInstructor,
} = require("../../controllers/auth/authController");
const {
  loginInstructorRules,
  createInstructorRules,
} = require("../../validation/authValidation");
Router.route("/instructorlogin").post(loginInstructorRules, loginInstrucor);
Router.route("/instructor").post(createInstructorRules, createInstructor);

module.exports = Router;
