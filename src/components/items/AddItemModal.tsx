"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  FaTimes,
  FaBoxOpen,
  FaKey,
  FaNetworkWired,
  FaLink,
} from "react-icons/fa";

interface AddItemModalProps {
  onClose: () => void;
  onAdd?: (item: any) => void;
}

export default function AddItemModal({ onClose, onAdd }: AddItemModalProps) {
  const [form, setForm] = useState({
    name: "",
    uniqueKey: "",
    allowedIPs: "",
    redirectUrl: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = () => {
    const newItem = {
      id: Date.now(),
      name: form.name,
      uniqueKey: form.uniqueKey,
      allowedIPs: form.allowedIPs.split(",").map((ip) => ip.trim()),
      redirectUrl: form.redirectUrl,
      createdAt: new Date().toISOString(),
      status: "Active",
    };

    onAdd?.(newItem);
    onClose();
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
              Add New Item
            </h2>
            <p className="text-sm text-gray-500">
              Create and manage your product item
            </p>
          </div>

          <FaTimes
            className="cursor-pointer text-gray-400 hover:text-red-500 transition"
            onClick={onClose}
          />
        </div>

        {/* BODY */}
        <div className="p-6 space-y-6">

          {/* BASIC INFO */}
          <div>
            <h3 className="text-sm font-semibold text-gray-500 mb-3">
              Item Details
            </h3>

            <div className="grid grid-cols-2 gap-4">

              <InputField
                icon={FaBoxOpen}
                name="name"
                placeholder="Item Name"
                value={form.name}
                onChange={handleChange}
              />

              <InputField
                icon={FaKey}
                name="uniqueKey"
                placeholder="Unique Key"
                value={form.uniqueKey}
                onChange={handleChange}
              />

            </div>
          </div>

          {/* NETWORK CONFIG */}
          <div>
            <h3 className="text-sm font-semibold text-gray-500 mb-3">
              Network Configuration
            </h3>

            <div className="space-y-4">

              <InputField
                icon={FaNetworkWired}
                name="allowedIPs"
                placeholder="Allowed IPs (comma separated)"
                value={form.allowedIPs}
                onChange={handleChange}
              />

              <InputField
                icon={FaLink}
                name="redirectUrl"
                placeholder="Redirect URL"
                value={form.redirectUrl}
                onChange={handleChange}
              />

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
            Add Item
          </motion.button>
        </div>
      </motion.div>
    </div>
  );
}


// 🔥 Reusable Premium Input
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