const express = require("express");
const Router = express.Router();
const {
  createCategory,
  putCategory,
  getCategory,
  deleteCategory,
  getSingleCategory,
} = require("../../controllers/content/contentController");
const img_upload = require("../../multer/admin/fileupload");
const {} = require("../../validation/authValidation");
const { requireSignIn } = require("../../middlewares/authMiddleware");
const {
  createCategoryRules,
  putCategoryRules,
} = require("../../validation/contentValidation");
Router.route("/content/:_id").put(
  img_upload.single("img"),
  requireSignIn,
  putCategoryRules,
  putCategory
);
Router.route("/content/:_id").delete(requireSignIn, deleteCategory);
Router.route("/content/:_id").get(requireSignIn, getSingleCategory);
Router.route("/content").post(
  requireSignIn,
  img_upload.single("img"),
  createCategoryRules,
  createCategory
);
Router.get("/content", requireSignIn, getCategory);

module.exports = Router;
