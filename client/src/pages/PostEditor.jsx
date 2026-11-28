import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { oneDark } from "react-syntax-highlighter/dist/esm/styles/prism";

import API from "../api/axios";
import Navbar from "../components/layout/Navbar";

const PostEditor = () => {
    const navigate = useNavigate();
    const { id } = useParams();

    const isEditing = Boolean(id);

    const [title, setTitle] = useState("");
    const [content, setContent] = useState("");
    const [coverImage, setCoverImage] = useState("");
    const [tags, setTags] = useState("");
    const [status, setStatus] = useState("draft");

    const [loading, setLoading] = useState(false);
    const [fetching, setFetching] = useState(isEditing);
    const [error, setError] = useState("");

    // Fetch existing article
    useEffect(() => {
        if (!isEditing) return;

        const fetchPost = async () => {
            try {
                const response = await API.get("/api/posts/mine");

                const posts = response.data.posts || response.data;

                const existingPost = posts.find(
                    (post) => post._id === id
                );

                if (!existingPost) {
                    setError("Article not found or you are not its owner.");
                    return;
                }

                setTitle(existingPost.title || "");
                setContent(existingPost.content || "");
                setCoverImage(existingPost.coverImage || "");
                setStatus(existingPost.status || "draft");

                setTags(
                    existingPost.tags
                        ?.map((tag) => tag.name || tag)
                        .join(", ") || ""
                );

            } catch (err) {
                console.error(err);
                setError("Unable to load article.");
            } finally {
                setFetching(false);
            }
        };

        fetchPost();
    }, [id, isEditing]);

    // Save article
    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!title.trim() || !content.trim()) {
            setError("Please enter both article title and content.");
            return;
        }

        setLoading(true);
        setError("");

        const postData = {
            title: title.trim(),
            content,
            coverImage,
            tags: tags
                .split(",")
                .map((tag) => tag.trim())
                .filter(Boolean),
            status,
        };

        try {
            if (isEditing) {
                await API.put(`/api/posts/${id}`, postData);
            } else {
                await API.post("/api/posts", postData);
            }

            navigate("/dashboard");

        } catch (err) {
            console.error(err);

            setError(
                err.response?.data?.message ||
                "Unable to save article. Please try again."
            );
        } finally {
            setLoading(false);
        }
    };

    if (fetching) {
        return (
            <div className="min-h-screen bg-slate-50">
                <Navbar />
                <p className="text-center py-20 text-gray-500">
                    Loading article...
                </p>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-slate-50">

            <Navbar />

            <main className="max-w-7xl mx-auto px-5 py-10">

                {/* HEADER */}
                <div className="mb-8">

                    <span className="text-blue-600 font-semibold text-sm uppercase tracking-wider">
                        Developer Publishing Platform
                    </span>

                    <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mt-3">
                        {isEditing ? "Edit Article" : "Create an Article"}
                    </h1>

                    <p className="text-gray-500 mt-3">
                        Write your ideas and share them with the developer community.
                    </p>

                </div>

                <form
                    onSubmit={handleSubmit}
                    className="bg-white border border-gray-200 rounded-2xl p-5 md:p-8 shadow-sm"
                >

                    {/* TITLE */}
                    <div className="mb-6">

                        <label className="block font-semibold mb-2">
                            Article Title
                        </label>

                        <input
                            type="text"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            placeholder="Enter your article title"
                            className="w-full border border-gray-300 rounded-xl p-3 outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
                            required
                        />

                    </div>

                    {/* COVER IMAGE */}
                    <div className="mb-6">

                        <label className="block font-semibold mb-2">
                            Cover Image URL
                        </label>

                        <input
                            type="url"
                            value={coverImage}
                            onChange={(e) => setCoverImage(e.target.value)}
                            placeholder="https://example.com/image.jpg"
                            className="w-full border border-gray-300 rounded-xl p-3 outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
                        />

                    </div>

                    {/* TAGS */}
                    <div className="mb-8">

                        <label className="block font-semibold mb-2">
                            Tags
                        </label>

                        <input
                            type="text"
                            value={tags}
                            onChange={(e) => setTags(e.target.value)}
                            placeholder="React, JavaScript, MongoDB"
                            className="w-full border border-gray-300 rounded-xl p-3 outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
                        />

                        <p className="text-xs text-gray-400 mt-2">
                            Separate multiple tags using commas.
                        </p>

                    </div>

                    {/* EDITOR HEADER */}
                    <div className="mb-4 flex flex-wrap justify-between items-center gap-3">

                        <div>
                            <h2 className="text-xl font-bold text-gray-900">
                                Markdown Editor
                            </h2>

                            <p className="text-sm text-gray-500 mt-1">
                                Write on the left and see your live preview on the right.
                            </p>
                        </div>

                        <span className="bg-green-50 text-green-700 px-3 py-1 rounded-full text-xs font-semibold">
                            ● Live Preview
                        </span>

                    </div>

                    {/* SPLIT SCREEN EDITOR */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 mb-8">

                        {/* LEFT EDITOR */}
                        <div className="border border-gray-200 rounded-xl overflow-hidden">

                            <div className="bg-gray-900 text-white px-4 py-3 flex justify-between items-center">

                                <span className="font-semibold text-sm">
                                    ✍️ Write Markdown
                                </span>

                                <span className="text-xs text-gray-400">
                                    Editor
                                </span>

                            </div>

                            <textarea
                                value={content}
                                onChange={(e) => setContent(e.target.value)}
                                placeholder={`# Introduction

Write your article here...

## Getting Started

Welcome developers!

**Bold text**

*Italic text*

- First point
- Second point

> Important information

\`Inline code\`

\`\`\`javascript
function hello() {
    console.log("Hello Developers!");
}
\`\`\`
`}
                                className="w-full min-h-125 p-5 font-mono text-sm leading-7 outline-none resize-y text-gray-800"
                                spellCheck="false"
                            />

                            <div className="bg-gray-50 border-t px-4 py-2 text-xs text-gray-500">
                                Markdown supported | {content.length} characters
                            </div>

                        </div>

                        {/* RIGHT LIVE PREVIEW */}
                        <div className="border border-gray-200 rounded-xl overflow-hidden">

                            <div className="bg-blue-600 text-white px-4 py-3 flex justify-between items-center">

                                <span className="font-semibold text-sm">
                                    👁 Live Preview
                                </span>

                                <span className="text-xs text-blue-100">
                                    Preview
                                </span>

                            </div>

                            <div className="min-h-125 max-h-162.5 overflow-y-auto p-5 md:p-6 bg-white">

                                <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6 wrap-break-word">
                                    {title || "Untitled Article"}
                                </h1>

                                {coverImage && (
                                    <img
                                        src={coverImage}
                                        alt="Article cover"
                                        className="w-full h-48 object-cover rounded-xl mb-6"
                                    />
                                )}

                                {content ? (

                                    <article className="prose prose-slate max-w-none wrap-break-word">

                                        <ReactMarkdown
                                            remarkPlugins={[remarkGfm]}
                                            components={{

                                                code: ({ className, children, ...props }) => {

                                                    const match = /language-(\w+)/.exec(
                                                        className || ""
                                                    );

                                                    return match ? (

                                                        <SyntaxHighlighter
                                                            language={match[1]}
                                                            style={oneDark}
                                                            PreTag="div"
                                                            className="rounded-xl"
                                                        >
                                                            {String(children).replace(/\n$/, "")}
                                                        </SyntaxHighlighter>

                                                    ) : (

                                                        <code
                                                            className="bg-gray-100 text-pink-600 px-1.5 py-1 rounded text-sm font-mono"
                                                            {...props}
                                                        >
                                                            {children}
                                                        </code>

                                                    );
                                                },

                                                a: ({ href, children }) => (
                                                    <a
                                                        href={href}
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                        className="text-blue-600 underline"
                                                    >
                                                        {children}
                                                    </a>
                                                ),

                                            }}
                                        >
                                            {content}
                                        </ReactMarkdown>

                                    </article>

                                ) : (

                                    <p className="text-gray-400 italic text-center py-20">
                                        Your article preview will appear here...
                                    </p>

                                )}

                            </div>

                        </div>

                    </div>

                    {/* PUBLISHING STATUS */}
                    <div className="mb-6">

                        <label className="block font-semibold mb-2">
                            Publishing Status
                        </label>

                        <select
                            value={status}
                            onChange={(e) => setStatus(e.target.value)}
                            className="w-full border border-gray-300 rounded-xl p-3 outline-none focus:border-blue-500"
                        >

                            <option value="draft">
                                Save as Draft
                            </option>

                            <option value="published">
                                Publish Article
                            </option>

                        </select>

                    </div>

                    {/* ERROR */}
                    {error && (

                        <div className="bg-red-50 border border-red-200 text-red-700 p-4 rounded-xl mb-5">
                            {error}
                        </div>

                    )}

                    {/* BUTTONS */}
                    <div className="flex flex-wrap gap-3">

                        <button
                            type="submit"
                            disabled={loading}
                            className="bg-blue-600 text-white px-8 py-3 rounded-xl font-semibold hover:bg-blue-700 transition disabled:opacity-50"
                        >
                            {loading
                                ? "Saving..."
                                : isEditing
                                    ? "Update Article"
                                    : "Save Article"}
                        </button>

                        <button
                            type="button"
                            onClick={() => navigate("/dashboard")}
                            className="border border-gray-300 text-gray-700 px-8 py-3 rounded-xl font-semibold hover:bg-gray-50 transition"
                        >
                            Cancel
                        </button>

                    </div>

                </form>

            </main>

        </div>
    );
};

export default PostEditor;