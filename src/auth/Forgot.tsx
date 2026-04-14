import { motion } from "framer-motion";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaEnvelope } from "react-icons/fa";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const navigate = useNavigate();

  const handleReset = (e: React.FormEvent) => {
    e.preventDefault();

    // 👉 Demo logic
    alert("Password reset link sent to " + email);

    navigate("/login");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-orange-50 via-white to-[#e6f0f6] px-4">

      <motion.div
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="w-full max-w-md bg-white/80 backdrop-blur-xl shadow-xl rounded-2xl p-8"
      >
        <h2 className="text-2xl font-bold text-center text-[#265D85] mb-4">
          Forgot Password
        </h2>

        <p className="text-sm text-gray-500 text-center mb-6">
          Enter your email to receive reset link
        </p>

        <form onSubmit={handleReset} className="space-y-5">
          <div className="relative">
            <FaEnvelope className="absolute left-3 top-4 text-gray-400" />
            <input
              type="email"
              placeholder="Enter email"
              className="w-full pl-10 py-3 shadow-sm rounded-lg"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <motion.button
            whileHover={{ scale: 1.03 }}
            type="submit"
            className="w-full py-3 bg-gradient-to-r from-orange-400 to-[#265D85] text-white rounded-lg"
          >
            Send Reset Link
          </motion.button>
        </form>

        <p
          onClick={() => navigate("/login")}
          className="text-center text-sm mt-6 cursor-pointer text-[#265D85]"
        >
          Back to Login
        </p>
      </motion.div>
    </div>
  );
}