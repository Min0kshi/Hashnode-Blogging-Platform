const Tag = require("../models/Tag");
const Post = require("../models/Post");

// Get all tags
const getAllTags = async (req, res) => {
  try {
    const tags = await Tag.find().sort({ name: 1 });

    res.status(200).json({
      success: true,
      count: tags.length,
      tags
    });

  } catch (error) {
    res.status(500).json({
      message: "Error fetching tags",
      error: error.message
    });
  }
};

// Get published posts by tag
const getPostsByTag = async (req, res) => {
  try {
    const tag = await Tag.findOne({
      slug: req.params.slug
    });

    if (!tag) {
      return res.status(404).json({
        message: "Tag not found"
      });
    }

    const posts = await Post.find({
      tags: tag._id,
      status: "published"
    })
      .populate("author", "name avatarUrl")
      .populate("tags", "name slug")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: posts.length,
      tag,
      posts
    });

  } catch (error) {
    res.status(500).json({
      message: "Error fetching tag posts",
      error: error.message
    });
  }
};

module.exports = {
  getAllTags,
  getPostsByTag
};