const ContentSchema = require("../../models/admin/content");
const { validationResult } = require("express-validator");
exports.createCategory = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(422).json({ errors: errors.array() });
  }
  try {
    const { fname, contact, email, location } = req.body;
    const img = req.file?.filename;
    const ownerId = req?.user?.id;
    console.log(ownerId, "ownerId");

    // 🔹 Validation check
    if (!fname || !contact || !email || !location || !img) {
      return res.status(400).json({
        success: false,
        statusCode: 400,
        message: "All fields are required.",
      });
    }
    // 🔹 Create document instance
    const data = new ContentSchema({
      fname,
      contact,
      email,
      img,
      location,
      owner: req?.user?.id,
    });

    // 🔹 Save to MongoDB
    await data.save();

    // 🔹 Success Response
    return res.status(201).json({
      success: true,
      statusCode: 201,
      message: "Content added successfully.",
      data,
    });
  } catch (error) {
    console.error("Error adding content:", error);

    return res.status(500).json({
      success: false,
      statusCode: 500,
      message: "Internal server error while adding content.",
      error: error.message,
    });
  }
};
exports.putCategory = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(200).json({ errors: errors.array() });
  }
  try {
    const { fname, contact, email, location } = req.body;
    const ownerId = req.user?.id;
    // Build update object
    const updates = {};

    if (fname) updates.fname = fname;
    if (contact) updates.contact = contact;
    if (email) updates.email = email;
    if (location) updates.location = location;

    // If image uploaded
    if (req.file?.filename) {
      updates.img = req.file.filename;
    }

    // Run update
    const result = await ContentSchema.updateOne(
      { _id: req.params._id, owner: ownerId },
      { $set: updates }
    );

    // Check document found
    if (result.matchedCount === 0) {
      return res.status(404).json({
        code: 404,
        message: "Content not found or unauthorized.",
        error: true,
      });
    }

    return res.status(200).json({
      code: 200,
      message: "Content updated successfully.",
      data: updates, // return updated fields
    });
  } catch (err) {
    console.error("Update content error:", err);
    return res.status(500).json({
      success: false,
      code: 500,
      message: "Server error while updating content.",
      error: err.message,
    });
  }
};
exports.getCategory = async (req, res) => {
  try {
    const { page = 1, limit = 10 } = req.query;
    const query = { owner: req.user.id };
    const contents = await ContentSchema.find(query)
      .skip((page - 1) * limit)
      .limit(Number(limit))
      .sort({ createdAt: -1 });
    const total = await ContentSchema.countDocuments(query);
    res.status(200).json({
      success: true,
      code: 200,
      message: "Contents fetched successfully.",
      data: contents,
      page: Number(page),
      pages: Math.ceil(total / limit),
    });
  } catch (err) {
    console.error("Get contents error:", err);
    res.status(500).json({
      code: 500,
      message: "Server error while fetching contents.",
    });
  }
};
exports.getSingleCategory = async (req, res) => {
  try {
    const content = await ContentSchema.findOne({
      _id: req.params._id,
      owner: req.user.id,
    });
    if (!content)
      return res.status(404).json({
        code: 404,
        message: "Content not found or unauthorized.",
        error: true,
      });

    res.json({
      code: 200,
      message: "Content fetched successfully.",
      data: content,
      error: false,
    });
  } catch (err) {
    console.error("Get single content error:", err);
    res.status(500).json({
      code: 500,
      message: "Server error while fetching content.",
      error: true,
    });
  }
};
exports.deleteCategory = async (req, res) => {
  try {
    const deleted = await ContentSchema.findOneAndDelete({
      _id: req.params._id,
      owner: req.user.id,
    });
    if (!deleted)
      return res.status(404).json({
        code: 404,
        message: "Content not found or unauthorized.",
        error: true,
      });

    res.json({
      code: 200,
      message: "Content deleted successfully.",
      error: false,
    });
  } catch (err) {
    console.error("Delete content error:", err);
    res.status(500).json({
      code: 500,
      message: "Server error while deleting content.",
      error: true,
    });
  }
};
