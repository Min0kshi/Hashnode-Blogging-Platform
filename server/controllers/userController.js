const User = require("../models/User");
const Post = require("../models/Post");

// Get public user profile
const getUserProfile = async (req, res) => {
  try {
    const user = await User.findById(req.params.id)
      .select("name bio avatarUrl createdAt");

    if (!user) {
      return res.status(404).json({
        message: "User not found"
      });
    }

    // Get only published posts by this user
    const posts = await Post.find({
      author: user._id,
      status: "published"
    })
      .populate("tags", "name slug")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      user,
      posts
    });

  } catch (error) {
    res.status(500).json({
      message: "Error fetching user profile",
      error: error.message
    });
  }
};

// Update logged-in user's profile
const updateMyProfile = async (req, res) => {
  try {
    const { name, bio, avatarUrl } = req.body;

    const user = await User.findById(req.user._id);

    if (!user) {
      return res.status(404).json({
        message: "User not found"
      });
    }

    if (name !== undefined) {
      user.name = name;
    }

    if (bio !== undefined) {
      user.bio = bio;
    }

    if (avatarUrl !== undefined) {
      user.avatarUrl = avatarUrl;
    }

    const updatedUser = await user.save();

    res.status(200).json({
      success: true,
      message: "Profile updated successfully",
      user: {
        id: updatedUser._id,
        name: updatedUser.name,
        email: updatedUser.email,
        bio: updatedUser.bio,
        avatarUrl: updatedUser.avatarUrl
      }
    });

  } catch (error) {
    res.status(500).json({
      message: "Error updating profile",
      error: error.message
    });
  }
};

module.exports = {
  getUserProfile,
  updateMyProfile
};