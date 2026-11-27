const Post = require("../models/Post");
const Tag = require("../models/Tag");

// Generate URL-friendly slug from post title
const generateSlug = (title) => {
    return title
        .toLowerCase()
        .trim()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-+|-+$/g, "");
};

// CREATE NEW POST
const createPost = async (req, res) => {
    try {
        const {
            title,
            content,
            tags,
            coverImage,
            status
        } = req.body;

        if (!title || !content) {
            return res.status(400).json({
                message: "Title and content are required"
            });
        }

        let slug = generateSlug(title);

        const existingPost = await Post.findOne({ slug });

        if (existingPost) {
            slug = `${slug}-${Date.now()}`;
        }

        const tagIds = [];

        if (Array.isArray(tags)) {
            for (const tagName of tags) {
                const normalizedName = tagName.trim().toLowerCase();

                if (!normalizedName) continue;

                let tag = await Tag.findOne({
                    name: normalizedName
                });

                if (!tag) {
                    tag = await Tag.create({
                        name: normalizedName,
                        slug: generateSlug(normalizedName)
                    });
                }

                tagIds.push(tag._id);
            }
        }

        const post = await Post.create({
            title,
            slug,
            content,
            excerpt: content.substring(0, 250),
            coverImage: coverImage || "",
            status: status || "draft",
            author: req.user._id,
            tags: tagIds
        });

        res.status(201).json({
            success: true,
            message: "Post created successfully",
            post
        });

    } catch (error) {
        console.error("Create post error:", error);

        res.status(500).json({
            message: error.message
        });
    }
};

// GET ALL PUBLISHED POSTS WITH PAGINATION
const getAllPosts = async (req, res) => {
    try {
        const { search } = req.query;

        const page = Math.max(1, parseInt(req.query.page) || 1);
        const limit = 6;
        const skip = (page - 1) * limit;

        const filter = {
            status: "published"
        };

        if (search) {
            filter.title = {
                $regex: search,
                $options: "i"
            };
        }

        const totalPosts = await Post.countDocuments(filter);

        const posts = await Post.find(filter)
            .populate("author", "name avatarUrl")
            .populate("tags", "name slug")
            .sort({ createdAt: -1 })
            .skip(skip)
            .limit(limit);

        res.status(200).json({
            success: true,
            count: posts.length,
            totalPosts,
            currentPage: page,
            totalPages: Math.ceil(totalPosts / limit),
            posts
        });

    } catch (error) {
        console.error("Get posts error:", error);

        res.status(500).json({
            message: "Error fetching posts",
            error: error.message
        });
    }
};

// GET SINGLE PUBLISHED POST BY SLUG
const getSinglePost = async (req, res) => {
    try {
        const post = await Post.findOne({
            slug: req.params.slug,
            status: "published"
        })
            .populate("author", "name bio avatarUrl")
            .populate("tags", "name slug");

        if (!post) {
            return res.status(404).json({
                message: "Post not found"
            });
        }

        res.status(200).json({
            success: true,
            post
        });

    } catch (error) {
        console.error("Get single post error:", error);

        res.status(500).json({
            message: error.message
        });
    }
};


// UPDATE POST
const updatePost = async (req, res) => {
    try {
        const {
            title,
            content,
            tags,
            coverImage,
            status
        } = req.body;

        // Find post
        const post = await Post.findById(req.params.id);

        if (!post) {
            return res.status(404).json({
                message: "Post not found"
            });
        }

        // Check ownership
        if (
            post.author.toString() !==
            req.user._id.toString()
        ) {
            return res.status(403).json({
                message: "Not authorized to update this post"
            });
        }

        // Validate required fields
        if (!title || !content) {
            return res.status(400).json({
                message: "Title and content are required"
            });
        }

        // Validate status
        if (
            status !== undefined &&
            !["draft", "published"].includes(status)
        ) {
            return res.status(400).json({
                message: "Invalid publishing status"
            });
        }

        // Update tags
        const tagIds = [];

        if (Array.isArray(tags)) {
            for (const tagName of tags) {
                const normalizedName = tagName.trim().toLowerCase();

                if (!normalizedName) continue;

                let tag = await Tag.findOne({
                    name: normalizedName
                });

                if (!tag) {
                    tag = await Tag.create({
                        name: normalizedName,
                        slug: generateSlug(normalizedName)
                    });
                }

                tagIds.push(tag._id);
            }
        }

        // Generate unique slug if title changes
        let slug = post.slug;

        if (title !== post.title) {
            slug = generateSlug(title);

            const existingPost = await Post.findOne({
                slug,
                _id: { $ne: post._id }
            });

            if (existingPost) {
                slug = `${slug}-${Date.now()}`;
            }
        }

        // Update article fields
        post.title = title;
        post.slug = slug;
        post.content = content;
        post.excerpt = content.substring(0, 250);
        post.coverImage = coverImage || "";
        post.status = status || post.status;

        if (Array.isArray(tags)) {
            post.tags = tagIds;
        }

        // Save changes
        await post.save();

        res.status(200).json({
            success: true,
            message: "Post updated successfully",
            post
        });

    } catch (error) {
        console.error("Update post error:", error);

        res.status(500).json({
            message: error.message
        });
    }
};


// DELETE POST
const deletePost = async (req, res) => {
    try {
        const post = await Post.findById(req.params.id);

        if (!post) {
            return res.status(404).json({
                message: "Post not found"
            });
        }

        // Check ownership
        if (
            post.author.toString() !==
            req.user._id.toString()
        ) {
            return res.status(403).json({
                message: "Not authorized to delete this post"
            });
        }

        await post.deleteOne();

        res.status(200).json({
            success: true,
            message: "Post deleted successfully"
        });

    } catch (error) {
        console.error("Delete post error:", error);

        res.status(500).json({
            message: error.message
        });
    }
};


// GET ALL POSTS OF LOGGED-IN USER
const getMyPosts = async (req, res) => {
    try {
        const posts = await Post.find({
            author: req.user._id
        })
            .populate("tags", "name slug")
            .sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            count: posts.length,
            posts
        });

    } catch (error) {
        console.error("Get my posts error:", error);

        res.status(500).json({
            message: "Error fetching your posts",
            error: error.message
        });
    }
};
// LIKE / UNLIKE POST
const toggleLikePost = async (req, res) => {
    try {
        const post = await Post.findById(req.params.id);

        if (!post) {
            return res.status(404).json({
                message: "Post not found"
            });
        }

        if (post.status !== "published") {
            return res.status(404).json({
                message: "Post not found"
            });
        }

        const userId = req.user._id;

        const alreadyLiked = post.likes.some(
            (id) => id.toString() === userId.toString()
        );

        if (alreadyLiked) {
            post.likes = post.likes.filter(
                (id) => id.toString() !== userId.toString()
            );
        } else {
            post.likes.push(userId);
        }

        await post.save();

        res.status(200).json({
            success: true,
            liked: !alreadyLiked,
            likesCount: post.likes.length,
            message: alreadyLiked
                ? "Post unliked successfully"
                : "Post liked successfully"
        });

    } catch (error) {
        console.error("Toggle like error:", error);

        res.status(500).json({
            message: error.message
        });
    }
};

// EXPORT CONTROLLERS
module.exports = {
    createPost,
    getAllPosts,
    getSinglePost,
    updatePost,
    deletePost,
    getMyPosts,
    toggleLikePost
};