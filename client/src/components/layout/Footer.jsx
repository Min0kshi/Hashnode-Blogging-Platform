import { Link } from "react-router-dom";

const Footer = () => {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="relative mt-20 overflow-hidden border-t border-slate-200 bg-white">

            {/* Decorative Background */}
            <div className="pointer-events-none absolute -right-32 -top-32 h-80 w-80 rounded-full bg-blue-100/60 blur-3xl" />

            <div className="relative mx-auto max-w-7xl px-6 pb-8 pt-16 lg:px-8">

                {/* Main Footer */}
                <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-4">

                    {/* Branding */}
                    <div className="lg:col-span-2">

                        <Link
                            to="/"
                            className="group inline-flex items-center gap-3"
                        >
                            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-linear-to-br from-blue-600 to-indigo-600 text-xl font-black text-white shadow-lg shadow-blue-100 transition duration-300 group-hover:rotate-6">
                                H
                            </div>

                            <span className="text-2xl font-extrabold tracking-tight text-slate-900">
                                Hashnode<span className="text-blue-600">.</span>
                            </span>
                        </Link>

                        <p className="mt-6 max-w-sm text-sm leading-7 text-slate-500">
                            A developer-first publishing community.
                            Share your knowledge, publish technical
                            articles and connect with developers.
                        </p>

                        <div className="mt-7 flex items-center gap-3">
                            <span className="h-2 w-2 animate-pulse rounded-full bg-green-500" />

                            <span className="text-xs font-semibold text-slate-500">
                                Built for developers, by developers.
                            </span>
                        </div>

                    </div>

                    {/* Platform Links */}
                    <div>

                        <h3 className="mb-6 text-sm font-bold uppercase tracking-wider text-slate-900">
                            Platform
                        </h3>

                        <ul className="space-y-4 text-sm text-slate-500">

                            <li>
                                <Link
                                    to="/"
                                    className="transition hover:translate-x-1 hover:text-blue-600"
                                >
                                    Home
                                </Link>
                            </li>

                            <li>
                                <Link
                                    to="/tags"
                                    className="transition hover:translate-x-1 hover:text-blue-600"
                                >
                                    Explore Topics
                                </Link>
                            </li>

                            <li>
                                <Link
                                    to="/dashboard"
                                    className="transition hover:translate-x-1 hover:text-blue-600"
                                >
                                    Dashboard
                                </Link>
                            </li>

                            <li>
                                <Link
                                    to="/editor/new"
                                    className="transition hover:translate-x-1 hover:text-blue-600"
                                >
                                    Write an Article
                                </Link>
                            </li>

                        </ul>

                    </div>

                    {/* Account Links */}
                    <div>

                        <h3 className="mb-6 text-sm font-bold uppercase tracking-wider text-slate-900">
                            Account
                        </h3>

                        <ul className="space-y-4 text-sm text-slate-500">

                            <li>
                                <Link
                                    to="/login"
                                    className="transition hover:translate-x-1 hover:text-blue-600"
                                >
                                    Login
                                </Link>
                            </li>

                            <li>
                                <Link
                                    to="/register"
                                    className="transition hover:translate-x-1 hover:text-blue-600"
                                >
                                    Create Account
                                </Link>
                            </li>

                            <li>
                                <Link
                                    to="/settings"
                                    className="transition hover:translate-x-1 hover:text-blue-600"
                                >
                                    Settings
                                </Link>
                            </li>

                        </ul>

                    </div>

                </div>

                {/* CTA */}
                <div className="my-14 flex flex-col items-start justify-between gap-6 rounded-3xl border border-blue-100 bg-linear-to-br from-blue-50 via-indigo-50 to-purple-50 p-7 sm:flex-row sm:items-center sm:p-10">

                    <div>
                        <h3 className="text-xl font-extrabold text-slate-900 sm:text-2xl">
                            Have something to share?
                        </h3>

                        <p className="mt-2 text-sm leading-6 text-slate-500">
                            Start writing and share your knowledge
                            with the developer community.
                        </p>
                    </div>

                    <Link
                        to="/editor/new"
                        className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-linear-to-br from-blue-600 to-indigo-600 px-6 py-3 font-bold text-white shadow-lg shadow-blue-200 transition duration-300 hover:-translate-y-1 hover:shadow-xl"
                    >
                        Start Writing
                        <span>→</span>
                    </Link>

                </div>

                {/* Bottom Footer */}
                <div className="flex flex-col items-center justify-between gap-4 border-t border-slate-200 pt-7 text-center sm:flex-row sm:text-left">

                    <p className="text-xs text-slate-400">
                        © {currentYear} Hashnode Clone. All rights reserved.
                    </p>

                    <p className="text-xs font-medium text-slate-400">
                        Made with <span className="text-red-500">♥</span> for the developer community.
                    </p>

                    <Link
                        to="/"
                        className="text-xs font-semibold text-blue-600 transition hover:text-blue-800"
                    >
                        Back to top ↑
                    </Link>

                </div>

            </div>

        </footer>
    );
};

export default Footer;