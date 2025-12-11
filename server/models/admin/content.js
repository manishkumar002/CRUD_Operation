const mongoose = require("mongoose");

const ContentSchema = new mongoose.Schema(
  {
    fname: {
      type: String,
      required: true,
    },
    contact: {
      type: Number,
      required: true,
    },
    email: {
      type: String,
      required: true,
    },
    img: {
      type: String,
      required: true,
    },
    location: {
      type: String,
      required: true,
    },
    owner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "InstructorRegister",
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Content_tbl", ContentSchema);
