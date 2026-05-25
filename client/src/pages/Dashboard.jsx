import { useEffect, useState } from "react";
import { useLocation, Link } from "react-router-dom";
import { FaBars, FaTimes, FaHome, FaUser, FaFileAlt, FaUsers, FaComment } from "react-icons/fa";
import DashSidebar from "../components/DashSidebar";
import DashProfile from "../components/DashProfile";
import DashPosts from "../components/DashPosts";
import DashUsers from "../components/DashUsers";
import DashComments from "../components/DashComments";
import DashboardComp from "../components/DashboardComp";

export default function Dashboard() {
  const location = useLocation();
  const [tab, setTab] = useState("");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    const urlParams = new URLSearchParams(location.search);
    const tabFromUrl = urlParams.get("tab");
    if (tabFromUrl) {
      setTab(tabFromUrl);
    } else {
      setTab("dash"); // Default to dashboard overview
    }
  }, [location.search]);

  // Sidebar navigation items
  const navItems = [
    { id: "dash", label: "Dashboard", icon: FaHome },
    { id: "profile", label: "Profile", icon: FaUser },
    { id: "posts", label: "Posts", icon: FaFileAlt },
    { id: "users", label: "Users", icon: FaUsers },
    { id: "comments", label: "Comments", icon: FaComment },
  ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 flex">
      
      {/* --- DESKTOP SIDEBAR --- */}
      <aside className="w-64 hidden md:flex flex-col fixed inset-y-0 left-0 z-40 border-r border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900">
        <DashSidebar />
      </aside>

      {/* --- MAIN CONTENT --- */}
      <main className="flex-1 md:ml-64">

        {/* Content Area */}
        <div className="p-4 md:p-8 max-w-6xl mx-auto">
          
          {/* Page Header */}
          <div className="mb-6 md:hidden">
            <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
              {navItems.find((item) => item.id === tab)?.label || "Dashboard"}
            </h1>
          </div>

          {/* Content */}
          <div className="transition-all duration-300">
            {tab === "dash" && <DashboardComp />}
            {tab === "profile" && <DashProfile />}
            {tab === "posts" && <DashPosts />}
            {tab === "users" && <DashUsers />}
            {tab === "comments" && <DashComments />}
            
            {!tab && (
              <div className="flex flex-col items-center justify-center min-h-[60vh] text-gray-500 dark:text-gray-400">
                <div className="w-16 h-16 mb-4 rounded-full bg-gray-200 dark:bg-gray-800 flex items-center justify-center">
                  <FaHome size={24} className="text-gray-400" />
                </div>
                <p className="text-lg">Select a section from the sidebar</p>
              </div>
            )}
          </div>
        </div>
      </main>

      {/* --- MOBILE SIDEBAR DRAWER --- */}
      <div
        className={`fixed inset-0 z-50 transition-all duration-300 md:hidden ${
          sidebarOpen ? "visible" : "invisible pointer-events-none"
        }`}
      >
        {/* Overlay */}
        <div
          className={`absolute inset-0 bg-black/50 backdrop-blur-sm transition-opacity duration-300 ${
            sidebarOpen ? "opacity-100" : "opacity-0"
          }`}
          onClick={() => setSidebarOpen(false)}
        />

        {/* Sidebar Panel */}
        <div
          className={`absolute left-0 top-0 h-full w-72 max-w-full bg-white dark:bg-gray-900 shadow-2xl transform transition-transform duration-300 ease-in-out ${
            sidebarOpen ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          {/* Header */}
          <div className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-800">
            <span className="text-lg font-bold bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 text-transparent bg-clip-text">
              Menu
            </span>
            <button
              onClick={() => setSidebarOpen(false)}
              className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition"
            >
              <FaTimes size={20} />
            </button>
          </div>

          {/* Navigation */}
          <nav className="p-4 flex flex-col gap-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = tab === item.id;
              
              return (
                <Link
                  key={item.id}
                  to={`/dashboard?tab=${item.id}`}
                  onClick={() => setSidebarOpen(false)}
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${
                    isActive
                      ? "bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 font-medium"
                      : "text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800"
                  }`}
                >
                  <Icon size={18} />
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>
      </div>
    </div>
  );
}