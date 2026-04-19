import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  FaEye,
  FaEyeSlash,
  FaEnvelope,
  FaLock,
  FaUser,
  FaPhone,
} from "react-icons/fa";

export default function SignupPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const navigate = useNavigate();

  useEffect(() => {
    const isAuth = localStorage.getItem("isAuth") === "true";
    if (isAuth) navigate("/dashboard");
  }, []);

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const res = await fetch(
        "https://ean-unplaced-shanna.ngrok-free.dev/api/auth/signup",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            name,
            email,
            phone,
            password,
          }),
        }
      );

      const data = await res.json();

      if (res.ok) {
        // ✅ Save auth
        localStorage.setItem("isAuth", "true");
        localStorage.setItem("role", "user");

        // Optional: token
        if (data.token) {
          localStorage.setItem("token", data.token);
        }

        // Optional: save user
        localStorage.setItem("user", JSON.stringify(data.user || { name, email }));

        navigate("/user-dashboard");
      } else {
        alert(data.message || "Signup failed");
      }
    } catch (err) {
      console.error(err);
      alert("Server error or API not reachable");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-orange-50 via-white to-[#e6f0f6] px-4 relative overflow-hidden">
      
      {/* Background */}
      <motion.div className="absolute w-[500px] h-[500px] bg-orange-500/20 blur-3xl rounded-full top-[-100px] left-[-100px]" />
      <motion.div className="absolute w-[400px] h-[400px] bg-[#265D85]/20 blur-3xl rounded-full bottom-[-100px] right-[-100px]" />

      <motion.div
        initial={{ y: 60, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="relative z-10 w-full max-w-md bg-white/80 backdrop-blur-xl shadow-2xl rounded-2xl p-8"
      >
        <div className="text-center mb-6">
          <h1 className="text-3xl font-bold text-[#265D85]">
            Create Account
          </h1>
        </div>

        <form onSubmit={handleSignup} className="space-y-5">

          {/* Name */}
          <div className="relative">
            <FaUser className="absolute left-3 top-4 text-gray-400 text-sm" />
            <input
              type="text"
              placeholder="Full Name"
              className="w-full pl-10 py-3 shadow-sm rounded-lg border border-gray-200"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>

          {/* Email */}
          <div className="relative">
            <FaEnvelope className="absolute left-3 top-4 text-gray-400 text-sm" />
            <input
              type="email"
              placeholder="Email"
              className="w-full pl-10 py-3 shadow-sm rounded-lg border border-gray-200"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          {/* Phone */}
          <div className="relative">
            <FaPhone className="absolute left-3 top-4 text-gray-400 text-sm" />
            <input
              type="tel"
              placeholder="Phone Number"
              className="w-full pl-10 py-3 shadow-sm rounded-lg border border-gray-200"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              required
            />
          </div>

          {/* Password */}
          <div className="relative">
            <FaLock className="absolute left-3 top-4 text-gray-400 text-sm" />
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Password"
              className="w-full pl-10 pr-10 py-3 shadow-sm rounded-lg border border-gray-200"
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
            type="submit"
            className="w-full py-3 bg-gradient-to-r from-orange-400 to-[#265D85] text-white rounded-lg"
          >
            Sign Up
          </motion.button>
        </form>

        <p className="text-center mt-6 text-sm">
          Already have an account?{" "}
          <span
            className="text-[#265D85] cursor-pointer"
            onClick={() => navigate("/login")}
          >
            Login
          </span>
        </p>
      </motion.div>
    </div>
  );
}