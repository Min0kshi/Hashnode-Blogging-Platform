import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import useAuth from "../../hooks/useAuth";
import ThemeToggle from "./ThemeToggle";


const Navbar = () => {
    const { user, isAuthenticated, logout } = useAuth();

    const [mobileMenu, setMobileMenu] = useState(false);

    const navigate = useNavigate();

    const userName = user?.name || "Developer";
    const userInitial = userName.charAt(0).toUpperCase();

    const handleLogout = () => {
        logout();
        setMobileMenu(false);
        navigate("/login");
    };

    const navLinkClass = ({ isActive }) =>
        `relative text-sm font-semibold transition-all duration-300 ${
            isActive
                ? "text-blue-600"
                : "text-slate-600 hover:text-blue-600"
        }`;

    const closeMobileMenu = () => {
        setMobileMenu(false);
    };

    return (
        <nav className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/90 backdrop-blur-xl">

            <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">

                {/* LOGO */}

                <Link
                    to="/"
                    onClick={closeMobileMenu}
                    className="group flex items-center gap-2"
                >
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-linear-to-br from-blue-600 to-indigo-600 text-xl font-black text-white shadow-lg shadow-blue-200 transition duration-300 group-hover:rotate-6 group-hover:scale-110">
                        H
                    </div>

                    <span className="text-2xl font-extrabold tracking-tight text-slate-900">
                        Hashnode<span className="text-blue-600">.</span>
                    </span>
                </Link>

                {/* DESKTOP NAVIGATION */}

                <div className="hidden items-center gap-8 md:flex">

                    <NavLink to="/" end className={navLinkClass}>
                        Home
                    </NavLink>

                    <NavLink to="/tags" className={navLinkClass}>
                        Explore
                    </NavLink>

                    <NavLink to="/tags" className={navLinkClass}>
                        Topics
                    </NavLink>

                </div>

                {/* AUTHENTICATION SECTION */}

                <div className="hidden items-center gap-4 md:flex">

                    {isAuthenticated ? (
                        <>

                            <Link
                                to="/editor/new"
                                className="rounded-xl bg-linear-to-r from-blue-600 to-indigo-600 px-5 py-2.5 text-sm font-bold text-white shadow-md shadow-blue-100 transition duration-300 hover:-translate-y-0.5 hover:shadow-lg"
                            >
                                + Write Article
                            </Link>

                            <NavLink
                                to="/dashboard"
                                className={navLinkClass}
                            >
                                Dashboard
                            </NavLink>

                            <Link
                                to={`/profile/${user?._id}`}
                                className="flex items-center gap-2 rounded-full border border-slate-200 p-1.5 pr-4 transition hover:border-blue-300 hover:bg-blue-50"
                            >
                                {user?.avatarUrl ? (
                                    <img
                                        src={user.avatarUrl}
                                        alt={userName}
                                        className="h-8 w-8 rounded-full object-cover"
                                    />
                                ) : (
                                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-600 text-sm font-bold text-white">
                                        {userInitial}
                                    </div>
                                )}

                                <span className="max-w-24 truncate text-sm font-semibold text-slate-700">
                                    {userName}
                                </span>
                            </Link>

                            <NavLink
                                to="/settings"
                                className={navLinkClass}
                            >
                                Settings
                            </NavLink>

                            <button
                                onClick={handleLogout}
                                className="rounded-xl border border-red-100 px-4 py-2 text-sm font-semibold text-red-500 transition hover:border-red-200 hover:bg-red-50"
                            >
                                Logout
                            </button>
<ThemeToggle />
                        </>
                    ) : (
                        <>

                            <Link
                                to="/login"
                                className="px-4 py-2 text-sm font-bold text-slate-700 transition hover:text-blue-600"
                            >
                                Login
                            </Link>

                            <Link
                                to="/register"
                                className="rounded-xl bg-linear-to-r from-blue-600 to-indigo-600 px-6 py-2.5 text-sm font-bold text-white shadow-lg shadow-blue-100 transition duration-300 hover:-translate-y-0.5 hover:shadow-xl"
                            >
                                Get Started →
                            </Link>

                        </>
                    )}

                </div>

                {/* MOBILE MENU BUTTON */}

                <button
                    onClick={() => setMobileMenu(!mobileMenu)}
                    className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 text-xl text-slate-700 transition hover:bg-blue-50 md:hidden"
                    aria-label="Toggle navigation menu"
                    aria-expanded={mobileMenu}
                >
                    {mobileMenu ? "✕" : "☰"}
                </button>

            </div>

            {/* MOBILE NAVIGATION */}

            <div
                className={`grid overflow-hidden transition-all duration-300 ease-in-out md:hidden ${
                    mobileMenu
                        ? "grid-rows-[1fr] opacity-100"
                        : "grid-rows-[0fr] opacity-0"
                }`}
            >
                <div className="min-h-0 overflow-hidden">

                    <div className="flex flex-col gap-4 border-t border-slate-100 bg-white px-6 py-6">

                        <NavLink
                            to="/"
                            end
                            className={navLinkClass}
                            onClick={closeMobileMenu}
                        >
                            Home
                        </NavLink>

                        <NavLink
                            to="/tags"
                            className={navLinkClass}
                            onClick={closeMobileMenu}
                        >
                            Explore Topics
                        </NavLink>

                        {isAuthenticated ? (
                            <>

                                <Link
                                    to="/editor/new"
                                    onClick={closeMobileMenu}
                                    className="rounded-xl bg-linear-to-r from-blue-600 to-indigo-600 px-5 py-3 text-center font-bold text-white"
                                >
                                    + Write Article
                                </Link>

                                <NavLink
                                    to="/dashboard"
                                    className={navLinkClass}
                                    onClick={closeMobileMenu}
                                >
                                    Dashboard
                                </NavLink>

                                <NavLink
                                    to={`/profile/${user?._id}`}
                                    className={navLinkClass}
                                    onClick={closeMobileMenu}
                                >
                                    My Profile
                                </NavLink>

                                <NavLink
                                    to="/settings"
                                    className={navLinkClass}
                                    onClick={closeMobileMenu}
                                >
                                    Settings
                                </NavLink>

                                <button
                                    onClick={handleLogout}
                                    className="rounded-xl bg-red-50 px-4 py-3 text-left font-semibold text-red-600"
                                >
                                    Logout
                                </button>

                            </>
                        ) : (
                            <>

                                <Link
                                    to="/login"
                                    onClick={closeMobileMenu}
                                    className="font-semibold text-slate-700"
                                >
                                    Login
                                </Link>

                                <Link
                                    to="/register"
                                    onClick={closeMobileMenu}
                                    className="rounded-xl bg-blue-600 px-5 py-3 text-center font-bold text-white"
                                >
                                    Get Started →
                                </Link>

                            </>
                        )}

                    </div>

                </div>
            </div>

        </nav>
    );
};

export default Navbar;