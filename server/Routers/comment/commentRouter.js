const express = require("express");
const Router = express.Router();
const {
  createComment,
  getComments,
} = require("../../controllers/comment/commentController");
const { requireSignIn } = require("../../middlewares/authMiddleware");

// Router.route("/content/:_id").delete(requireSignIn, deleteCategory);
// Router.route("/content/:_id").get(requireSignIn, getSingleCategory);
Router.route("/:contentId").post(requireSignIn, createComment);
Router.get("/:contentId", requireSignIn, getComments);

module.exports = Router;
