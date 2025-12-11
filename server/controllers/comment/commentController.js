const CommentSchema = require("../../models/admin/comment");
const ContentSchema = require("../../models/admin/content");

exports.createComment = async (req, res) => {
  try {
    const { contentId } = req.params;
    const { comment } = req.body;
    const content = await ContentSchema.findOne({
      _id: contentId,
      owner: req.user.id,
    });
    if (!content) {
      return res.status(403).json({
        success: false,
        message: "You are not allowed to comment on this content.",
      });
    }

    // Step 2: Comment create
    const newComment = new CommentSchema({
      content: contentId,
      comment,
      user: req.user.id,
    });

    await newComment.save();

    return res.status(201).json({
      success: true,
      message: "Comment added successfully.",
      data: newComment,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Server error",
      error: error.message,
    });
  }
};

exports.getComments = async (req, res) => {
  try {
    const { contentId } = req.params;
    const content = await ContentSchema.findOne({
      _id: contentId,
      owner: req.user.id,
    });

    if (!content) {
      return res.status(403).json({
        success: false,
        message: "You are not allowed to view comments of this content.",
      });
    }
    const comments = await CommentSchema.find({ content: contentId })
      .populate("content")
      .sort({
        createdAt: -1,
      });
    return res.status(200).json({
      success: true,
      message: "Comments retrieved successfully.",
      data: comments,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Server error",
      error: error.message,
    });
  }
};
