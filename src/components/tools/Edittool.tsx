"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { FaTimes, FaUpload } from "react-icons/fa";
import { updateTool } from "../../data/toolsService";

export default function EditToolModal({ data, onClose, onSuccess }: any) {
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    title: data?.title || "",
    subtitle: data?.subtitle || "",
    ai_name: data?.ai_name || "",
    price: data?.price || "",
    usecase: data?.usecase || "",
    target: data?.target || "",
    feature: data?.feature || "",
    links: Array.isArray(data?.links)
      ? data.links.map((l: any) => `${l.name}|${l.url}`).join(", ")
      : "",
    category: data?.category || "aitools",
    status: data?.status || "active",
  });

  const handleSubmit = async () => {
    try {
      setLoading(true);

      const payload = {
        ...form,
        links: form.links
          ? form.links.split(",").map((l: string) => {
              const [name, url] = l.split("|");
              return { name: name?.trim(), url: url?.trim() };
            })
          : [],
      };

      await updateTool(data.id, payload);

      onSuccess();
      onClose();
    } catch (err: any) {
      alert(err.message || "Failed to update tool");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex justify-center items-center">

      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 40 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        className="bg-white w-full max-w-3xl rounded-3xl shadow-2xl p-6 max-h-[90vh] overflow-y-auto"
      >

        {/* HEADER */}
        <div className="flex justify-between items-center mb-5">
          <div>
            <h2 className="text-2xl font-bold text-gray-800">
              Edit Tool
            </h2>
            <p className="text-sm text-gray-500">
              Update tool details
            </p>
          </div>

          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-full"
          >
            <FaTimes />
          </button>
        </div>

        {/* FORM */}
        <div className="grid gap-4">

          <input
            value={form.title}
            placeholder="Title"
            className="input-style"
            onChange={(e) => setForm({ ...form, title: e.target.value })}
          />

          <input
            value={form.subtitle}
            placeholder="Subtitle"
            className="input-style"
            onChange={(e) => setForm({ ...form, subtitle: e.target.value })}
          />

          <input
            value={form.ai_name}
            placeholder="AI Name"
            className="input-style"
            onChange={(e) => setForm({ ...form, ai_name: e.target.value })}
          />

          <input
            value={form.price}
            placeholder="Price"
            className="input-style"
            onChange={(e) => setForm({ ...form, price: e.target.value })}
          />

          <textarea
            value={form.usecase}
            placeholder="Use Case"
            className="input-style"
            onChange={(e) => setForm({ ...form, usecase: e.target.value })}
          />

          <textarea
            value={form.target}
            placeholder="Target Users"
            className="input-style"
            onChange={(e) => setForm({ ...form, target: e.target.value })}
          />

          <textarea
            value={form.feature}
            placeholder="Features"
            className="input-style"
            onChange={(e) => setForm({ ...form, feature: e.target.value })}
          />

          <input
            value={form.links}
            placeholder="Links (Website|https://..., Docs|https://...)"
            className="input-style"
            onChange={(e) => setForm({ ...form, links: e.target.value })}
          />

          <div className="grid grid-cols-2 gap-3">
            <select
              value={form.category}
              className="input-style"
              onChange={(e) => setForm({ ...form, category: e.target.value })}
            >
              <option value="aitools">AI Tools</option>
              <option value="finatools">Finance</option>
              <option value="aiworkflow">Workflow</option>
            </select>

            <select
              value={form.status}
              className="input-style"
              onChange={(e) => setForm({ ...form, status: e.target.value })}
            >
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
            </select>
          </div>

        </div>

        {/* BUTTON */}
        <button
          onClick={handleSubmit}
          disabled={loading}
          className="mt-6 w-full flex items-center justify-center gap-2 bg-gradient-to-r from-orange-500 to-blue-600 text-white py-3 rounded-xl shadow-lg disabled:opacity-60"
        >
          <FaUpload />
          {loading ? "Updating..." : "Update Tool"}
        </button>

      </motion.div>
    </div>
  );
}