import { Avatar, Button, Dropdown } from "flowbite-react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { AiOutlineSearch } from "react-icons/ai";
import { FaMoon, FaSun, FaBars, FaTimes } from "react-icons/fa";
import { useSelector, useDispatch } from "react-redux";
import { toggleTheme } from "../redux/theme/themeSlice";
import { signoutSuccess } from "../redux/user/userSlice";
import { useEffect, useState } from "react";

export default function Header() {
  const path = useLocation().pathname;
  const location = useLocation();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { currentUser } = useSelector((state) => state.user);
  const { theme } = useSelector((state) => state.theme);

  const [searchTerm, setSearchTerm] = useState("");
  const [mobileOpen, setMobileOpen] = useState(false);

  // ----------------------------
  // SEARCH SYNC FROM URL
  // ----------------------------
  useEffect(() => {
    const urlParams = new URLSearchParams(location.search);
    const searchTermFromUrl = urlParams.get("searchTerm");
    if (searchTermFromUrl) setSearchTerm(searchTermFromUrl);
  }, [location.search]);

  // ----------------------------
  // SIGN OUT
  // ----------------------------
  const handleSignout = async () => {
    try {
      const res = await fetch("/api/user/signout", { method: "POST" });
      const data = await res.json();
      if (res.ok) dispatch(signoutSuccess());
      else console.log(data.message);
    } catch (err) {
      console.log(err.message);
    }
  };

  // ----------------------------
  // SEARCH
  // ----------------------------
  const handleSubmit = (e) => {
    e.preventDefault();
    const urlParams = new URLSearchParams(location.search);
    urlParams.set("searchTerm", searchTerm);
    navigate(`/search?${urlParams.toString()}`);
    setMobileOpen(false);
  };

  // ----------------------------
  // CTRL + K SEARCH SHORTCUT
  // ----------------------------
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.ctrlKey && e.key === "k") {
        e.preventDefault();
        document.querySelector("#global-search")?.focus();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  // ----------------------------
  // NAV LINK
  // ----------------------------
  const NavLink = ({ to, label, onClick }) => (
    <Link
      to={to}
      onClick={onClick}
      className={`relative text-sm font-medium transition-colors duration-200 ${
        path === to
          ? "text-indigo-600 dark:text-indigo-400"
          : "text-gray-600 dark:text-gray-400 hover:text-indigo-600 dark:hover:text-indigo-400"
      }`}
    >
      {label}
      {/* active indicator */}
      <span
        className={`absolute -bottom-1 left-0 h-0.5 bg-indigo-500 transition-all duration-300 ${
          path === to ? "w-full" : "w-0"
        }`}
      />
    </Link>
  );

  return (
    <>
      {/* --- FIXED STICKY NAVBAR --- */}
      <header className="fixed top-0 left-0 w-full z-50">
        <nav className="backdrop-blur-xl bg-white/90 dark:bg-gray-950/90 border-b border-gray-200 dark:border-gray-800">
          <div className="max-w-6xl mx-auto flex items-center justify-between px-4 h-16">
            {/* --- LOGO --- */}
            <Link to="/" className="text-xl font-bold tracking-tight">
              <span className="bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 text-transparent bg-clip-text">
                DailyBlog
              </span>
            </Link>

            {/* --- DESKTOP LINKS --- */}
            <div className="hidden md:flex gap-8">
              <NavLink to="/" label="Home" />
              <NavLink to="/about" label="About" />
              <NavLink to="/projects" label="Projects" />
            </div>

            {/* --- SEARCH (DESKTOP) --- */}
            <form
              onSubmit={handleSubmit}
              className="hidden lg:flex items-center bg-gray-100 dark:bg-gray-800 rounded-full px-3 py-1.5 border border-transparent focus-within:border-indigo-500/50 transition-all"
            >
              <input
                id="global-search"
                type="text"
                placeholder="Search..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="bg-transparent text-sm text-gray-700 dark:text-gray-300 placeholder-gray-500 w-40 focus:w-56 transition-all border-none outline-none ring-0 focus:outline-none focus:ring-0 focus:shadow-none appearance-none"
              />
              <div className="flex items-center gap-1 ml-2 text-xs text-gray-400 border border-gray-300 dark:border-gray-600 rounded px-1.5 py-0.5">
                <span>⌘</span>
                <span>K</span>
              </div>
              <button
                type="submit"
                className="ml-2 p-1 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 text-gray-500 transition"
              >
                <AiOutlineSearch size={16} />
              </button>
            </form>

            {/* --- RIGHT ACTIONS --- */}
            <div className="flex items-center gap-2 sm:gap-4">
              {/* Theme Toggle */}
              <Button
                color="gray"
                pill
                onClick={() => dispatch(toggleTheme())}
                className="w-9 h-9 p-0 flex items-center justify-center"
                title={theme === "light" ? "Dark mode" : "Light mode"}
              >
                {theme === "light" ? (
                  <FaMoon className="text-gray-500" />
                ) : (
                  <FaSun className="text-yellow-400" />
                )}
              </Button>

              {/* User Menu */}
              {currentUser ? (
                <Dropdown
                  arrowIcon={false}
                  inline
                  label={
                    <img
                      src={currentUser.profilePicture}
                      alt={currentUser.username}
                      className="w-8 h-8 rounded-full object-cover border border-gray-200 dark:border-gray-700"
                    />
                  }
                >
                  <Dropdown.Header>
                    <span className="block text-sm font-medium">
                      @{currentUser.username}
                    </span>
                    <span className="block text-xs text-gray-500 truncate max-w-[180px]">
                      {currentUser.email}
                    </span>
                  </Dropdown.Header>

                  <Link to="/dashboard">
                    <Dropdown.Item>Dashboard</Dropdown.Item>
                  </Link>

                  <Link to="/dashboard?tab=profile">
                    <Dropdown.Item>Profile</Dropdown.Item>
                  </Link>

                  <Dropdown.Divider />
                  <Dropdown.Item
                    onClick={handleSignout}
                    className="text-red-600 hover:text-red-700"
                  >
                    Sign out
                  </Dropdown.Item>
                </Dropdown>
              ) : (
                <Link to="/sign-in" className="hidden sm:block">
                  <Button gradientDuoTone="purpleToBlue" size="sm">
                    Sign In
                  </Button>
                </Link>
              )}

              {/* Mobile Menu Button */}
              <button
                onClick={() => setMobileOpen(true)}
                className="md:hidden p-2 text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition"
              >
                <FaBars size={20} />
              </button>
            </div>
          </div>
        </nav>
      </header>

      {/* --- MOBILE DRAWER --- */}
      <div
        className={`fixed inset-0 z-50 transition-all duration-300 ${
          mobileOpen ? "visible" : "invisible pointer-events-none"
        }`}
      >
        {/* Overlay */}
        <div
          className={`absolute inset-0 bg-black/50 backdrop-blur-sm transition-opacity duration-300 ${
            mobileOpen ? "opacity-100" : "opacity-0"
          }`}
          onClick={() => setMobileOpen(false)}
        />

        {/* Panel */}
        <div
          className={`absolute right-0 top-0 h-full w-72 max-w-full bg-white dark:bg-gray-900 shadow-2xl transform transition-transform duration-300 ease-in-out ${
            mobileOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          {/* Header */}
          <div className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-800">
            <span className="text-lg font-bold bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 text-transparent bg-clip-text">
              Menu
            </span>
            <button
              onClick={() => setMobileOpen(false)}
              className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition"
            >
              <FaTimes size={20} />
            </button>
          </div>

          {/* Content */}
          <div className="p-4 flex flex-col gap-6">
            {/* Mobile Search */}
            <form onSubmit={handleSubmit} className="relative">
              <input
                type="text"
                placeholder="Search posts..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 rounded-xl bg-gray-100 dark:bg-gray-800 border-none text-gray-900 dark:text-gray-100 placeholder-gray-500 focus:ring-2 focus:ring-indigo-500 transition"
              />
              <AiOutlineSearch
                size={20}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
              />
            </form>

            {/* Links */}
            <div className="flex flex-col gap-4">
              <NavLink
                to="/"
                label="Home"
                onClick={() => setMobileOpen(false)}
              />
              <NavLink
                to="/about"
                label="About"
                onClick={() => setMobileOpen(false)}
              />
              <NavLink
                to="/projects"
                label="Projects"
                onClick={() => setMobileOpen(false)}
              />
            </div>

            {/* Divider */}
            <div className="h-px bg-gray-200 dark:bg-gray-800" />

            {/* Mobile Auth */}
            {currentUser ? (
              <div className="flex flex-col gap-4">
                <div className="flex items-center gap-3">
                  <img
                    src={currentUser.profilePicture}
                    alt={currentUser.username}
                    className="w-10 h-10 rounded-full object-cover"
                  />
                  <div>
                    <p className="text-sm font-medium text-gray-900 dark:text-gray-100">
                      @{currentUser.username}
                    </p>
                    <p className="text-xs text-gray-500">{currentUser.email}</p>
                  </div>
                </div>
                <div className="flex flex-col gap-2">
                  <Link
                    to="/dashboard"
                    className="px-4 py-2 rounded-lg bg-gray-100 dark:bg-gray-800 text-center text-sm font-medium hover:bg-gray-200 dark:hover:bg-gray-700 transition"
                    onClick={() => setMobileOpen(false)}
                  >
                    Dashboard
                  </Link>
                  <button
                    onClick={() => {
                      handleSignout();
                      setMobileOpen(false);
                    }}
                    className="px-4 py-2 rounded-lg bg-red-50 text-red-600 text-center text-sm font-medium hover:bg-red-100 transition"
                  >
                    Sign out
                  </button>
                </div>
              </div>
            ) : (
              <Link
                to="/sign-in"
                onClick={() => setMobileOpen(false)}
                className="w-full py-3 rounded-xl bg-indigo-600 text-white text-center font-medium hover:bg-indigo-700 transition"
              >
                Sign In
              </Link>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
