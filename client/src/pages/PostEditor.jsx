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

    const [showPreview, setShowPreview] = useState(false);
    const [loading, setLoading] = useState(false);
    const [fetching, setFetching] = useState(isEditing);
    const [error, setError] = useState("");

    // Load existing article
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
                console.error("Fetch article error:", err);
                setError("Unable to load article.");
            } finally {
                setFetching(false);
            }
        };

        fetchPost();
    }, [id, isEditing]);

    // Create or update article
    const handleSubmit = async (e) => {
        e.preventDefault();

        setLoading(true);
        setError("");

        const postData = {
            title,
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
            console.error("Save article error:", err);

            setError(
                err.response?.data?.message ||
                "Unable to save article. Please try again."
            );
        } finally {
            setLoading(false);
        }
    };

    // Loading screen
    if (fetching) {
        return (
            <div className="min-h-screen bg-gray-50">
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

            <main className="max-w-5xl mx-auto px-5 py-10">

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

                {/* EDITOR FORM */}
                <form
                    onSubmit={handleSubmit}
                    className="bg-white border border-gray-200 rounded-2xl p-6 md:p-8 shadow-sm"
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
                    <div className="mb-6">

                        <label className="block font-semibold mb-2">
                            Tags
                        </label>

                        <input
                            type="text"
                            value={tags}
                            onChange={(e) => setTags(e.target.value)}
                            placeholder="React, JavaScript, Web Development"
                            className="w-full border border-gray-300 rounded-xl p-3 outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
                        />

                        <p className="text-xs text-gray-400 mt-2">
                            Separate multiple tags using commas.
                        </p>

                    </div>

                    {/* MARKDOWN EDITOR */}
                    <div className="mb-6">

                        <div className="flex flex-wrap justify-between items-center gap-3 mb-3">

                            <div>

                                <label className="font-semibold">
                                    Article Content (Markdown)
                                </label>

                                <p className="text-xs text-gray-400 mt-1">
                                    Write using Markdown formatting.
                                </p>

                            </div>

                            <button
                                type="button"
                                onClick={() => setShowPreview(!showPreview)}
                                className="bg-blue-50 text-blue-700 px-5 py-2 rounded-lg font-semibold hover:bg-blue-100 transition"
                            >
                                {showPreview ? "← Edit Content" : "Preview →"}
                            </button>

                        </div>

                        {!showPreview ? (

                            <textarea
                                value={content}
                                onChange={(e) => setContent(e.target.value)}
                                placeholder={`# My Article

Write your article here...

## Introduction

Start writing your ideas.

- First point
- Second point

**Bold text**

\`Inline code\`

\`\`\`javascript
console.log("Hello Developers!");
\`\`\`
`}
                                rows="18"
                                className="w-full border border-gray-300 rounded-xl p-5 font-mono text-sm leading-7 outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-100 resize-y"
                                required
                            />

                        ) : (

                            <div className="min-h-80 border border-gray-200 rounded-xl p-6 md:p-8 bg-white">

                                <div className="mb-6 pb-4 border-b border-gray-100">

                                    <span className="text-xs font-bold uppercase tracking-wider text-blue-600">
                                        Article Preview
                                    </span>

                                    <h2 className="text-2xl md:text-3xl font-bold mt-2 text-gray-900">
                                        {title || "Untitled Article"}
                                    </h2>

                                </div>

                                <article className="markdown-preview">

                                    <ReactMarkdown
                                        remarkPlugins={[remarkGfm]}
                                        components={{
                                            h1: ({ children }) => (
                                                <h1 className="text-3xl font-bold mt-8 mb-4 text-gray-900">
                                                    {children}
                                                </h1>
                                            ),

                                            h2: ({ children }) => (
                                                <h2 className="text-2xl font-bold mt-7 mb-3 text-gray-900">
                                                    {children}
                                                </h2>
                                            ),

                                            h3: ({ children }) => (
                                                <h3 className="text-xl font-bold mt-6 mb-3 text-gray-900">
                                                    {children}
                                                </h3>
                                            ),

                                            p: ({ children }) => (
                                                <p className="text-gray-700 leading-8 mb-5">
                                                    {children}
                                                </p>
                                            ),

                                            ul: ({ children }) => (
                                                <ul className="list-disc pl-7 mb-5 space-y-2 text-gray-700">
                                                    {children}
                                                </ul>
                                            ),

                                            ol: ({ children }) => (
                                                <ol className="list-decimal pl-7 mb-5 space-y-2 text-gray-700">
                                                    {children}
                                                </ol>
                                            ),

                                            li: ({ children }) => (
                                                <li className="pl-1">
                                                    {children}
                                                </li>
                                            ),

                                            strong: ({ children }) => (
                                                <strong className="font-bold text-gray-900">
                                                    {children}
                                                </strong>
                                            ),

                                            em: ({ children }) => (
                                                <em className="italic">
                                                    {children}
                                                </em>
                                            ),

                                            a: ({ href, children }) => (
                                                <a
                                                    href={href}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="text-blue-600 underline hover:text-blue-800"
                                                >
                                                    {children}
                                                </a>
                                            ),

                                            blockquote: ({ children }) => (
                                                <blockquote className="border-l-4 border-blue-500 pl-5 py-2 my-5 bg-blue-50 text-gray-600 rounded-r-lg">
                                                    {children}
                                                </blockquote>
                                            ),

                                            code: ({ className, children, ...props }) => {
                                                const match = /language-(\w+)/.exec(className || "");

                                                return match ? (
                                                    <SyntaxHighlighter
                                                        language={match[1]}
                                                        style={oneDark}
                                                        PreTag="div"
                                                        className="rounded-xl my-5"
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

                                            hr: () => (
                                                <hr className="my-8 border-gray-200" />
                                            ),
                                        }}
                                    >
                                        {content || "Your preview will appear here..."}
                                    </ReactMarkdown>

                                </article>

                            </div>

                        )}

                    </div>

                    {/* STATUS */}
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

                        <p className="bg-red-50 border border-red-200 text-red-700 p-4 rounded-xl mb-5">
                            {error}
                        </p>

                    )}

                    {/* SUBMIT */}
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