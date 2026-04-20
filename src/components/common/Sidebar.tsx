import { motion } from "framer-motion";
import {
  FaTachometerAlt,
  FaUsers,
  FaBoxOpen,
  FaCreditCard,
  FaKey,
  FaSignOutAlt,
  FaVideo,
} from "react-icons/fa";
import { MdMeetingRoom } from "react-icons/md";
import { useLocation, useNavigate } from "react-router-dom";

export default function Sidebar() {
  const location = useLocation();
  const navigate = useNavigate();

  const role = localStorage.getItem("role"); // 👈 get role

  // ✅ Dynamic Menu Based on Role
  const menuItems =
    role === "admin"
      ? [
        { name: "Dashboard", icon: FaTachometerAlt, path: "/dashboard" },
        { name: "Users", icon: FaUsers, path: "/users" },
        { name: "Plans", icon: FaBoxOpen, path: "/plans" },
        { name: "Videos", icon: FaVideo, path: "/videos" },
        // { name: "Item Master", icon: FaBoxOpen, path: "/items" },
        { name: "Subscriptions", icon: FaCreditCard, path: "/subscriptions" },
        { name: "API Tokens", icon: FaKey, path: "/tokens" },
        { name: "Meetings", icon: MdMeetingRoom, path: "/meetings" },
      ]
      : [
        { name: "Dashboard", icon: FaTachometerAlt, path: "/user-dashboard" },
        { name: "My Plans", icon: FaBoxOpen, path: "/myplans" },
        {
          name: "Subscriptions",
          icon: FaCreditCard,
          path: "/user-subscriptions",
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
        <div className="p-4 border-t border-gray-100">
          <motion.div
            whileHover={{ scale: 1.02 }}
            onClick={() =>
              navigate(role === "admin" ? "/admin/profile" : "/profile")
            }
            className="flex items-center gap-3 p-3 rounded-xl bg-white shadow-sm cursor-pointer hover:shadow-md transition"
          >
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-orange-400 to-[#265D85] flex items-center justify-center text-white font-bold">
              {role === "admin" ? "SA" : "US"}
            </div>

            <div>
              <p className="text-sm font-semibold text-gray-700">
                {role === "admin" ? "System Admin" : "User"}
              </p>
              <p className="text-xs text-gray-400">
                {role === "admin" ? "Super Admin" : "Client"}
              </p>
            </div>
          </motion.div>
        </div>

        {/* Menu */}
        <div className="mt-0 px-3 space-y-2">
          {menuItems.map((item, index) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;

            return (
              <motion.div
                key={index}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => navigate(item.path)}
                className={`flex items-center gap-4 px-4 py-3 rounded-xl cursor-pointer transition-all group ${isActive
                    ? "bg-gradient-to-br from-[#265D85] via-[#1e3f5a] to-[#F48120] text-white shadow-md"
                    : "text-gray-600 hover:bg-gray-100"
                  }`}
              >
                <Icon
                  className={`text-lg ${isActive
                      ? "text-white"
                      : "text-gray-400 group-hover:text-[#265D85]"
                    }`}
                />
                <span className="font-medium text-sm">{item.name}</span>
              </motion.div>
            );
          })}

          {/* Logout */}
          <motion.div
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleLogout}
            className="flex items-center gap-4 px-4 py-3 rounded-xl cursor-pointer text-red-500 hover:bg-red-50 transition-all group mt-4"
          >
            <FaSignOutAlt className="text-lg" />
            <span className="font-medium text-sm">Logout</span>
          </motion.div>
        </div>
      </div>
    </div>
  );
}