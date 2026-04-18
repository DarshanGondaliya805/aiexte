"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  FaTimes,
  FaTag,
  FaRupeeSign,
  FaStar,
} from "react-icons/fa";

interface AddSubscriptionModalProps {
  onClose: () => void;
  onAdd?: (plan: any) => void;
}

export default function AddSubscriptionModal({
  onClose,
  onAdd,
}: AddSubscriptionModalProps) {
  const [form, setForm] = useState({
    name: "",
    price: "",
    description: "",
    features: "",
    highlight: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = () => {
    const newPlan = {
      id: Date.now(),
      name: form.name,
      price: Number(form.price),
      description: form.description,
      highlight: form.highlight,
      features: form.features
        .split("\n")
        .map((f) => f.trim())
        .filter((f) => f !== ""),
      createdAt: new Date().toISOString(),
      status: "Active",
    };

    onAdd?.(newPlan);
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
              Add Subscription Plan
            </h2>
            <p className="text-sm text-gray-500">
              Create pricing plan with features
            </p>
          </div>

          <FaTimes
            className="cursor-pointer text-gray-400 hover:text-red-500"
            onClick={onClose}
          />
        </div>

        {/* BODY */}
        <div className="p-6 space-y-6">

          {/* BASIC */}
          <div>
            <h3 className="text-sm font-semibold text-gray-500 mb-3">
              Basic Info
            </h3>

            <div className="grid grid-cols-2 gap-4">
              <InputField
                icon={FaTag}
                name="name"
                placeholder="Plan Name (AiX Starter)"
                value={form.name}
                onChange={handleChange}
              />

              <InputField
                icon={FaRupeeSign}
                name="price"
                placeholder="Price (₹)"
                value={form.price}
                onChange={handleChange}
                type="number"
              />
            </div>
          </div>

          {/* DESCRIPTION */}
          <div>
            <h3 className="text-sm font-semibold text-gray-500 mb-3">
              Description
            </h3>

            <textarea
              name="description"
              placeholder="Short plan description..."
              value={form.description}
              onChange={handleChange}
              className="w-full p-4 rounded-xl border border-gray-200 focus:ring-2 focus:ring-[#265D85]/40 outline-none"
            />
          </div>

          {/* FEATURES */}
          <div>
            <h3 className="text-sm font-semibold text-gray-500 mb-2">
              Features (Auto Bullet Points)
            </h3>

            <p className="text-xs text-gray-400 mb-2">
              👉 Enter each feature on a new line
            </p>

            <textarea
              name="features"
              placeholder={`Example:
Live Training Workshop
Prompt Framework
Claude Access`}
              value={form.features}
              onChange={handleChange}
              className="w-full p-4 rounded-xl border border-gray-200 focus:ring-2 focus:ring-[#265D85]/40 outline-none h-32"
            />
          </div>

          {/* HIGHLIGHT */}
          <div>
            <h3 className="text-sm font-semibold text-gray-500 mb-3">
              Highlight Tag
            </h3>

            <InputField
              icon={FaStar}
              name="highlight"
              placeholder="e.g. Most Popular"
              value={form.highlight}
              onChange={handleChange}
            />
          </div>

          {/* PREVIEW */}
          <div className="bg-gray-50 p-5 rounded-2xl border">
            <h3 className="text-sm font-semibold text-gray-500 mb-3">
              Live Preview
            </h3>

            <div className="bg-white rounded-2xl shadow p-5 border">

              <h4 className="text-lg font-bold text-[#265D85]">
                {form.name || "Plan Name"}
              </h4>

              <p className="text-2xl font-bold mt-2">
                ₹{form.price || "0"}
              </p>

              <ul className="mt-3 space-y-1 text-sm text-gray-600">
                {form.features.split("\n").map((f, i) =>
                  f ? <li key={i}>✔ {f}</li> : null
                )}
              </ul>

              {form.highlight && (
                <div className="mt-3 text-xs bg-orange-100 text-orange-600 px-3 py-1 rounded-full inline-block">
                  🎁 {form.highlight}
                </div>
              )}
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
            Add Plan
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