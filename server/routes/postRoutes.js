const express = require("express");
const router = express.Router();

const {
    createPost,
    getAllPosts,
    getSinglePost,
    updatePost,
    deletePost,
    getMyPosts,
    toggleLikePost
} = require("../controllers/postController");

const protect = require("../middleware/authMiddleware");

// Public routes
router.get("/", getAllPosts);

// Private routes
router.get("/mine", protect, getMyPosts);
router.post("/", protect, createPost);

// Like / Unlike
router.post("/:id/like", protect, toggleLikePost);

// Single post
router.get("/:slug", getSinglePost);

// Update and Delete
router.put("/:id", protect, updatePost);
router.delete("/:id", protect, deletePost);

module.exports = router;