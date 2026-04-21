"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { FaTimes, FaUpload, FaImage } from "react-icons/fa";
import { createBlog } from "../data/blogService";

export default function AddBlogModal({ onClose, onSuccess }: any) {
  const [file, setFile] = useState<any>(null);

  const [form, setForm] = useState({
    title: "",
    excerpt: "",
    category: "",
    tags: "",
    author: "Admin",
    date: "",
    readTime: "",
    comments: 0,
    content: "",
    status: "published",
  });

  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    try {
      setLoading(true);

      const payload = {
        ...form,
        category: form.category.split(",").map((c) => c.trim()),
        tags: form.tags.split(",").map((t) => t.trim()),
        featuredImage: file ? file.name : "/blog/default.jpg", // replace with upload later
      };

      await createBlog(payload);

      onSuccess();
      onClose();
    } catch (err: any) {
      alert(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex justify-center items-center">

      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 40 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        className="bg-white w-full max-w-3xl rounded-3xl shadow-2xl p-6 overflow-y-auto max-h-[90vh]"
      >

        {/* HEADER */}
        <div className="flex justify-between items-center mb-5">
          <div>
            <h2 className="text-2xl font-bold text-gray-800">
              Add Blog
            </h2>
            <p className="text-sm text-gray-500">
              Create a new blog post
            </p>
          </div>

          <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full">
            <FaTimes />
          </button>
        </div>

        {/* IMAGE */}
        <label className="border-2 border-dashed border-gray-300 rounded-xl p-6 flex flex-col items-center cursor-pointer hover:border-orange-400 transition">
          <FaImage className="text-3xl mb-2" />
          <span>{file ? file.name : "Upload Featured Image"}</span>
          <input
            type="file"
            className="hidden"
            onChange={(e) => setFile(e.target.files?.[0])}
          />
        </label>

        {/* FORM */}
        <div className="grid gap-4 mt-5">

          <input
            placeholder="Title"
            className="input-style"
            onChange={(e) => setForm({ ...form, title: e.target.value })}
          />

          <textarea
            placeholder="Excerpt"
            className="input-style h-20"
            onChange={(e) => setForm({ ...form, excerpt: e.target.value })}
          />

          <input
            placeholder="Category (AI, Business)"
            className="input-style"
            onChange={(e) => setForm({ ...form, category: e.target.value })}
          />

          <input
            placeholder="Tags (AI, Automation)"
            className="input-style"
            onChange={(e) => setForm({ ...form, tags: e.target.value })}
          />

          <div className="grid grid-cols-2 gap-3">
            <input
              type="date"
              className="input-style"
              onChange={(e) => setForm({ ...form, date: e.target.value })}
            />

            <input
              placeholder="Read Time (e.g. 8 min read)"
              className="input-style"
              onChange={(e) => setForm({ ...form, readTime: e.target.value })}
            />
          </div>

          {/* STATUS */}
          <select
            className="input-style"
            value={form.status}
            onChange={(e) => setForm({ ...form, status: e.target.value })}
          >
            <option value="published">Published</option>
            <option value="draft">Draft</option>
            <option value="archived">Archived</option>
          </select>

          {/* CONTENT */}
          <textarea
            placeholder="Full blog content..."
            className="input-style h-40"
            onChange={(e) => setForm({ ...form, content: e.target.value })}
          />

        </div>

        {/* BUTTON */}
        <button
          onClick={handleSubmit}
          disabled={loading}
          className="mt-6 w-full flex items-center justify-center gap-2 bg-gradient-to-r from-orange-500 to-blue-600 text-white py-3 rounded-xl shadow-lg"
        >
          <FaUpload />
          {loading ? "Saving..." : "Publish Blog"}
        </button>

      </motion.div>
    </div>
  );
}