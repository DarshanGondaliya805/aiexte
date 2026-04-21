"use client";

import { motion } from "framer-motion";
import {
  FaTimes,
  FaUser,
  FaEnvelope,
  FaLock,
  FaPhone,
  FaUserShield,
} from "react-icons/fa";
import { useState } from "react";
import { createUser } from "../../data/userService";

export default function AddUserModal({
  onClose,
}: {
  onClose: () => void;
}) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    role: "user", // ✅ default role
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e: any) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    try {
      setLoading(true);
      setError("");

      // 🔥 basic validation
      if (!form.name || !form.email || !form.password) {
        return setError("Please fill all required fields");
      }

      await createUser(form);

      onClose();
    } 
      catch (err: any) {
        console.error("FULL ERROR:", err);
        setError(err.message);
      }
     finally {
      setLoading(false);
    }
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
              Create New User
            </h2>
            <p className="text-sm text-gray-500">
              Add a new user to your platform
            </p>
          </div>

          <FaTimes
            className="cursor-pointer text-gray-400 hover:text-red-500"
            onClick={onClose}
          />
        </div>

        {/* BODY */}
        <div className="p-6 space-y-5">

          {error && (
            <div className="text-red-500 text-sm bg-red-50 px-4 py-2 rounded-lg">
              {error}
            </div>
          )}

          <InputField icon={FaUser} name="name" placeholder="Full Name" onChange={handleChange} />
          <InputField icon={FaEnvelope} name="email" placeholder="Email Address" onChange={handleChange} />
          <InputField icon={FaPhone} name="phone" placeholder="Phone Number" onChange={handleChange} />
          <InputField icon={FaLock} name="password" type="password" placeholder="Password" onChange={handleChange} />

          {/* 🔥 ROLE DROPDOWN */}
          <SelectField
            icon={FaUserShield}
            name="role"
            value={form.role}
            onChange={handleChange}
            options={[
              { label: "User", value: "user" },
              { label: "Admin", value: "admin" },
            ]}
          />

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
            {loading ? "Creating..." : "Save User"}
          </motion.button>
        </div>
      </motion.div>
    </div>
  );
}



const InputField = ({ icon: Icon, ...props }: any) => {
  return (
    <div className="relative group">
      {Icon && (
        <Icon className="absolute left-3 top-4 text-gray-400 text-sm group-focus-within:text-[#265D85]" />
      )}

      <input
        {...props}
        className={`w-full ${Icon ? "pl-10" : "pl-4"} pr-3 py-3 rounded-xl border border-gray-200 
        focus:ring-2 focus:ring-[#265D85]/40 focus:border-[#265D85] outline-none transition shadow-sm`}
      />
    </div>
  );
};


const SelectField = ({ icon: Icon, options, ...props }: any) => {
  return (
    <div className="relative group">
      {Icon && (
        <Icon className="absolute left-3 top-4 text-gray-400 text-sm group-focus-within:text-[#265D85]" />
      )}

      <select
        {...props}
        className={`w-full ${Icon ? "pl-10" : "pl-4"} pr-3 py-3 rounded-xl border border-gray-200 
        focus:ring-2 focus:ring-[#265D85]/40 focus:border-[#265D85] outline-none transition shadow-sm bg-white`}
      >
        {options.map((opt: any) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
    </div>
  );
};