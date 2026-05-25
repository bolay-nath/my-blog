import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { signoutSuccess } from "../redux/user/userSlice";
import {
  HiUser,
  HiArrowSmRight,
  HiDocumentText,
  HiOutlineUserGroup,
  HiAnnotation,
  HiChartPie,
  HiLogout,
  HiCog,
} from "react-icons/hi";

export default function DashSidebar() {
  const location = useLocation();
  const dispatch = useDispatch();
  const { currentUser } = useSelector((state) => state.user);
  const [tab, setTab] = useState("");

  useEffect(() => {
    const urlParams = new URLSearchParams(location.search);
    const tabFromUrl = urlParams.get("tab");
    if (tabFromUrl) {
      setTab(tabFromUrl);
    } else {
      setTab("dash"); // Default tab
    }
  }, [location.search]);

  const handleSignout = async () => {
    try {
      const res = await fetch("/api/user/signout", { method: "POST" });
      const data = await res.json();
      if (!res.ok) {
        console.log(data.message);
      } else {
        dispatch(signoutSuccess());
      }
    } catch (error) {
      console.log(error.message);
    }
  };

  const navItems = [
    {
      id: "dash",
      label: "Dashboard",
      icon: HiChartPie,
      adminOnly: true,
    },
    {
      id: "profile",
      label: "Profile",
      icon: HiUser,
      adminOnly: false,
    },
    {
      id: "posts",
      label: "Posts",
      icon: HiDocumentText,
      adminOnly: true,
    },
    {
      id: "users",
      label: "Users",
      icon: HiOutlineUserGroup,
      adminOnly: true,
    },
    {
      id: "comments",
      label: "Comments",
      icon: HiAnnotation,
      adminOnly: true,
    },
  ];

  return (
    <div className="w-full h-full flex flex-col">
      {/* Header */}
      <div className="p-4 border-b border-gray-200 dark:border-gray-800">
        <div className="flex items-center gap-3">
          <img
            src={currentUser.profilePicture || "https://via.placeholder.com/40"}
            alt={currentUser.username}
            className="w-10 h-10 rounded-full object-cover border-2 border-indigo-500"
          />
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-gray-900 dark:text-white truncate">
              {currentUser.username}
            </p>
            <p className="text-xs text-gray-500 truncate">
              {currentUser.email}
            </p>
          </div>
        </div>

        {/* Admin Badge */}
        {currentUser.isAdmin && (
          <div className="mt-3 inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-indigo-100 dark:bg-indigo-900/30 text-xs font-medium text-indigo-600 dark:text-indigo-400">
            <HiCog className="w-3 h-3" />
            Admin
          </div>
        )}
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
        {navItems.map((item) => {
          // Skip admin-only items if not admin
          if (item.adminOnly && !currentUser.isAdmin) return null;

          const Icon = item.icon;
          const isActive = tab === item.id;

          return (
            <Link
              key={item.id}
              to={`/dashboard?tab=${item.id}`}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 ${
                isActive
                  ? "bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400"
                  : "text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 hover:text-gray-900 dark:hover:text-white"
              }`}
            >
              <Icon className="w-5 h-5" />
              {item.label}

              {/* Active Indicator */}
              {isActive && (
                <span className="ml-auto w-1.5 h-1.5 rounded-full bg-indigo-500"></span>
              )}
            </Link>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="p-3 border-t border-gray-200 dark:border-gray-800">
        <button
          onClick={handleSignout}
          className="flex items-center gap-3 w-full px-3 py-2.5 rounded-xl text-sm font-medium text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 transition-all duration-200"
        >
          <HiLogout className="w-5 h-5" />
          Sign Out
        </button>
      </div>
    </div>
  );
}
