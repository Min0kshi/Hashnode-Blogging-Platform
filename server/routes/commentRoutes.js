const express = require("express");
const router = express.Router();
const protect = require("../middleware/authMiddleware");

const {
    addComment,
    getComments,
    deleteComment
} = require("../controllers/commentController");


// Get comments for an article
router.get("/:postId", getComments);

// Add a comment (login required)
router.post("/:postId", protect, addComment);

// Delete own comment (login required)
router.delete("/:id", protect, deleteComment);

module.exports = router;
