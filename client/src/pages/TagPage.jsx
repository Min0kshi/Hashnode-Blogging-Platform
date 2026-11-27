import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

import API from "../api/axios";
import Navbar from "../components/layout/Navbar";
import PostCard from "../components/post/PostCard";

const TagPage = () => {
    const { slug } = useParams();

    const [tags, setTags] = useState([]);
    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [tagName, setTagName] = useState("");

    useEffect(() => {
        const fetchTagData = async () => {
            try {
                setLoading(true);
                setError("");

                if (slug) {
                    const response = await API.get(
                        `/api/tags/${slug}/posts`
                    );

                    const postData =
                        response.data.posts || response.data;

                    setPosts(Array.isArray(postData) ? postData : []);

                    setTagName(
                        response.data.tag?.name ||
                        response.data.name ||
                        slug.replace(/-/g, " ")
                    );
                } else {
                    const response = await API.get("/api/tags");

                    const tagData =
                        response.data.tags || response.data;

                    setTags(Array.isArray(tagData) ? tagData : []);
                }
            } catch (err) {
                console.error("Tags page error:", err);

                setError(
                    err.response?.data?.message ||
                    "Unable to load tags. Please try again."
                );
            } finally {
                setLoading(false);
            }
        };

        fetchTagData();
    }, [slug]);

    return (
        <div className="min-h-screen bg-gray-50">
            <Navbar />

            <main className="max-w-6xl mx-auto px-5 py-12">

                {/* Page Heading */}

                <div className="mb-10">
                    <Link
                        to="/tags"
                        className="text-green-600 font-medium hover:underline"
                    >
                        Explore Tags
                    </Link>

                    <h1 className="text-4xl font-bold text-gray-900 mt-4">
                        {slug ? `#${tagName}` : "Explore Topics"}
                    </h1>

                    <p className="text-gray-500 mt-3">
                        {slug
                            ? `Explore articles related to ${tagName}.`
                            : "Discover articles by your favourite technologies and topics."}
                    </p>
                </div>

                {/* Loading */}

                {loading && (
                    <p className="text-center py-16 text-gray-500">
                        Loading...
                    </p>
                )}

                {/* Error */}

                {!loading && error && (
                    <div className="bg-red-100 text-red-700 p-5 rounded-xl">
                        {error}
                    </div>
                )}

                {/* All Tags */}

                {!loading && !error && !slug && (
                    <section>
                        {tags.length === 0 ? (
                            <div className="bg-white rounded-xl border p-10 text-center">
                                <h2 className="text-xl font-semibold">
                                    No tags available
                                </h2>

                                <p className="text-gray-500 mt-2">
                                    Tags will appear here when articles are created.
                                </p>
                            </div>
                        ) : (
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                                {tags.map((tag) => (
                                    <Link
                                        key={tag._id || tag.slug}
                                        to={`/tag/${tag.slug}`}
                                        className="bg-white border border-gray-200 rounded-xl p-6 hover:shadow-md hover:border-green-400 transition"
                                    >
                                        <h2 className="text-xl font-bold text-gray-900">
                                            #{tag.name}
                                        </h2>

                                        <p className="text-gray-500 text-sm mt-3">
                                            {tag.postCount ??
                                                tag.postsCount ??
                                                tag.count ??
                                                0}{" "}
                                            Articles
                                        </p>

                                        <span className="inline-block mt-5 text-green-600 font-semibold text-sm">
                                            Explore Articles →
                                        </span>
                                    </Link>
                                ))}
                            </div>
                        )}
                    </section>
                )}

                {/* Posts Under Selected Tag */}

                {!loading && !error && slug && (
                    <section>
                        <h2 className="text-2xl font-bold mb-6">
                            Articles under #{tagName}
                        </h2>

                        {posts.length === 0 ? (
                            <div className="bg-white rounded-xl border p-10 text-center">
                                <h3 className="text-xl font-semibold">
                                    No articles found
                                </h3>

                                <p className="text-gray-500 mt-2">
                                    There are no published articles under this tag yet.
                                </p>
                            </div>
                        ) : (
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                {posts.map((post) => (
                                    <PostCard
                                        key={post._id}
                                        post={post}
                                    />
                                ))}
                            </div>
                        )}
                    </section>
                )}

            </main>
        </div>
    );
};

export default TagPage;