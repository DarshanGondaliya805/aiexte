import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import {
  FaUser,
  FaEnvelope,
  FaPhone,
  FaEdit,
  FaSave,
  FaCamera,
  FaBuilding,
  FaGlobe,
} from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { api, getAuthToken, setAuthToken } from "../api/apiClient";

type User = {
  name?: string;
  email?: string;
  phone?: string;
  companyName?: string;
  companyUrl?: string;
  role?: string;
  photo?: string;
};

export default function ProfilePage() {
  const [user, setUser] = useState<User | null>(null);
  const [editMode, setEditMode] = useState(false);
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  // ✅ FETCH PROFILE (CLEAN)
  const fetchUser = async () => {
  try {
    setLoading(true);

    const token = getAuthToken();

    // ❌ No token → redirect
    if (!token) {
      navigate("/login");
      return;
    }

    // ✅ NO NEED to pass headers manually
    const userData = await api.get("/auth/me");

    setUser(userData);

    if (userData?.role) {
      localStorage.setItem("role", userData.role);
    }

  } catch (err: any) {
    console.error("Profile fetch error:", err.message);

    // ❌ Token invalid / expired
    setAuthToken(null); // cleaner than removeItem
    navigate("/login");
  } finally {
    setLoading(false);
  }
};

  useEffect(() => {
    fetchUser();
  }, []);

  // ✅ INPUT CHANGE
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!user) return;

    setUser({
      ...user,
      [e.target.name]: e.target.value,
    });
  };

  // ✅ SAVE (placeholder – keep your API if needed)
  const handleSave = async () => {
    try {
      setLoading(true);
      // 👉 add update API here if needed
      setEditMode(false);
    } catch (err) {
      alert("Failed to update profile");
    } finally {
      setLoading(false);
    }
  };

  // ✅ IMAGE UPLOAD (placeholder)
  const handleImage = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!user) return;

    const file = e.target.files?.[0];
    if (!file) return;

    // 👉 integrate upload API here if needed
  };

  // ⏳ LOADING
  if (loading && !user) {
    return <div className="text-center py-20">Loading...</div>;
  }

  if (!user) return null;

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-orange-50 via-white to-[#e6f0f6] px-4">
      <motion.div
        initial={{ y: 60, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="w-full max-w-3xl bg-white shadow-xl rounded-2xl p-8"
      >
        {/* HEADER */}
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-[#265D85]">
            My Profile
          </h2>

          {editMode ? (
            <button
              onClick={handleSave}
              className="flex items-center gap-2 px-4 py-2 bg-green-500 text-white rounded-lg"
            >
              <FaSave /> Save
            </button>
          ) : (
            <button
              onClick={() => setEditMode(true)}
              className="flex items-center gap-2 px-4 py-2 bg-orange-500 text-white rounded-lg"
            >
              <FaEdit /> Edit
            </button>
          )}
        </div>

        {/* ADMIN BADGE */}
        {user.role === "admin" && (
          <div className="mb-4 p-3 bg-orange-100 text-orange-700 rounded-lg text-sm text-center">
            👑 Admin Account – Full access enabled
          </div>
        )}

        {/* AVATAR */}
        <div className="flex justify-center mb-6">
          <div className="relative">
            <img
              src={
                user.photo ||
                "https://cdn-icons-png.flaticon.com/512/149/149071.png"
              }
              className="w-28 h-28 rounded-full border shadow"
            />

            {editMode && (
              <label className="absolute bottom-0 right-0 bg-[#265D85] text-white p-2 rounded-full cursor-pointer">
                <FaCamera size={12} />
                <input type="file" hidden onChange={handleImage} />
              </label>
            )}
          </div>
        </div>

        {/* FORM */}
        <div className="grid md:grid-cols-2 gap-5">
          <Input
            icon={<FaUser />}
            name="name"
            value={user.name || ""}
            onChange={handleChange}
            disabled={!editMode}
            placeholder="Full Name"
          />

          <Input
            icon={<FaEnvelope />}
            name="email"
            value={user.email || ""}
            onChange={handleChange}
            disabled={!editMode}
            placeholder="Email"
          />

          <Input
            icon={<FaPhone />}
            name="phone"
            value={user.phone || ""}
            onChange={handleChange}
            disabled={!editMode}
            placeholder="Phone"
          />

          <Input
            icon={<FaBuilding />}
            name="companyName"
            value={user.companyName || ""}
            onChange={handleChange}
            disabled={!editMode}
            placeholder="Company Name"
          />

          <Input
            icon={<FaGlobe />}
            name="companyUrl"
            value={user.companyUrl || ""}
            onChange={handleChange}
            disabled={!editMode}
            placeholder="Company URL"
          />

          {/* ROLE */}
          <div className="relative">
            <FaUser className="absolute left-3 top-4 text-gray-400" />
            <input
              value={user.role || ""}
              disabled
              className="w-full pl-10 py-3 bg-gray-100 rounded-lg"
            />
          </div>
        </div>
      </motion.div>
    </div>
  );
}

// ✅ INPUT COMPONENT
const Input = ({ icon, ...props }: any) => (
  <div className="relative">
    <div className="absolute left-3 top-4 text-gray-400">{icon}</div>
    <input
      {...props}
      className="w-full pl-10 py-3 shadow-sm rounded-lg border border-gray-200"
    />
  </div>
);