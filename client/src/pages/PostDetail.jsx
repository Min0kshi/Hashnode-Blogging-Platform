import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { oneDark } from "react-syntax-highlighter/dist/esm/styles/prism";

import API from "../api/axios";
import Navbar from "../components/layout/Navbar";

const PostDetail = () => {
    const { slug } = useParams();

    const [post, setPost] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchPost = async () => {
            setLoading(true);
            setError("");

            try {
                const response = await API.get(`/api/posts/${slug}`);
                setPost(response.data.post || response.data);
            } catch (err) {
                console.error("Post detail error:", err);

                setError(
                    err.response?.data?.message ||
                    "Unable to load this article."
                );
            } finally {
                setLoading(false);
            }
        };

        fetchPost();
    }, [slug]);

    const authorName = post?.author?.name || "Developer";

    const authorInitial = authorName.charAt(0).toUpperCase();

    const formattedDate = post?.createdAt
        ? new Date(post.createdAt).toLocaleDateString("en-IN", {
              day: "numeric",
              month: "long",
              year: "numeric",
          })
        : "Recently published";

    return (
        <div className="min-h-screen bg-[#f8f9fc]">

            <Navbar />

            <main className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:py-16">

                {/* Loading */}
                {loading && (
                    <div className="mx-auto max-w-3xl animate-pulse rounded-3xl border border-gray-200 bg-white p-8 md:p-12">

                        <div className="mb-6 h-4 w-32 rounded bg-gray-200" />

                        <div className="mb-4 h-10 w-full rounded bg-gray-200" />

                        <div className="mb-10 h-10 w-3/4 rounded bg-gray-200" />

                        <div className="mb-8 h-5 w-48 rounded bg-gray-200" />

                        <div className="h-64 rounded-2xl bg-gray-200" />

                        <div className="mt-10 space-y-4">
                            <div className="h-4 rounded bg-gray-200" />
                            <div className="h-4 rounded bg-gray-200" />
                            <div className="h-4 w-4/5 rounded bg-gray-200" />
                        </div>

                        <p className="mt-8 text-center text-sm text-gray-400">
                            Loading your reading experience...
                        </p>
                    </div>
                )}

                {/* Error */}
                {!loading && error && (
                    <div className="mx-auto max-w-2xl rounded-3xl border border-red-100 bg-white p-10 text-center shadow-sm">

                        <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-red-50 text-3xl">
                            !
                        </div>

                        <h2 className="text-2xl font-bold text-gray-900">
                            Article unavailable
                        </h2>

                        <p className="mt-3 text-gray-500">
                            {error}
                        </p>

                        <Link
                            to="/"
                            className="mt-7 inline-flex rounded-full bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
                        >
                            Back to Home
                        </Link>
                    </div>
                )}

                {/* Article */}
                {!loading && !error && post && (
                    <article className="overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-sm">

                        {/* Article Header */}
                        <header className="px-6 pb-10 pt-10 sm:px-10 md:px-14 md:pt-14">

                            {/* Breadcrumb */}
                            <div className="mb-8 flex items-center gap-2 text-sm text-gray-400">
                                <Link
                                    to="/"
                                    className="transition hover:text-blue-600"
                                >
                                    Home
                                </Link>

                                <span>/</span>

                                <span className="font-medium text-gray-600">
                                    Article
                                </span>
                            </div>

                            {/* Tags */}
                            {post.tags?.length > 0 && (
                                <div className="mb-6 flex flex-wrap gap-2">
                                    {post.tags.map((tag, index) => {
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
                                                className="rounded-full bg-blue-50 px-4 py-2 text-xs font-bold text-blue-700 transition hover:bg-blue-100"
                                            >
                                                #{tagName}
                                            </Link>
                                        ) : (
                                            <span
                                                key={tag._id || tagName || index}
                                                className="rounded-full bg-blue-50 px-4 py-2 text-xs font-bold text-blue-700"
                                            >
                                                #{tagName}
                                            </span>
                                        );
                                    })}
                                </div>
                            )}

                            {/* Title */}
                            <h1 className="text-3xl font-extrabold leading-tight tracking-tight text-gray-950 sm:text-4xl md:text-5xl">
                                {post.title}
                            </h1>

                            {/* Subtitle */}
                            {post.excerpt && (
                                <p className="mt-5 max-w-3xl text-lg leading-8 text-gray-500">
                                    {post.excerpt}
                                </p>
                            )}

                            {/* Author Information */}
                            <div className="mt-9 flex flex-wrap items-center justify-between gap-5 border-t border-gray-100 pt-7">

                                <div className="flex items-center gap-4">

                                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-linear-to-br from-blue-500 to-indigo-600 text-lg font-bold text-white shadow-md">
                                        {authorInitial}
                                    </div>

                                    <div>
                                        <p className="font-bold text-gray-900">
                                            {authorName}
                                        </p>

                                        <p className="mt-1 text-sm text-gray-400">
                                            Article Author
                                        </p>
                                    </div>

                                </div>

                                <div className="text-sm text-gray-500">
                                    <p className="font-semibold text-gray-700">
                                        {formattedDate}
                                    </p>

                                    <p className="mt-1 text-xs text-gray-400">
                                        Published article
                                    </p>
                                </div>

                            </div>

                        </header>

                        {/* Cover Image */}
                        {post.coverImage && (
                            <div className="px-4 sm:px-8 md:px-10">
                                <img
                                    src={post.coverImage}
                                    alt={post.title}
                                    className="max-h-125 w-full rounded-2xl object-cover"
                                />
                            </div>
                        )}

                        {/* Markdown Content */}
                        <div className="px-6 py-10 sm:px-10 md:px-14 md:py-14">

                            <div className="article-content max-w-none wrap-break-word text-gray-800">

                                <ReactMarkdown
                                    remarkPlugins={[remarkGfm]}
                                    components={{

                                        h1: ({ children }) => (
                                            <h1 className="mb-6 mt-10 text-3xl font-extrabold text-gray-950">
                                                {children}
                                            </h1>
                                        ),

                                        h2: ({ children }) => (
                                            <h2 className="mb-5 mt-10 border-b border-gray-100 pb-3 text-2xl font-bold text-gray-900">
                                                {children}
                                            </h2>
                                        ),

                                        h3: ({ children }) => (
                                            <h3 className="mb-4 mt-8 text-xl font-bold text-gray-900">
                                                {children}
                                            </h3>
                                        ),

                                        p: ({ children }) => (
                                            <p className="mb-6 text-base leading-8 text-gray-700 md:text-lg">
                                                {children}
                                            </p>
                                        ),

                                        a: ({ href, children }) => (
                                            <a
                                                href={href}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="font-semibold text-blue-600 underline decoration-blue-300 underline-offset-4 hover:text-blue-800"
                                            >
                                                {children}
                                            </a>
                                        ),

                                        ul: ({ children }) => (
                                            <ul className="mb-6 ml-6 list-disc space-y-2 text-gray-700">
                                                {children}
                                            </ul>
                                        ),

                                        ol: ({ children }) => (
                                            <ol className="mb-6 ml-6 list-decimal space-y-2 text-gray-700">
                                                {children}
                                            </ol>
                                        ),

                                        li: ({ children }) => (
                                            <li className="pl-2 leading-8">
                                                {children}
                                            </li>
                                        ),

                                        blockquote: ({ children }) => (
                                            <blockquote className="my-8 border-l-4 border-blue-500 bg-blue-50 px-6 py-4 italic text-gray-700">
                                                {children}
                                            </blockquote>
                                        ),

                                        img: ({ src, alt }) => (
                                            <img
                                                src={src}
                                                alt={alt || "Article image"}
                                                className="my-8 max-h-125 w-full rounded-xl object-cover"
                                            />
                                        ),

                                        code({ children, className, ...props }) {
                                            const match = /language-(\w+)/.exec(
                                                className || ""
                                            );

                                            const isBlock = Boolean(match);

                                            return isBlock ? (
                                                <SyntaxHighlighter
                                                    style={oneDark}
                                                    language={match[1]}
                                                    PreTag="div"
                                                    customStyle={{
                                                        borderRadius: "14px",
                                                        padding: "24px",
                                                        fontSize: "14px",
                                                        marginTop: "24px",
                                                        marginBottom: "24px",
                                                    }}
                                                >
                                                    {String(children).replace(/\n$/, "")}
                                                </SyntaxHighlighter>
                                            ) : (
                                                <code
                                                    className="rounded-md bg-gray-100 px-2 py-1 text-sm font-semibold text-pink-600"
                                                    {...props}
                                                >
                                                    {children}
                                                </code>
                                            );
                                        },

                                        pre: ({ children }) => (
                                            <div className="my-6 overflow-x-auto">
                                                {children}
                                            </div>
                                        ),

                                        table: ({ children }) => (
                                            <div className="my-8 overflow-x-auto">
                                                <table className="w-full border-collapse text-left text-sm">
                                                    {children}
                                                </table>
                                            </div>
                                        ),

                                        th: ({ children }) => (
                                            <th className="border border-gray-200 bg-gray-50 px-4 py-3 font-bold">
                                                {children}
                                            </th>
                                        ),

                                        td: ({ children }) => (
                                            <td className="border border-gray-200 px-4 py-3">
                                                {children}
                                            </td>
                                        ),

                                        hr: () => (
                                            <hr className="my-10 border-gray-200" />
                                        ),

                                    }}
                                >
                                    {post.content || ""}
                                </ReactMarkdown>

                            </div>

                        </div>

                        {/* Article Footer */}
                        <footer className="border-t border-gray-100 bg-gray-50 px-6 py-10 text-center sm:px-10">

                            <div className="mx-auto max-w-xl">

                                <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-100 text-2xl">
                                    ✍️
                                </div>

                                <h3 className="text-xl font-bold text-gray-900">
                                    Enjoyed this article?
                                </h3>

                                <p className="mt-2 text-sm leading-6 text-gray-500">
                                    Explore more developer stories, tutorials,
                                    and ideas from our community.
                                </p>

                                <Link
                                    to="/"
                                    className="mt-6 inline-flex items-center gap-2 rounded-full bg-blue-600 px-7 py-3 font-semibold text-white transition hover:bg-blue-700"
                                >
                                    Explore more articles
                                    <span>→</span>
                                </Link>

                            </div>

                        </footer>

                    </article>
                )}

            </main>

        </div>
    );
};

export default PostDetail;