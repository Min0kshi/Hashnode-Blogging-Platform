import { Link } from "react-router-dom";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-950 text-slate-300">

      <div className="max-w-7xl mx-auto px-6 md:px-10 pt-14 pb-8">

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 pb-12">

          {/* BRAND */}
          <div>
            <Link to="/" className="flex items-center gap-3 mb-4">
              <div className="bg-blue-600 p-3 rounded-xl text-white font-bold">
                H
              </div>

              <span className="text-2xl font-bold text-white">
                Hashnode
              </span>
            </Link>

            <p className="text-sm leading-7 text-slate-400 max-w-xs">
              A community where developers share knowledge,
              publish articles, and grow together.
            </p>

            <div className="flex gap-3 mt-6">

              <a
                href="https://github.com"
                target="_blank"
                rel="noreferrer"
                className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-blue-600 transition"
              >
                GH
              </a>

              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-blue-600 transition"
              >
                in
              </a>

              <a
                href="https://twitter.com"
                target="_blank"
                rel="noreferrer"
                className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-blue-600 transition"
              >
                X
              </a>

            </div>
          </div>

          {/* EXPLORE */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-5">
              Explore
            </h3>

            <ul className="space-y-3 text-sm">
              <li><Link to="/" className="hover:text-blue-400">Home</Link></li>
              <li><Link to="/tags" className="hover:text-blue-400">Explore Tags</Link></li>
              <li><Link to="/login" className="hover:text-blue-400">Sign In</Link></li>
              <li><Link to="/register" className="hover:text-blue-400">Create Account</Link></li>
            </ul>
          </div>

          {/* RESOURCES */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-5">
              Resources
            </h3>

            <ul className="space-y-3 text-sm">
              <li>
                <a href="https://developer.mozilla.org/" target="_blank" rel="noreferrer" className="hover:text-blue-400">
                  Documentation
                </a>
              </li>

              <li>
                <a href="https://github.com/" target="_blank" rel="noreferrer" className="hover:text-blue-400">
                  GitHub
                </a>
              </li>

              <li>
                <a href="https://stackoverflow.com/" target="_blank" rel="noreferrer" className="hover:text-blue-400">
                  Community
                </a>
              </li>
            </ul>
          </div>

          {/* COMMUNITY */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-5">
              Keep Learning
            </h3>

            <p className="text-sm text-slate-400 leading-6 mb-4">
              Keep exploring new ideas, sharing your knowledge,
              and growing as a developer.
            </p>

            <Link
              to="/register"
              className="inline-block bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-lg text-sm font-semibold transition"
            >
              Join the Community →
            </Link>
          </div>

        </div>

        {/* BOTTOM FOOTER */}
        <div className="border-t border-slate-800 pt-6 flex flex-col md:flex-row justify-between items-center gap-4">

          <p className="text-sm text-slate-500 text-center">
            © {currentYear} Hashnode. All rights reserved.
          </p>

          <p className="text-sm text-slate-500">
            Made with <span className="text-red-500">♥</span> for developers
          </p>

          <button
            onClick={() =>
              window.scrollTo({
                top: 0,
                behavior: "smooth",
              })
            }
            className="flex items-center gap-2 text-sm text-slate-400 hover:text-white transition"
          >
            ↑ Back to top
          </button>

        </div>

      </div>
    </footer>
  );
};

export default Footer;