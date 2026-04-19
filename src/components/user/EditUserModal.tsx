"use client";

import { motion } from "framer-motion";
import {
  FaTimes,
  FaUser,
  FaEnvelope,
  FaPhone,
  FaLock,
} from "react-icons/fa";
import { useState } from "react";
import { updateUser } from "../../data/userService";

export default function EditUserModal({ user, onClose }: any) {
  const [form, setForm] = useState({
    name: user.name,
    email: user.email,
    phone: user.phone,
    password: "",
    role: user.role,
    isActive: user.isActive,
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async () => {
    try {
      setLoading(true);
      setError("");

      await updateUser(user.id, form);

      onClose();
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e: any) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">

      <motion.div
        initial={{ scale: 0.85, opacity: 0, y: 40 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="w-full max-w-2xl bg-white rounded-3xl shadow-2xl border border-gray-100 overflow-hidden"
      >

        {/* HEADER */}
        <div className="flex justify-between items-center px-6 py-5 border-b bg-gradient-to-r from-orange-50 to-blue-50">
          <div>
            <h2 className="text-xl font-bold text-[#265D85]">
              Edit User
            </h2>
            <p className="text-sm text-gray-500">
              Update user details
            </p>
          </div>

          <FaTimes
            className="cursor-pointer text-gray-400 hover:text-red-500"
            onClick={onClose}
          />
        </div>

        {/* BODY */}
        <div className="p-6 space-y-5">

          {/* ERROR */}
          {error && (
            <div className="text-red-500 text-sm bg-red-50 px-4 py-2 rounded-lg">
              {error}
            </div>
          )}

          {/* NAME */}
          <InputField
            icon={FaUser}
            name="name"
            value={form.name}
            placeholder="Full Name"
            onChange={handleChange}
          />

          {/* EMAIL */}
          <InputField
            icon={FaEnvelope}
            name="email"
            value={form.email}
            placeholder="Email Address"
            onChange={handleChange}
          />

          {/* PHONE */}
          <InputField
            icon={FaPhone}
            name="phone"
            value={form.phone}
            placeholder="Phone Number"
            onChange={handleChange}
          />

          {/* PASSWORD */}
          <InputField
            icon={FaLock}
            name="password"
            type="password"
            placeholder="New Password (optional)"
            onChange={handleChange}
          />

          {/* ROLE */}
          <select
            name="role"
            value={form.role}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white focus:ring-2 focus:ring-[#265D85] outline-none"
          >
            <option value="admin">Admin</option>
            <option value="user">User</option>
          </select>

          {/* STATUS */}
          <select
            name="isActive"
            value={form.isActive ? "true" : "false"}
            onChange={(e) =>
              setForm({
                ...form,
                isActive: e.target.value === "true",
              })
            }
            className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white focus:ring-2 focus:ring-orange-400 outline-none"
          >
            <option value="true">Active</option>
            <option value="false">Inactive</option>
          </select>

        </div>

        {/* FOOTER */}
        <div className="flex justify-end gap-3 px-6 py-4 border-t bg-gray-50">
          <button
            onClick={onClose}
            className="px-5 py-2 rounded-lg bg-gray-100 hover:bg-gray-200 text-sm"
          >
            Cancel
          </button>

          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={handleSubmit}
            disabled={loading}
            className="px-6 py-2 rounded-lg bg-gradient-to-r from-orange-400 to-[#265D85] text-white font-medium shadow disabled:opacity-50"
          >
            {loading ? "Saving..." : "Save Changes"}
          </motion.button>
        </div>

      </motion.div>
    </div>
  );
}

// 🔥 Reusable Input
const InputField = ({ icon: Icon, ...props }: any) => {
  return (
    <div className="relative group">
      {Icon && (
        <Icon className="absolute left-3 top-4 text-gray-400 text-sm group-focus-within:text-[#265D85]" />
      )}

      <input
        {...props}
        className={`w-full ${
          Icon ? "pl-10" : "pl-4"
        } pr-3 py-3 rounded-xl border border-gray-200 bg-white 
        focus:ring-2 focus:ring-[#265D85]/40 focus:border-[#265D85] 
        outline-none transition shadow-sm`}
      />
    </div>
  );
};