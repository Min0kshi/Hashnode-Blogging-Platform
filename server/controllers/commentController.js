const Comment = require("../models/Comment");
const Post = require("../models/Post");

// ADD COMMENT
const addComment = async (req, res) => {
    try {
        const { content } = req.body;
        const { postId } = req.params;

        if (!content || !content.trim()) {
            return res.status(400).json({
                message: "Comment cannot be empty"
            });
        }

        const post = await Post.findById(postId);

        if (!post || post.status !== "published") {
            return res.status(404).json({
                message: "Post not found"
            });
        }

        const comment = await Comment.create({
            content: content.trim(),
            author: req.user._id,
            post: postId
        });

        await comment.populate("author", "name avatarUrl");

        res.status(201).json({
            success: true,
            message: "Comment added successfully",
            comment
        });

    } catch (error) {
        console.error("Add comment error:", error);

        res.status(500).json({
            message: error.message
        });
    }
};


// GET COMMENTS FOR A POST
const getComments = async (req, res) => {
    try {
        const post = await Post.findOne({
            _id: req.params.postId,
            status: "published"
        });

        if (!post) {
            return res.status(404).json({
                message: "Post not found"
            });
        }

        const comments = await Comment.find({
            post: req.params.postId
        })
            .populate("author", "name avatarUrl")
            .sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            count: comments.length,
            comments
        });

    } catch (error) {
        console.error("Get comments error:", error);

        res.status(500).json({
            message: error.message
        });
    }
};


// DELETE OWN COMMENT
const deleteComment = async (req, res) => {
    try {
        const comment = await Comment.findById(req.params.id);

        if (!comment) {
            return res.status(404).json({
                message: "Comment not found"
            });
        }

        if (
            comment.author.toString() !==
            req.user._id.toString()
        ) {
            return res.status(403).json({
                message: "Not authorized to delete this comment"
            });
        }

        await comment.deleteOne();

        res.status(200).json({
            success: true,
            message: "Comment deleted successfully"
        });

    } catch (error) {
        console.error("Delete comment error:", error);

        res.status(500).json({
            message: error.message
        });
    }
};


module.exports = {
    addComment,
    getComments,
    deleteComment
};