// src/components/UploadVideoModal.tsx

import { useState } from "react";
import { uploadVideo } from "../data/videoService";
import { motion } from "framer-motion";
import { FaTimes, FaUpload } from "react-icons/fa";

export default function UploadVideoModal({ onClose, onSuccess }: any) {
  const [file, setFile] = useState<any>(null);
  const [form, setForm] = useState({
    title: "",
    description: "",
    planId: "",
    planName: "",
  });

  const handleSubmit = async () => {
    if (!file) return alert("Video required");

    const fd = new FormData();
    fd.append("video", file);
    fd.append("title", form.title);
    fd.append("description", form.description);
    fd.append("planId", form.planId);
    fd.append("planName", form.planName);

    await uploadVideo(fd);
    onSuccess();
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex justify-center items-center">

      <motion.div className="bg-white w-[600px] rounded-3xl p-6">

        <div className="flex justify-between mb-4">
          <h2 className="font-bold text-xl">Upload Video</h2>
          <FaTimes onClick={onClose} />
        </div>

        <input
          type="file"
          accept="video/*"
          onChange={(e) => setFile(e.target.files?.[0])}
        />

        <input
          placeholder="Title"
          onChange={(e) => setForm({ ...form, title: e.target.value })}
          className="w-full border p-2 mt-3"
        />

        <textarea
          placeholder="Description"
          onChange={(e) => setForm({ ...form, description: e.target.value })}
          className="w-full border p-2 mt-3"
        />

        <input
          placeholder="Plan ID"
          onChange={(e) => setForm({ ...form, planId: e.target.value })}
          className="w-full border p-2 mt-3"
        />

        <input
          placeholder="Plan Name"
          onChange={(e) => setForm({ ...form, planName: e.target.value })}
          className="w-full border p-2 mt-3"
        />

        <button
          onClick={handleSubmit}
          className="mt-4 w-full bg-gradient-to-r from-orange-400 to-blue-600 text-white py-2 rounded"
        >
          <FaUpload /> Upload
        </button>
      </motion.div>
    </div>
  );
}