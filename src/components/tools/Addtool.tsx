"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { FaTimes, FaUpload } from "react-icons/fa";
import { createTool } from "../../data/toolsService";

export default function AddToolModal({ onClose, onSuccess }: any) {
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    title: "",
    subtitle: "",
    ai_name: "",
    price: "",
    usecase: "",
    target: "",
    feature: "",
    links: "",
    category: "aitools",
    status: "active",
  });

  const handleSubmit = async () => {
    try {
      setLoading(true);

      const payload = {
        ...form,
        links: form.links
          ? form.links.split(",").map((l) => {
              const [name, url] = l.split("|");
              return { name: name?.trim(), url: url?.trim() };
            })
          : [],
      };

      await createTool(payload);

      onSuccess();
      onClose();
    } catch (err: any) {
      alert(err.message || "Error creating tool");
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
          <h2 className="text-2xl font-bold">Add Tool</h2>
          <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full">
            <FaTimes />
          </button>
        </div>

        {/* FORM */}
        <div className="grid gap-4">

          <input placeholder="Title" className="input-style"
            onChange={(e) => setForm({ ...form, title: e.target.value })} />

          <input placeholder="Subtitle" className="input-style"
            onChange={(e) => setForm({ ...form, subtitle: e.target.value })} />

          <input placeholder="AI Name" className="input-style"
            onChange={(e) => setForm({ ...form, ai_name: e.target.value })} />

          <input placeholder="Price" className="input-style"
            onChange={(e) => setForm({ ...form, price: e.target.value })} />

          <textarea placeholder="Use Case" className="input-style"
            onChange={(e) => setForm({ ...form, usecase: e.target.value })} />

          <textarea placeholder="Target Users" className="input-style"
            onChange={(e) => setForm({ ...form, target: e.target.value })} />

          <textarea placeholder="Features" className="input-style"
            onChange={(e) => setForm({ ...form, feature: e.target.value })} />

          <input
            placeholder="Links (Website|https://..., Docs|https://...)"
            className="input-style"
            onChange={(e) => setForm({ ...form, links: e.target.value })}
          />

          <div className="grid grid-cols-2 gap-3">
            <select
              className="input-style"
              onChange={(e) => setForm({ ...form, category: e.target.value })}
            >
              <option value="aitools">AI Tools</option>
              <option value="finatools">Finance</option>
              <option value="aiworkflow">Workflow</option>
            </select>

            <select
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
          className="mt-6 w-full bg-gradient-to-r from-orange-500 to-blue-600 text-white py-3 rounded-xl shadow-lg"
        >
          <FaUpload />
          {loading ? "Saving..." : "Create Tool"}
        </button>

      </motion.div>
    </div>
  );
}