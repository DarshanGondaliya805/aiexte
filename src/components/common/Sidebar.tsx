import { motion } from "framer-motion";
import { useState } from "react";
import {
  FaTachometerAlt,
  FaUsers,
  FaBoxOpen,
  FaCreditCard,
  FaKey,
  FaVideo,
  FaSignOutAlt,
  FaChartLine,
} from "react-icons/fa";
import { MdMeetingRoom } from "react-icons/md";
import { useLocation, useNavigate } from "react-router-dom";

export default function Sidebar() {
  const location = useLocation();
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user") || "{}");
  const role = localStorage.getItem("role");

  // ✅ Dynamic Menu Based on Role
  const menuGroups =
    role === "admin"
      ? [
        {
          title: "Main",
          items: [
            { name: "Dashboards", icon: FaTachometerAlt, path: "/dashboard" },
          ],
        },
        {
          title: "Management",
          items: [
            { name: "Users", icon: FaUsers, path: "/users" },
            { name: "Plans", icon: FaBoxOpen, path: "/plans" },
            { name: "Videos", icon: FaVideo, path: "/videos" },
            { name: "Blogs", icon: FaBoxOpen, path: "/blogs" },
            { name: "Inquiries", icon: FaUsers, path: "/inquiries" },
          ],
        },
        {
          title: "Business",
          items: [
            { name: "Tools", icon: FaCreditCard, path: "/tools" },
            { name: " Tool Reports", icon: FaChartLine, path: "/reports/tools" },
            { name: "Plan Reports", icon: FaChartLine, path: "/reports/plans" },
            { name: "Purchased Tools", icon: FaCreditCard, path: "/purchased-tools" },
            { name: "Transactions", icon: FaCreditCard, path: "/transactions" },
          ],
        },
        {
          title: "System",
          items: [
            { name: "API Tokens", icon: FaKey, path: "/tokens" },
            { name: "Meetings", icon: MdMeetingRoom, path: "/meetings" },
          ],
        },
      ]
      : [
        {
          title: "User",
          items: [
            { name: "Dashboard", icon: FaTachometerAlt, path: "/user-dashboard" },
            { name: "My Plans", icon: FaBoxOpen, path: "/myplans" },
            { name: "Subscriptions", icon: FaCreditCard, path: "/user-subscriptions" },
            { name: "Transactions", icon: FaCreditCard, path: "/user-transactions" },
          ],
        },
      ];

  // ✅ Logout
  const handleLogout = () => {
    localStorage.clear(); // better
    navigate("/login");
  };

  return (
    <div className="h-screen w-72 bg-gradient-to-b from-white to-gray-50 border-r border-gray-200 shadow-lg flex flex-col justify-between">

      {/* Top Section */}
      <div>
        {/* Logo */}
        <div className="px-6 py-6 flex items-center gap-3 border-b border-gray-100">
          <img src="/aiextensive.png" alt="Ai Extensive" className="h-10" />
        </div>

        {/* Profile */}
        <div className="p-4 border-t border-gray-100 space-y-3">

          {/* PROFILE */}
          <motion.div
            whileHover={{ scale: 1.02 }}
            onClick={() => navigate("/admin/profile")}
            className="flex items-center gap-3 p-3 rounded-xl bg-white shadow-sm cursor-pointer hover:shadow-md transition"
          >
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-orange-400 to-[#265D85] flex items-center justify-center text-white font-bold">
              {user?.name
                ? user.name
                  .split(" ")
                  .map((n: string) => n[0])
                  .join("")
                  .toUpperCase()
                  .slice(0, 2)
                : "U"}
            </div>

            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-gray-700 truncate">
                {user?.name || "Guest User"}
              </p>
              <p className="text-xs text-gray-400 truncate">
                {user?.email || "No email"}
              </p>
              <p className="text-[10px] text-orange-500 font-semibold">
                {user?.role === "admin" ? "Super Admin" : "User"}
              </p>
            </div>
          </motion.div>

          {/* 🔥 LOGOUT (TOP) */}
          <motion.div
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleLogout}
            className="flex items-center gap-3 px-4 py-2 rounded-xl cursor-pointer bg-red-50 text-red-500 hover:bg-red-100 transition"
          >
            <FaSignOutAlt className="text-sm" />
            <span className="text-sm font-medium">Logout</span>
          </motion.div>

        </div>

        {/* Menu */}
        {menuGroups.map((group, i) => {
          // eslint-disable-next-line react-hooks/rules-of-hooks
          const [open, setOpen] = useState(true);

          return (
            <div key={i} className="mb-2">

              {/* GROUP TITLE */}
              <div
                onClick={() => setOpen(!open)}
                className="px-4 py-2 text-xs font-semibold text-gray-400 uppercase cursor-pointer flex justify-between items-center"
              >
                {group.title}
                <span className="text-xs">{open ? "−" : "+"}</span>
              </div>

              {/* ITEMS */}
              {open &&
                group.items.map((item, index) => {
                  const Icon = item.icon;
                  const isActive = location.pathname === item.path;

                  return (
                    <motion.div
                      key={index}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => navigate(item.path)}
                      className={`flex items-center gap-4 px-4 py-3 rounded-xl cursor-pointer transition-all group ${isActive
                        ? "bg-gradient-to-br from-[#265D85] to-[#F48120] text-white"
                        : "text-gray-600 hover:bg-gray-100"
                        }`}
                    >
                      <Icon
                        className={`text-lg ${isActive
                          ? "text-white"
                          : "text-gray-400 group-hover:text-[#265D85]"
                          }`}
                      />
                      <span className="text-sm font-medium">{item.name}</span>
                    </motion.div>
                  );
                })}
            </div>
          );
        })}

      </div>
    </div>
  );
}