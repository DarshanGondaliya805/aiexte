"use client";

import { motion } from "framer-motion";
import { FaTimes, FaUser, FaEnvelope, FaLock, FaPhone, FaGlobe } from "react-icons/fa";
import { useState } from "react";

export default function AddUserModal({ onClose }: { onClose: () => void }) {
  const [form, setForm] = useState({
    status: "Active",
    firstName: "",
    lastName: "",
    company: "",
    url: "",
    email: "",
    phone: "",
    password: "",
    role: "Admin",
  });

  const handleChange = (e: any) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = () => {
    console.log(form);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">

      <motion.div
        initial={{ scale: 0.85, opacity: 0, y: 40 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="w-full max-w-3xl bg-white rounded-3xl shadow-2xl border border-gray-100 overflow-hidden"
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
            className="cursor-pointer text-gray-400 hover:text-red-500 transition"
            onClick={onClose}
          />
        </div>

        {/* BODY */}
        <div className="p-6 space-y-6 max-h-[75vh] overflow-y-auto">

          {/* BASIC INFO */}
          <div>
            <h3 className="text-sm font-semibold text-gray-500 mb-3">
              Basic Information
            </h3>

            <div className="grid grid-cols-2 gap-4">

              <InputField icon={FaUser} name="firstName" placeholder="First Name" onChange={handleChange} />
              <InputField icon={FaUser} name="lastName" placeholder="Last Name" onChange={handleChange} />

              <InputField icon={FaEnvelope} name="email" placeholder="Email Address" onChange={handleChange} />
              <InputField icon={FaPhone} name="phone" placeholder="Phone Number" onChange={handleChange} />

            </div>
          </div>

          {/* COMPANY INFO */}
          <div>
            <h3 className="text-sm font-semibold text-gray-500 mb-3">
              Company Details
            </h3>

            <div className="grid grid-cols-2 gap-4">
              <InputField name="company" placeholder="Company Name" onChange={handleChange} />
              <InputField icon={FaGlobe} name="url" placeholder="Company URL" onChange={handleChange} />
            </div>
          </div>

          {/* SECURITY */}
          <div>
            <h3 className="text-sm font-semibold text-gray-500 mb-3">
              Security & Role
            </h3>

            <div className="grid grid-cols-2 gap-4">

              <InputField
                icon={FaLock}
                name="password"
                placeholder="Password"
                type="password"
                onChange={handleChange}
              />

              {/* STATUS */}
              <select
                name="status"
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white focus:ring-2 focus:ring-orange-400 outline-none"
              >
                <option>Active</option>
                <option>Inactive</option>
              </select>

              {/* ROLE */}
              <select
                name="role"
                onChange={handleChange}
                className="col-span-2 w-full px-4 py-3 rounded-xl border border-gray-200 bg-white focus:ring-2 focus:ring-[#265D85] outline-none"
              >
                <option>Admin</option>
                <option>Subscription User</option>
              </select>

            </div>
          </div>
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
            className="px-6 py-2 rounded-lg bg-gradient-to-r from-orange-400 to-[#265D85] text-white font-medium shadow hover:shadow-lg"
          >
            Save User
          </motion.button>
        </div>
      </motion.div>
    </div>
  );
}


// 🔥 Reusable Premium Input
const InputField = ({
  icon: Icon,
  ...props
}: any) => {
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