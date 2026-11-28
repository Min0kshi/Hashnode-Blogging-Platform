import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import API from "../api/axios";
import Navbar from "../components/layout/Navbar";
import PostCard from "../components/post/PostCard";
import Footer from "../components/layout/Footer";

const Feed = () => {
    const [posts, setPosts] = useState([]);

    const [searchTerm, setSearchTerm] = useState("");
    const [searchQuery, setSearchQuery] = useState("");

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const [currentPage, setCurrentPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const [retryKey, setRetryKey] = useState(0);

    // FETCH POSTS
    useEffect(() => {
        const fetchPosts = async () => {
            setLoading(true);
            setError("");

            try {
                const response = await API.get("/api/posts", {
                    params: {
                        search: searchQuery,
                        page: currentPage,
                    },
                });

                const postData = Array.isArray(response.data)
                    ? response.data
                    : response.data.posts || [];

                setPosts(postData);

                setTotalPages(
                    Array.isArray(response.data)
                        ? 1
                        : response.data.totalPages || 1
                );

            } catch (err) {
                console.error("Feed error:", err);

                setError(
                    err.response?.data?.message ||
                    "Unable to load articles. Please try again."
                );

            } finally {
                setLoading(false);
            }
        };

        fetchPosts();

    }, [searchQuery, currentPage, retryKey]);

    // SEARCH
    const handleSearch = (e) => {
        e.preventDefault();

        setCurrentPage(1);
        setSearchQuery(searchTerm.trim());
    };

    // CLEAR SEARCH
    const clearSearch = () => {
        setSearchTerm("");
        setSearchQuery("");
        setCurrentPage(1);
    };

    // RETRY
    const retryFetch = () => {
        setRetryKey((prev) => prev + 1);
    };

    // FEATURED POST
    const featuredPost =
        !searchQuery && currentPage === 1 ? posts[0] : null;

    const remainingPosts = featuredPost
        ? posts.slice(1)
        : posts;

    return (
        <div className="min-h-screen bg-slate-50 flex flex-col">

            {/* NAVBAR */}
            <Navbar />

            {/* ================= HERO SECTION ================= */}

            <section className="relative overflow-hidden bg-slate-950 text-white">

                {/* BACKGROUND GLOW */}

                <div className="absolute inset-0 opacity-30 pointer-events-none">

                    <div className="absolute -top-32 -right-20 w-96 h-96 bg-blue-600 rounded-full blur-[120px]"></div>

                    <div className="absolute -bottom-32 -left-20 w-96 h-96 bg-purple-600 rounded-full blur-[120px]"></div>

                </div>

                <div className="relative max-w-7xl mx-auto px-6 py-24 md:py-32">

                    <div className="max-w-3xl">

                        <span className="inline-flex items-center gap-2 bg-blue-500/10 border border-blue-400/30 text-blue-300 px-4 py-2 rounded-full text-sm font-semibold mb-7">

                            <span className="w-2 h-2 bg-green-400 rounded-full"></span>

                            THE DEVELOPER COMMUNITY

                        </span>

                        <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold leading-tight tracking-tight">

                            Build.

                            <span className="text-blue-400"> Learn.</span>

                            <br />

                            Share your

                            <span className="text-transparent bg-clip-text bg-linear-to-r from-blue-400 to-purple-400">
                                {" "}ideas.
                            </span>

                        </h1>

                        <p className="text-slate-300 text-lg md:text-xl mt-7 leading-relaxed max-w-2xl">

                            A place for developers to share knowledge,
                            explore technology, publish ideas and grow
                            together.

                        </p>

                        <div className="flex flex-wrap gap-4 mt-9">

                            <Link
                                to="/tags"
                                className="bg-blue-600 hover:bg-blue-500 text-white px-7 py-3.5 rounded-xl font-semibold shadow-lg shadow-blue-500/20 hover:-translate-y-1 transition-all duration-300"
                            >
                                Explore Topics →
                            </Link>

                            <Link
                                to="/register"
                                className="border border-slate-600 hover:border-blue-400 hover:bg-white/10 text-white px-7 py-3.5 rounded-xl font-semibold transition-all duration-300"
                            >
                                Join Community
                            </Link>

                        </div>

                    </div>

                    {/* HERO STATS */}

                    <div className="grid grid-cols-2 md:grid-cols-3 gap-6 max-w-2xl mt-16 border-t border-slate-700 pt-8">

                        <div>

                            <h3 className="text-3xl font-bold">
                                Learn
                            </h3>

                            <p className="text-slate-400 text-sm mt-2">
                                New technologies
                            </p>

                        </div>

                        <div>

                            <h3 className="text-3xl font-bold">
                                Create
                            </h3>

                            <p className="text-slate-400 text-sm mt-2">
                                Share your knowledge
                            </p>

                        </div>

                        <div className="col-span-2 md:col-span-1">

                            <h3 className="text-3xl font-bold">
                                Grow
                            </h3>

                            <p className="text-slate-400 text-sm mt-2">
                                Connect with developers
                            </p>

                        </div>

                    </div>

                </div>

            </section>

            {/* ================= SEARCH SECTION ================= */}

            <section className="max-w-7xl mx-auto w-full px-6 -mt-8 relative z-10">

                <form
                    onSubmit={handleSearch}
                    className="bg-white p-3 rounded-2xl shadow-xl border border-gray-100 flex flex-col sm:flex-row gap-3"
                >

                    <div className="flex-1 flex items-center gap-3 px-4">

                        <span className="text-2xl text-gray-400">
                            ⌕
                        </span>

                        <input
                            type="search"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            placeholder="Search articles, technologies, ideas..."
                            className="w-full py-3 outline-none text-gray-800 placeholder:text-gray-400"
                        />

                    </div>

                    <button
                        type="submit"
                        className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-xl font-semibold transition-all duration-300"
                    >
                        Search Articles
                    </button>

                </form>

            </section>

            {/* ================= MAIN CONTENT ================= */}

            <main className="max-w-7xl mx-auto w-full px-6 py-16 grow">

                {/* SECTION HEADING */}

                <div className="flex flex-wrap justify-between items-end gap-5 mb-10">

                    <div>

                        <p className="text-blue-600 font-semibold uppercase tracking-wider text-sm">
                            Discover & Learn
                        </p>

                        <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mt-3">

                            {searchQuery
                                ? "Search Results"
                                : "Latest Articles"}

                        </h2>

                        <p className="text-gray-500 mt-3">

                            {searchQuery
                                ? `Showing articles for "${searchQuery}"`
                                : "Fresh ideas, tutorials and stories from developers."}

                        </p>

                    </div>

                    {searchQuery && (

                        <button
                            onClick={clearSearch}
                            className="text-blue-600 font-semibold hover:underline"
                        >
                            Clear Search ✕
                        </button>

                    )}

                    {!searchQuery && (

                        <Link
                            to="/tags"
                            className="text-blue-600 font-semibold hover:underline"
                        >
                            Explore all topics →
                        </Link>

                    )}

                </div>

                {/* LOADING STATE */}

                {loading && (

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">

                        {[1, 2, 3].map((item) => (

                            <div
                                key={item}
                                className="bg-white rounded-2xl p-6 border animate-pulse"
                            >

                                <div className="h-44 bg-gray-200 rounded-xl mb-5"></div>

                                <div className="h-5 bg-gray-200 rounded w-3/4 mb-4"></div>

                                <div className="h-4 bg-gray-200 rounded w-full mb-3"></div>

                                <div className="h-4 bg-gray-200 rounded w-1/2"></div>

                            </div>

                        ))}

                    </div>

                )}

                {/* ERROR STATE */}

                {!loading && error && (

                    <div className="bg-red-50 border border-red-200 text-red-700 p-6 rounded-2xl text-center">

                        <h3 className="font-bold text-lg">
                            Something went wrong
                        </h3>

                        <p className="mt-2">
                            {error}
                        </p>

                        <button
                            onClick={retryFetch}
                            className="mt-4 font-semibold underline"
                        >
                            Try Again
                        </button>

                    </div>

                )}

                {/* EMPTY STATE */}

                {!loading && !error && posts.length === 0 && (

                    <div className="bg-white border rounded-2xl p-16 text-center">

                        <div className="text-5xl mb-5">
                            📚
                        </div>

                        <h3 className="text-2xl font-bold text-gray-900">
                            No articles found
                        </h3>

                        <p className="text-gray-500 mt-3">
                            Try another keyword or explore different topics.
                        </p>

                        {searchQuery && (

                            <button
                                onClick={clearSearch}
                                className="mt-6 bg-blue-600 text-white px-6 py-3 rounded-xl font-semibold"
                            >
                                Clear Search
                            </button>

                        )}

                    </div>

                )}

                {/* ================= FEATURED ARTICLE ================= */}

                {!loading && !error && featuredPost && (

                    <section className="mb-14">

                        <div className="flex items-center gap-3 mb-6">

                            <span className="bg-orange-100 text-orange-700 px-3 py-1 rounded-full text-xs font-bold uppercase">
                                Featured
                            </span>

                            <span className="text-gray-400 text-sm">
                                Editor's pick
                            </span>

                        </div>

                        <div className="grid grid-cols-1 lg:grid-cols-2 bg-white border border-gray-200 rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300">

                            <div className="min-h-64 lg:min-h-96 bg-slate-200">

                                {featuredPost.coverImage ? (

                                    <img
                                        src={featuredPost.coverImage}
                                        alt={featuredPost.title}
                                        className="w-full h-full object-cover"
                                    />

                                ) : (

                                    <div className="w-full h-full min-h-64 flex items-center justify-center  bg-linear-to-r from-blue-600 to-purple-700 text-white text-7xl font-bold">

                                        {featuredPost.title?.charAt(0)}

                                    </div>

                                )}

                            </div>

                            <div className="p-7 md:p-10 flex flex-col justify-center">

                                <div className="flex flex-wrap gap-2 mb-5">

                                    {featuredPost.tags?.slice(0, 3).map((tag) => (

                                        <Link
                                            key={tag._id || tag.slug || tag}
                                            to={`/tag/${tag.slug || String(tag).toLowerCase()}`}
                                            className="text-blue-600 bg-blue-50 px-3 py-1 rounded-full text-xs font-semibold hover:bg-blue-100 transition"
                                        >
                                            #{tag.name || tag}
                                        </Link>

                                    ))}

                                </div>

                                <h3 className="text-2xl md:text-4xl font-bold text-slate-900 leading-tight">

                                    {featuredPost.title}

                                </h3>

                                <p className="text-gray-500 mt-5 leading-relaxed line-clamp-3">

                                    {featuredPost.excerpt ||
                                        featuredPost.content?.slice(0, 180)}

                                </p>

                                <div className="flex items-center justify-between gap-4 mt-8">

                                    <div>

                                        <p className="font-semibold text-gray-800">
                                            {featuredPost.author?.name || "Developer"}
                                        </p>

                                        <p className="text-gray-400 text-sm mt-1">

                                            {featuredPost.createdAt
                                                ? new Date(featuredPost.createdAt).toLocaleDateString("en-IN")
                                                : ""}

                                        </p>

                                    </div>

                                    <Link
                                        to={`/post/${featuredPost.slug}`}
                                        className="inline-flex items-center gap-2  bg-linear-to-r from-indigo-600 to-blue-600 hover:from-indigo-700 hover:to-blue-700 text-white px-5 py-3 rounded-xl font-semibold shadow-md shadow-blue-500/20 hover:-translate-y-1 transition-all duration-300 whitespace-nowrap"
                                    >
                                        Read Article →

                                    </Link>

                                </div>

                            </div>

                        </div>

                    </section>

                )}

                {/* ================= ALL ARTICLES ================= */}

                {!loading && !error && remainingPosts.length > 0 && (

                    <section>

                        {featuredPost && (

                            <h2 className="text-2xl font-bold text-slate-900 mb-7">
                                More Articles
                            </h2>

                        )}

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

                            {remainingPosts.map((post) => (

                                <PostCard
                                    key={post._id}
                                    post={post}
                                />

                            ))}

                        </div>

                    </section>

                )}

                {/* ================= PAGINATION ================= */}

                {!loading && !error && totalPages > 1 && (

                    <div className="flex flex-wrap justify-center items-center gap-5 mt-12">

                        <button
                            onClick={() => setCurrentPage((prev) => Math.max(1, prev - 1))}
                            disabled={currentPage === 1}
                            className="px-5 py-3 rounded-xl bg-white border border-gray-200 font-semibold text-gray-700 hover:bg-gray-100 disabled:opacity-40 disabled:cursor-not-allowed transition"
                        >
                            ← Previous
                        </button>

                        <span className="font-semibold text-gray-700">
                            Page {currentPage} of {totalPages}
                        </span>

                        <button
                            onClick={() => setCurrentPage((prev) => Math.min(totalPages, prev + 1))}
                            disabled={currentPage === totalPages}
                            className="px-5 py-3 rounded-xl bg-blue-600 text-white font-semibold hover:bg-blue-700 disabled:opacity-40 disabled:cursor-not-allowed transition"
                        >
                            Next →
                        </button>

                    </div>

                )}

            </main>

            {/* ================= COMMUNITY CTA ================= */}

            <section className="relative overflow-hidden bg-slate-950 text-white">

                {/* BACKGROUND GLOW */}

                <div className="absolute inset-0 pointer-events-none">

                    <div className="absolute -top-32 left-1/4 w-96 h-96 bg-indigo-600/20 rounded-full blur-[120px]"></div>

                    <div className="absolute -bottom-32 right-1/4 w-96 h-96 bg-blue-600/20 rounded-full blur-[120px]"></div>

                </div>

                <div className="relative max-w-7xl mx-auto px-6 py-24 md:py-28 text-center">

                    <span className="inline-block text-indigo-400 font-semibold text-sm uppercase tracking-[0.2em] mb-5">

                        JOIN OUR DEVELOPER COMMUNITY

                    </span>

                    <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight">

                        Have something to{" "}

                        <span className="text-transparent bg-clip-text  bg-linear-to-r from-indigo-400 via-blue-400 to-cyan-400">

                            share?

                        </span>

                    </h2>

                    <p className="text-slate-400 mt-6 max-w-2xl mx-auto text-base md:text-lg leading-relaxed">

                        Turn your knowledge into articles and inspire
                        other developers in the community.
                        Share your ideas, experiences and creativity.

                    </p>

                    <Link
                        to="/register"
                        className="inline-flex items-center gap-3 mt-10
                        b bg-linear-to-r from-indigo-600 to-blue-600
                        text-white px-9 py-4 rounded-xl font-bold
                        shadow-lg shadow-indigo-500/30
                        hover:from-indigo-500 hover:to-blue-500
                        hover:shadow-indigo-500/50
                        hover:-translate-y-1
                        transition-all duration-300"
                    >

                        Start Writing Today

                        <span className="text-xl">→</span>

                    </Link>

                </div>

            </section>

            {/* FOOTER */}

            <Footer />

        </div>
    );
};

export default Feed;