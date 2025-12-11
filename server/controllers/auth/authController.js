const InstructorRegisterSchema = require("../../models/admin/InstructorModel");
const { validationResult } = require("express-validator");
const jwt = require("jsonwebtoken");

const loginInstrucor = async (req, resp, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return resp.status(422).json({ errors: errors.array() });
  }
  try {
    const email = req.body.email;
    const password = req.body.password;
    const usermail = await InstructorRegisterSchema.findOne({
      email: email,
      password: password,
    });
    if (usermail) {
      let token = await jwt.sign(
        { username: usermail.email, id: usermail._id },
        process.env.JWT_SECRET,
        { expiresIn: "1h" }
      );
      resp.status(200).json({
        code: 200,
        message: "user Login successfully",
        data: {
          _id: usermail._id,
          name: usermail.name,
          email: usermail.email,
          token: token,
        },
        error: false,
        status: true,
      });
      console.log(usermail._id);
    } else {
      resp.status(404).json({
        code: 404,
        message: "Invalid User details, Try Again.  ",
        data: [],
        error: false,
        status: false,
      });
    }
  } catch (err) {
    console.log(err);
  }
};

const createInstructor = async (req, resp) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return resp.status(422).json({ errors: errors.array() });
  }
  try {
    const { name, email, contact, password } = req.body;
    const usermail = await InstructorRegisterSchema.findOne({ email: email });
    // console.log(usermail);
    if (usermail) {
      resp.status(404).json({
        code: 404,
        message: "user aleready exist....",
        data: [],
        error: false,
        status: false,
      });
    } else {
      let data = new InstructorRegisterSchema({
        name,
        email,
        contact,
        password,
      });
      await data.save();
      resp.status(200).json({
        code: 200,
        message: "user  Register successfully",

        error: false,
        status: true,
      });
    }
  } catch (err) {
    console.log(err);
  }
};

module.exports = {
  loginInstrucor,
  createInstructor,
};
