// src/pages/ForgotPassword.tsx

import { motion } from "framer-motion";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaEnvelope } from "react-icons/fa";
import { toast } from "react-toastify";
import { api } from "../api/Apiclient";
export default function ForgotPassword() {
  const [email, setEmail] = useState("");

  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleReset = async (
    e: React.FormEvent
  ) => {
    e.preventDefault();

    try {
      setLoading(true);

      // ✅ API CALL
      const res = await api.post(
        "/auth/forgot-password",
        {
          email,
        }
      );

      console.log(
        "FORGOT PASSWORD RESPONSE 👉",
        res
      );

      toast.success(
        (res as any)?.message ||
          "Reset link sent successfully 📩"
      );

      // ✅ OPTIONAL
      setEmail("");

      // ✅ REDIRECT
      navigate("/login");
    } catch (err: any) {
      console.error(
        "Forgot Password Error",
        err
      );

      toast.error(
        err?.response?.data?.message ||
          err?.message ||
          "Failed to send reset link"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-orange-50 via-white to-[#e6f0f6] px-4">
      <motion.div
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="w-full max-w-md bg-white/80 backdrop-blur-xl shadow-xl rounded-2xl p-8"
      >
        {/* HEADER */}
        <h2 className="text-3xl font-bold text-center text-[#265D85] mb-3">
          Forgot Password
        </h2>

        <p className="text-sm text-gray-500 text-center mb-8">
          Enter your email to receive a reset
          password link
        </p>

        {/* FORM */}
        <form
          onSubmit={handleReset}
          className="space-y-5"
        >
          {/* EMAIL */}
          <div className="relative">
            <FaEnvelope className="absolute left-3 top-4 text-gray-400" />

            <input
              type="email"
              placeholder="Enter email"
              className="w-full pl-10 py-3 shadow-sm border border-gray-200 rounded-xl outline-none focus:border-orange-400"
              value={email}
              onChange={(e) =>
                setEmail(e.target.value)
              }
              required
            />
          </div>

          {/* BUTTON */}
          <motion.button
            whileHover={{ scale: 1.03 }}
            type="submit"
            disabled={loading}
            className="w-full py-3 bg-gradient-to-r from-orange-400 to-[#265D85] text-white rounded-xl font-semibold disabled:opacity-70"
          >
            {loading
              ? "Sending..."
              : "Send Reset Link →"}
          </motion.button>
        </form>

        {/* BACK */}
        <p
          onClick={() => navigate("/login")}
          className="text-center text-sm mt-6 cursor-pointer text-[#265D85] hover:underline"
        >
          Back to Login
        </p>
      </motion.div>
    </div>
  );
}