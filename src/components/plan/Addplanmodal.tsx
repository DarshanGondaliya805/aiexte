"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  FaTimes,
  FaTag,
  FaRupeeSign,
  FaStar,
} from "react-icons/fa";
import { createPlan } from "../../data/planService";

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
    subtitle: "",
    price: "",
    description: "",
    features: "",
    highlight: "",
    category: "online",
    duration: "30",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // ✅ VALIDATION
  const validate = () => {
    if (!form.name) return "Plan name required";
    if (!form.price) return "Price required";
    if (!form.description) return "Description required";
    return null;
  };

  const handleSubmit = async () => {
    const error = validate();
    if (error) {
      alert(error);
      return;
    }

    try {
      setLoading(true);

      const payload = {
        title: form.name,
        subtitle: form.subtitle,
        description: form.description,
        offerText: form.highlight || "",
        category: form.category,
        price: Number(form.price),
        duration: Number(form.duration),
        status: "active",
      };

      const res = await createPlan(payload);

      onAdd?.(res); // update list
      onClose();

    } catch (err: any) {
      alert(err.message || "Failed to create plan");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">

      <motion.div
        initial={{ scale: 0.85, opacity: 0, y: 40 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="w-full max-w-3xl bg-white rounded-3xl shadow-2xl border overflow-hidden"
      >

        {/* HEADER */}
        <div className="flex justify-between items-center px-6 py-5 border-b bg-gradient-to-r from-orange-50 to-blue-50">
          <div>
            <h2 className="text-xl font-bold text-[#265D85]">
              Add Subscription Plan
            </h2>
            <p className="text-sm text-gray-500">
              Create pricing plan with API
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

            <div className="grid grid-cols-3 gap-4">
              <InputField
                icon={FaTag}
                name="name"
                placeholder="Plan Name"
                value={form.name}
                onChange={handleChange}
              />
              <InputField
                icon={FaTag}
                name="subtitle"
                placeholder="Plan Subtitle"
                value={form.subtitle}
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

          {/* CATEGORY + DURATION */}
          <div className="grid grid-cols-2 gap-4">
            <select
              name="category"
              value={form.category}
              onChange={handleChange}
              className="p-3 border rounded-xl"
            >
              <option value="online">Online</option>
              <option value="offline">Offline</option>
            </select>

            <InputField
              name="duration"
              placeholder="Duration (days)"
              value={form.duration}
              onChange={handleChange}
              type="number"
            />
          </div>

          {/* DESCRIPTION */}
          <div className="border rounded-xl overflow-hidden">
            <textarea
              name="description"
              value={form.description}
              onChange={handleChange}
              placeholder="Enter features (one per line)"
              className="w-full p-4 border rounded-xl h-32"
            ></textarea>

            <p className="text-xs text-gray-500">
              👉 Each line will become a bullet point
            </p>
          </div>

          {/* FEATURES */}
          <textarea
            name="features"
            placeholder="Features (optional)"
            value={form.features}
            onChange={handleChange}
            className="w-full p-4 rounded-xl border h-24"
          />

          {/* HIGHLIGHT */}
          <InputField
            icon={FaStar}
            name="highlight"
            placeholder="Offer text (First month free)"
            value={form.highlight}
            onChange={handleChange}
          />

          {/* PREVIEW */}
          <div className="bg-gray-50 p-5 rounded-xl">
            <h4 className="font-bold text-[#265D85]">
              {form.name || "Plan Name"}
            </h4>
            <p className="text-xl font-bold">₹{form.price || 0}</p>
            <p className="text-sm">{form.description}</p>
          </div>

        </div>

        {/* FOOTER */}
        <div className="flex justify-end gap-3 px-6 py-4 border-t bg-gray-50">
          <button
            onClick={onClose}
            className="px-5 py-2 rounded-lg bg-gray-100"
          >
            Cancel
          </button>

          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={handleSubmit}
            disabled={loading}
            className="px-6 py-2 rounded-lg bg-gradient-to-r from-orange-400 to-[#265D85] text-white shadow disabled:opacity-50"
          >
            {loading ? "Creating..." : "Add Plan"}
          </motion.button>
        </div>
      </motion.div>
    </div>
  );
}


// 🔥 INPUT COMPONENT
const InputField = ({ icon: Icon, ...props }: any) => {
  return (
    <div className="relative">
      {Icon && (
        <Icon className="absolute left-3 top-4 text-gray-400" />
      )}

      <input
        {...props}
        className={`w-full ${Icon ? "pl-10" : "pl-4"} pr-3 py-3 rounded-xl border`}
      />
    </div>
  );
};