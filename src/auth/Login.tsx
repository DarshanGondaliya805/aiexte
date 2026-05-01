import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { FaEye, FaEyeSlash, FaEnvelope, FaLock } from "react-icons/fa";
import { login as loginUser } from "../data/authservice";
export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  // ✅ Auto redirect based on role
  useEffect(() => {
    const isAuth = localStorage.getItem("isAuth") === "true";
    const role = localStorage.getItem("role");

    if (isAuth) {
      if (role === "admin") {
        navigate("/dashboard");
      } else {
        navigate("/user-dashboard");
      }
    }
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const auth = await loginUser({ email, password });

      localStorage.setItem("isAuth", "true");
      const role = auth.role || (email === "admin@example.com" ? "admin" : "user");
      localStorage.setItem("role", role);
      localStorage.setItem("user", JSON.stringify(auth.user));

      navigate(role === "admin" ? "/dashboard" : "/user-dashboard");
    } catch (error) {
      const message = error instanceof Error ? error.message : "Invalid credentials";
      alert(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-linear-to-br from-orange-50 via-white to-[#e6f0f6] px-4 relative overflow-hidden">

      {/* Background Glow */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="absolute w-[500px] h-[500px] bg-orange-500/20 blur-3xl rounded-full top-[-100px] left-[-100px]"
      />

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="absolute w-[400px] h-[400px] bg-[#265D85]/20 blur-3xl rounded-full bottom-[-100px] right-[-100px]"
      />

      {/* Card */}
      <motion.div
        initial={{ y: 60, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="relative z-10 w-full max-w-md bg-white/80 backdrop-blur-xl shadow-2xl rounded-2xl p-8 border border-gray-100"
      >
        {/* Logo */}
        <div className="flex justify-center mb-6">
          <img src="/aiextensive.png" alt="logo" className="h-12" />
        </div>

        {/* Header */}
        <div className="text-center mb-6">
          <h1 className="text-3xl font-bold text-[#265D85]">
            Welcome Back
          </h1>
          <p className="text-gray-500 text-sm mt-2">
            Login as Admin 
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-5">

          {/* Email */}
          <div className="relative">
            <FaEnvelope className="absolute left-3 top-4 text-gray-400 text-sm" />
            <input
              type="email"
              placeholder="Enter your email"
              className="w-full pl-10 pr-3 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-orange-500/50 focus:border-orange-500 transition"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          {/* Password */}
          <div className="relative">
            <FaLock className="absolute left-3 top-4 text-gray-400 text-sm" />
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Enter your password"
              className="w-full pl-10 pr-10 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#265D85]/50 focus:border-[#265D85] transition"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />

            <div
              className="absolute right-3 top-4 cursor-pointer text-gray-400"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? <FaEyeSlash /> : <FaEye />}
            </div>
          </div>



          {/* Button */}
          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            type="submit"
            disabled={loading}
            className="w-full py-3 rounded-lg bg-linear-to-r from-orange-400 to-[#265D85] text-white font-semibold shadow-md hover:shadow-lg transition disabled:opacity-70"
          >
            {loading ? "Signing In..." : "Sign In"}
          </motion.button>
        </form>
        <div className="text-right text-sm mt-3">
          <span
            className="text-[#265D85] cursor-pointer hover:underline"
            onClick={() => navigate("/forgot-password")}
          >
            Forgot Password?
          </span>
        </div>
        {/* Footer */}
        {/* <p className="text-center text-sm text-gray-500 mt-6">
          Don’t have an account?{" "}
          <span className="text-[#265D85] font-medium cursor-pointer hover:underline" onClick={() => navigate("/signup")}>
            Sign up
          </span>
        </p> */}
      </motion.div>
    </div>
  );
}