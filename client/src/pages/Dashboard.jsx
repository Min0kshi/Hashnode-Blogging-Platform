import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import API from "../api/axios";
import Navbar from "../components/layout/Navbar";

const Dashboard = () => {
    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [deletingId, setDeletingId] = useState(null);

    useEffect(() => {
        const fetchPosts = async () => {
            try {
                const response = await API.get("/api/posts/mine");

                const postData = response.data.posts || response.data;

                setPosts(Array.isArray(postData) ? postData : []);
            } catch (err) {
                console.error("Dashboard error:", err);
                setError("Unable to load your articles.");
            } finally {
                setLoading(false);
            }
        };

        fetchPosts();
    }, []);

    // Delete article
    const handleDelete = async (postId, postTitle) => {
        const confirmed = window.confirm(
            `Are you sure you want to delete "${postTitle}"? This action cannot be undone.`
        );

        if (!confirmed) return;

        try {
            setDeletingId(postId);
            setError("");

            await API.delete(`/api/posts/${postId}`);

            // Remove deleted article from dashboard
            setPosts((previousPosts) =>
                previousPosts.filter((post) => post._id !== postId)
            );

            alert("Article deleted successfully!");
        } catch (err) {
            console.error("Delete article error:", err);

            setError(
                err.response?.data?.message ||
                "Unable to delete article. Please try again."
            );
        } finally {
            setDeletingId(null);
        }
    };

    const publishedPosts = posts.filter(
        (post) => post.status === "published"
    );

    const draftPosts = posts.filter(
        (post) => post.status === "draft"
    );

    return (
        <div className="min-h-screen bg-gray-50">
            <Navbar />

            <main className="max-w-6xl mx-auto px-5 py-10">

                {/* Dashboard Header */}

                <div className="flex flex-wrap justify-between items-center gap-4 mb-10">
                    <div>
                        <h1 className="text-3xl font-bold text-gray-900">
                            My Dashboard
                        </h1>

                        <p className="text-gray-500 mt-2">
                            Manage your articles and drafts.
                        </p>
                    </div>

                    <Link
                        to="/editor/new"
                        className="bg-green-600 text-white px-5 py-3 rounded-lg font-semibold hover:bg-green-700"
                    >
                        + Create New Article
                    </Link>
                </div>

                {/* Statistics */}

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-10">

                    <div className="bg-white border rounded-xl p-6">
                        <p className="text-gray-500">
                            Total Articles
                        </p>

                        <h2 className="text-3xl font-bold mt-2">
                            {posts.length}
                        </h2>
                    </div>

                    <div className="bg-white border rounded-xl p-6">
                        <p className="text-gray-500">
                            Published
                        </p>

                        <h2 className="text-3xl font-bold text-green-600 mt-2">
                            {publishedPosts.length}
                        </h2>
                    </div>

                    <div className="bg-white border rounded-xl p-6">
                        <p className="text-gray-500">
                            Drafts
                        </p>

                        <h2 className="text-3xl font-bold text-orange-500 mt-2">
                            {draftPosts.length}
                        </h2>
                    </div>

                </div>

                {/* Articles Section */}

                <section>

                    <h2 className="text-2xl font-bold mb-5">
                        Your Articles
                    </h2>

                    {loading && (
                        <p className="text-gray-500 py-8">
                            Loading your articles...
                        </p>
                    )}

                    {error && (
                        <p className="bg-red-100 text-red-700 p-4 rounded-lg mb-5">
                            {error}
                        </p>
                    )}

                    {!loading && !error && posts.length === 0 && (
                        <div className="bg-white border rounded-xl p-10 text-center">

                            <h3 className="text-xl font-semibold">
                                No articles yet
                            </h3>

                            <p className="text-gray-500 my-3">
                                Start writing your first article.
                            </p>

                            <Link
                                to="/editor/new"
                                className="text-green-600 font-semibold"
                            >
                                Write Your First Article
                            </Link>

                        </div>
                    )}

                    <div className="space-y-4">

                        {posts.map((post) => (

                            <div
                                key={post._id}
                                className="bg-white border border-gray-200 rounded-xl p-5 flex flex-wrap justify-between items-center gap-4"
                            >

                                {/* Article Information */}

                                <div className="flex-1 min-w-0">

                                    <h3 className="text-lg font-bold text-gray-900">
                                        {post.title}
                                    </h3>

                                    <p className="text-sm text-gray-500 mt-2">
                                        Created:{" "}
                                        {post.createdAt
                                            ? new Date(
                                                post.createdAt
                                            ).toLocaleDateString("en-IN")
                                            : "Date unavailable"}
                                    </p>

                                    <span
                                        className={`inline-block mt-3 px-3 py-1 rounded-full text-xs font-semibold ${
                                            post.status === "published"
                                                ? "bg-green-100 text-green-700"
                                                : "bg-orange-100 text-orange-700"
                                        }`}
                                    >
                                        {post.status}
                                    </span>

                                </div>

                                {/* Action Buttons */}

                                <div className="flex flex-wrap gap-2">

                                    {/* View */}

                                    <Link
                                        to={`/post/${post.slug}`}
                                        className="border border-gray-300 px-4 py-2 rounded-lg text-sm hover:bg-gray-50"
                                    >
                                        View
                                    </Link>

                                    {/* Edit */}

                                    <Link
                                        to={`/editor/${post._id}`}
                                        className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-blue-700"
                                    >
                                        Edit
                                    </Link>

                                    {/* Delete */}

                                    <button
                                        onClick={() =>
                                            handleDelete(
                                                post._id,
                                                post.title
                                            )
                                        }
                                        disabled={deletingId === post._id}
                                        className="bg-red-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-red-700 disabled:opacity-50"
                                    >
                                        {deletingId === post._id
                                            ? "Deleting..."
                                            : "Delete"}
                                    </button>

                                </div>

                            </div>

                        ))}

                    </div>

                </section>

            </main>
        </div>
    );
};

export default Dashboard;