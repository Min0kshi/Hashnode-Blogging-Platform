import { Link } from "react-router-dom";
import { useContext, useState } from "react";
import API from "../../api/axios";
import { AuthContext } from "../../context/AuthContext";

const PostCard = ({ post }) => {
    const { user, isAuthenticated } = useContext(AuthContext);

    const [likesCount, setLikesCount] = useState(
        post.likes?.length || 0
    );

    const [liked, setLiked] = useState(
        Boolean(
            user &&
            post.likes?.some(
                (id) => (id._id || id).toString() === user._id?.toString()
            )
        )
    );

    const [liking, setLiking] = useState(false);

    const formattedDate = post.createdAt
        ? new Date(post.createdAt).toLocaleDateString("en-IN", {
              day: "numeric",
              month: "short",
              year: "numeric",
          })
        : "Recently published";

    // Calculate reading time
    const wordCount = post.content
        ? post.content.trim().split(/\s+/).filter(Boolean).length
        : 0;

    const readingTime = Math.max(1, Math.ceil(wordCount / 200));

    const authorName = post.author?.name || "Developer";
    const authorInitial = authorName.charAt(0).toUpperCase();
    const authorAvatar = post.author?.avatarUrl;

    const excerpt =
        post.excerpt ||
        post.content?.replace(/[#*`>[\]]/g, "").slice(0, 150) ||
        "Read this article to explore more.";

    // LIKE / UNLIKE POST
    const handleLike = async () => {
        if (!isAuthenticated) {
            alert("Please login to like this article.");
            return;
        }

        if (liking) return;

        try {
            setLiking(true);

            const response = await API.post(
                `/api/posts/${post._id}/like`
            );

            setLiked(response.data.liked);
            setLikesCount(response.data.likesCount);

        } catch (error) {
            console.error("Like error:", error);
            alert(
                error.response?.data?.message ||
                "Unable to like this article."
            );
        } finally {
            setLiking(false);
        }
    };

    return (
        <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white transition-all duration-300 hover:-translate-y-2 hover:border-blue-200 hover:shadow-2xl">

            {/* COVER IMAGE */}
            <Link
                to={`/post/${post.slug}`}
                className="relative block h-52 overflow-hidden bg-linear-to-br from-blue-100 via-indigo-100 to-purple-100"
            >
                {post.coverImage ? (
                    <img
                        src={post.coverImage}
                        alt={post.title}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                ) : (
                    <div className="flex h-full items-center justify-center">
                        <span className="text-8xl font-black text-blue-500/30">
                            &lt;/&gt;
                        </span>

                        <div className="absolute bottom-4 left-5">
                            <span className="rounded-full border border-white/50 bg-white/80 px-3 py-1 text-xs font-semibold text-blue-700 backdrop-blur">
                                Developer Story
                            </span>
                        </div>
                    </div>
                )}

                <div className="absolute inset-0 bg-linear-to-br from-black/20 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
            </Link>

            {/* POST INFORMATION */}
            <div className="flex flex-1 flex-col p-5 sm:p-6">

                {/* TAGS */}
                <div className="mb-4 flex min-h-6 flex-wrap gap-2">
                    {post.tags?.slice(0, 3).map((tag, index) => {
                        const tagName =
                            typeof tag === "string"
                                ? tag
                                : tag.name || "Technology";

                        const tagSlug =
                            typeof tag === "object"
                                ? tag.slug
                                : null;

                        return tagSlug ? (
                            <Link
                                key={tag._id || tagSlug || index}
                                to={`/tag/${tagSlug}`}
                                className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700 transition hover:bg-blue-100"
                            >
                                #{tagName}
                            </Link>
                        ) : (
                            <span
                                key={tag._id || tagName || index}
                                className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700"
                            >
                                #{tagName}
                            </span>
                        );
                    })}
                </div>

                {/* TITLE */}
                <Link to={`/post/${post.slug}`}>
                    <h2 className="line-clamp-2 text-xl font-bold leading-snug text-gray-900 transition-colors duration-200 group-hover:text-blue-600">
                        {post.title}
                    </h2>
                </Link>

                {/* EXCERPT */}
                <p className="mt-3 line-clamp-3 flex-1 text-sm leading-7 text-gray-500">
                    {excerpt.length > 150
                        ? `${excerpt.slice(0, 150)}...`
                        : excerpt}
                </p>

                {/* AUTHOR AND DATE */}
                <div className="mt-6 flex items-center justify-between gap-3 border-t border-gray-100 pt-4">

                    <Link
                        to={`/profile/${post.author?._id || ""}`}
                        className="flex min-w-0 items-center gap-3"
                    >
                        {authorAvatar ? (
                            <img
                                src={authorAvatar}
                                alt={authorName}
                                className="h-10 w-10 shrink-0 rounded-full object-cover"
                            />
                        ) : (
                            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-linear-to-br from-blue-500 to-indigo-600 text-sm font-bold text-white">
                                {authorInitial}
                            </div>
                        )}

                        <div className="min-w-0">
                            <p className="truncate text-sm font-semibold text-gray-800 transition group-hover:text-blue-600">
                                {authorName}
                            </p>

                            <p className="text-xs text-gray-400">
                                Author
                            </p>
                        </div>
                    </Link>

                    <span className="shrink-0 text-xs text-gray-400">
                        {formattedDate}
                    </span>
                </div>

                {/* READING TIME */}
                <div className="mt-4 flex items-center gap-2 text-xs font-medium text-gray-500">
                    <span>⏱️</span>
                    <span>{readingTime} min read</span>
                </div>

                {/* LIKE BUTTON */}
                <div className="mt-4">
                    <button
                        onClick={handleLike}
                        disabled={liking}
                        className={`rounded-full border px-4 py-2 text-sm font-semibold transition ${
                            liked
                                ? "border-pink-200 bg-pink-50 text-pink-600"
                                : "border-gray-200 bg-white text-gray-600 hover:border-pink-200 hover:text-pink-600"
                        }`}
                    >
                        {liked ? "❤️" : "🤍"} {likesCount} Likes
                    </button>
                </div>

                {/* READ ARTICLE */}
                <Link
                    to={`/post/${post.slug}`}
                    className="mt-5 inline-flex items-center gap-2 text-sm font-bold text--600 transition-all hover:gap-3"
                >
                    Read Article
                    <span>→</span>
                </Link>

            </div>
        </article>
    );
};

export default PostCard;