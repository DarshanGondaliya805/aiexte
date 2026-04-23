"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  FaTimes,
  FaVideo,
  FaLink,
  FaCalendarAlt,
  FaTag,
} from "react-icons/fa";
import { getPlansByCategory } from "../data/planService";

export default function MeetingModal({
  onClose,
  onSubmit,
  initialData,
}: any) {
  const [form, setForm] = useState(
    initialData || {
      planId: "",
      title: "",
      description: "",
      meetingLink: "",
      scheduledAt: "",
      category: "online",
    }
  );

  const [loading, setLoading] = useState(false);
  const [plans, setPlans] = useState<any[]>([]);
  const [loadingPlans, setLoadingPlans] = useState(false);

  const handleChange = (e: any) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    if (!form.title || !form.meetingLink) {
      alert("Title & Meeting Link required");
      return;
    }

    try {
      setLoading(true);
      await onSubmit(form);
    } finally {
      setLoading(false);
    }
  };

  // ✅ CORRECT API CALL
  const fetchPlans = async () => {
    try {
      setLoadingPlans(true);

      const res = await getPlansByCategory({
        category: form.category,
        limit: 20,
      });

      console.log("Plans 👉", res);

      setPlans(res?.plans || []);
    } catch (err) {
      console.error("Failed to load plans", err);
      setPlans([]);
    } finally {
      setLoadingPlans(false);
    }
  };

  useEffect(() => {
    fetchPlans();
  }, [form.category]);

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">

      <motion.div
        initial={{ scale: 0.85, opacity: 0, y: 40 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        className="w-full max-w-3xl bg-white rounded-3xl shadow-2xl overflow-hidden"
      >

        {/* HEADER */}
        <div className="flex justify-between items-center px-6 py-5 border-b bg-gradient-to-r from-orange-50 to-blue-50">
          <div>
            <h2 className="text-xl font-bold text-[#265D85]">
              {initialData ? "Edit Meeting" : "Add Meeting"}
            </h2>
            <p className="text-sm text-gray-500">
              Schedule and manage meetings
            </p>
          </div>

          <FaTimes
            className="cursor-pointer text-gray-400 hover:text-red-500"
            onClick={onClose}
          />
        </div>

        {/* BODY */}
        <div className="p-6 space-y-6">

          {/* BASIC INFO */}
          <div>
            <h3 className="text-sm font-semibold text-gray-500 mb-3">
              Basic Info
            </h3>

            <div className="grid grid-cols-2 gap-4">

              <InputField
                icon={FaVideo}
                name="title"
                placeholder="Meeting Title"
                value={form.title}
                onChange={handleChange}
              />
              <select
                name="category"
                value={form.category}
                onChange={handleChange}
                className="p-3 shadow rounded-xl"
              >
                <option value="online">Online</option>
                <option value="offline">Offline</option>
                <option value="physical">Physical</option>
              </select>
              {/* ✅ PLAN DROPDOWN */}
              

            </div>
          </div>

          {/* CATEGORY + DATE */}
          <div className="grid grid-cols-2 gap-4">

              <FaTag className="absolute left-3 top-4 text-gray-400" />

              <select
                name="planId"
                value={form.planId}
                onChange={handleChange}
                className="w-full pl-10 pr-3 py-3 rounded-xl shadow outline-none focus:ring-2 focus:ring-[#265D85]/30"
              >
                <option value="">
                  {loadingPlans ? "Loading plans..." : "Select Plan"}
                </option>

                {plans.map((plan: any) => (
                  <option key={plan.id} value={plan.id}>
                    {plan.title} - ₹{plan.price}
                  </option>
                ))}
              </select>
            <InputField
              icon={FaCalendarAlt}
              name="scheduledAt"
              type="datetime-local"
              value={form.scheduledAt}
              onChange={handleChange}
            />
          </div>

          {/* LINK */}
          <InputField
            icon={FaLink}
            name="meetingLink"
            placeholder="Meeting Link (Zoom / Google Meet)"
            value={form.meetingLink}
            onChange={handleChange}
          />

          {/* DESCRIPTION */}
          <textarea
            name="description"
            placeholder="Meeting description..."
            value={form.description}
            onChange={handleChange}
            className="w-full p-4 rounded-xl shadow"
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
            {loading
              ? "Saving..."
              : initialData
                ? "Update Meeting"
                : "Add Meeting"}
          </motion.button>
        </div>

      </motion.div>
    </div>
  );
}

/* INPUT COMPONENT */
const InputField = ({ icon: Icon, ...props }: any) => {
  return (
    <div className="relative">
      {Icon && <Icon className="absolute left-3 top-4 text-gray-400" />}

      <input
        {...props}
        className={`w-full ${Icon ? "pl-10" : "pl-4"} pr-3 py-3 rounded-xl shadow outline-none focus:ring-2 focus:ring-[#265D85]/30`}
      />
    </div>
  );
};