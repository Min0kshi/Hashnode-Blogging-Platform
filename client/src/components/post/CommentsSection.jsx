import { useContext, useEffect, useState } from "react";
import API from "../../api/axios";
import { AuthContext } from "../../context/AuthContext";

const CommentsSection = ({ postId }) => {
    const { user, isAuthenticated } = useContext(AuthContext);

    const [comments, setComments] = useState([]);
    const [content, setContent] = useState("");
    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState("");

    // FETCH COMMENTS
    useEffect(() => {
        let ignore = false;

        const fetchComments = async () => {
            try {
                const response = await API.get(`/api/comments/${postId}`);

                if (!ignore) {
                    setComments(response.data.comments || []);
                    setError("");
                }
            } catch (err) {
                if (!ignore) {
                    console.error("Fetch comments error:", err);
                    setError("Unable to load comments.");
                }
            } finally {
                if (!ignore) {
                    setLoading(false);
                }
            }
        };

        fetchComments();

        return () => {
            ignore = true;
        };
    }, [postId]);

    // ADD COMMENT
    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!isAuthenticated) {
            setError("Please login to write a comment.");
            return;
        }

        if (!content.trim()) {
            setError("Please write something first.");
            return;
        }

        try {
            setSubmitting(true);
            setError("");

            const response = await API.post(
                `/api/comments/${postId}`,
                { content }
            );

            setComments((prev) => [
                response.data.comment,
                ...prev
            ]);

            setContent("");

        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Unable to add comment."
            );
        } finally {
            setSubmitting(false);
        }
    };

    // DELETE OWN COMMENT
    const handleDelete = async (commentId) => {
        const confirmed = window.confirm(
            "Are you sure you want to delete this comment?"
        );

        if (!confirmed) return;

        try {
            await API.delete(`/api/comments/${commentId}`);

            setComments((prev) =>
                prev.filter((comment) => comment._id !== commentId)
            );

        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Unable to delete comment."
            );
        }
    };

    return (
        <section className="mt-10 rounded-3xl border border-gray-200 bg-white p-6 shadow-sm sm:p-8">

            {/* HEADING */}
            <div className="mb-7">
                <h2 className="text-2xl font-bold text-gray-900">
                    💬 Discussion
                </h2>

                <p className="mt-2 text-sm text-gray-500">
                    Share your thoughts with the community.
                </p>
            </div>

            {/* COMMENT FORM */}
            {isAuthenticated ? (
                <form onSubmit={handleSubmit}>

                    <textarea
                        value={content}
                        onChange={(e) => setContent(e.target.value)}
                        placeholder="Write your comment..."
                        maxLength={1000}
                        rows={4}
                        className="w-full resize-none rounded-2xl border border-gray-200 p-4 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                    />

                    <div className="mt-3 flex flex-wrap items-center justify-between gap-3">

                        <span className="text-xs text-gray-400">
                            {content.length}/1000 characters
                        </span>

                        <button
                            type="submit"
                            disabled={submitting || !content.trim()}
                            className="rounded-full bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
                        >
                            {submitting ? "Posting..." : "Post Comment →"}
                        </button>

                    </div>
                </form>
            ) : (
                <div className="rounded-2xl bg-blue-50 p-5 text-center">
                    <p className="text-sm font-medium text-blue-800">
                        Please login to join the discussion.
                    </p>
                </div>
            )}

            {error && (
                <p className="mt-4 text-sm text-red-600">
                    {error}
                </p>
            )}

            {/* COMMENTS LIST */}
            <div className="mt-10">

                <h3 className="mb-5 font-bold text-gray-900">
                    Comments ({comments.length})
                </h3>

                {loading ? (
                    <p className="py-6 text-center text-sm text-gray-400">
                        Loading comments...
                    </p>
                ) : comments.length === 0 ? (
                    <div className="rounded-2xl bg-gray-50 py-10 text-center">
                        <p className="text-3xl">💭</p>

                        <p className="mt-3 font-semibold text-gray-700">
                            No comments yet
                        </p>

                        <p className="mt-1 text-sm text-gray-400">
                            Be the first to share your thoughts!
                        </p>
                    </div>
                ) : (
                    <div className="space-y-5">

                        {comments.map((comment) => {
                            const authorName =
                                comment.author?.name || "Developer";

                            const isOwner =
                                user?._id?.toString() ===
                                comment.author?._id?.toString();

                            return (
                                <div
                                    key={comment._id}
                                    className="flex gap-4 border-b border-gray-100 pb-5"
                                >

                                    {/* AVATAR */}
                                    {comment.author?.avatarUrl ? (
                                        <img
                                            src={comment.author.avatarUrl}
                                            alt={authorName}
                                            className="h-11 w-11 shrink-0 rounded-full object-cover"
                                        />
                                    ) : (
                                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-blue-100 font-bold text-blue-700">
                                            {authorName.charAt(0).toUpperCase()}
                                        </div>
                                    )}

                                    {/* COMMENT DETAILS */}
                                    <div className="min-w-0 flex-1">

                                        <div className="flex flex-wrap items-center justify-between gap-2">

                                            <p className="font-semibold text-gray-900">
                                                {authorName}
                                            </p>

                                            <span className="text-xs text-gray-400">
                                                {new Date(
                                                    comment.createdAt
                                                ).toLocaleDateString("en-IN", {
                                                    day: "numeric",
                                                    month: "short",
                                                    year: "numeric"
                                                })}
                                            </span>

                                        </div>

                                        <p className="mt-2 whitespace-pre-wrap wrap-break-word text-sm leading-7 text-gray-600">
                                            {comment.content}
                                        </p>

                                        {isOwner && (
                                            <button
                                                onClick={() =>
                                                    handleDelete(comment._id)
                                                }
                                                className="mt-3 text-xs font-semibold text-red-500 transition hover:text-red-700"
                                            >
                                                Delete comment
                                            </button>
                                        )}

                                    </div>
                                </div>
                            );
                        })}

                    </div>
                )}

            </div>

        </section>
    );
};

export default CommentsSection;