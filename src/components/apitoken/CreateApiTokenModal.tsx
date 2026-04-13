"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { FaTimes, FaKey, FaEnvelope } from "react-icons/fa";

interface Props {
  onClose: () => void;
  onCreate?: (data: any) => void;
}

export default function CreateApiTokenModal({
  onClose,
  onCreate,
}: Props) {
  const [form, setForm] = useState({
    name: "",
    email: "",
  });

  const handleSubmit = () => {
    const newToken = {
      id: Date.now(),
      name: form.name,
      email: form.email,
      token: "sk_live_" + Math.random().toString(36).slice(2),
      created: new Date().toLocaleDateString(),
    };

    onCreate?.(newToken);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">

      <motion.div
        initial={{ scale: 0.85, opacity: 0, y: 40 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="w-full max-w-xl bg-white rounded-3xl shadow-2xl border border-gray-100 overflow-hidden"
      >

        {/* HEADER */}
        <div className="flex justify-between items-center px-6 py-5 border-b bg-gradient-to-r from-orange-50 to-blue-50">
          <div>
            <h2 className="text-xl font-bold text-[#265D85]">
              Create API Token
            </h2>
            <p className="text-sm text-gray-500">
              Generate a secure API key for integrations
            </p>
          </div>

          <FaTimes
            className="cursor-pointer text-gray-400 hover:text-red-500 transition"
            onClick={onClose}
          />
        </div>

        {/* BODY */}
        <div className="p-6 space-y-6">

          {/* TOKEN INFO */}
          <div>
            <h3 className="text-sm font-semibold text-gray-500 mb-3">
              Token Details
            </h3>

            <div className="space-y-4">

              <InputField
                icon={FaKey}
                placeholder="Token Name (e.g. Production Key)"
                value={form.name}
                onChange={(e: any) =>
                  setForm({ ...form, name: e.target.value })
                }
              />

              <InputField
                icon={FaEnvelope}
                placeholder="Email for Token"
                value={form.email}
                onChange={(e: any) =>
                  setForm({ ...form, email: e.target.value })
                }
              />

            </div>
          </div>

          {/* INFO BOX */}
          <div className="p-4 rounded-xl bg-yellow-50 border border-yellow-200 text-sm text-yellow-700">
            ⚠️ This token will be shown only once after creation. Make sure to store it securely.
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
            Generate Token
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