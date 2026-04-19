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
import { getProfile, updateProfile, uploadAvatar } from "../data/userService";
import type { User } from "../data/user";
import { useNavigate } from "react-router-dom";

export default function ProfilePage() {
  const [user, setUser] = useState<User | null>(null);
  const [editMode, setEditMode] = useState(false);
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  // ✅ COMMON RESPONSE HANDLER (VERY IMPORTANT)
  const extractUser = (res: any) => {
    return res?.data || res?.user || res;
  };

  // ✅ Fetch Profile
  const fetchUser = async () => {
    try {
      setLoading(true);

      const res = await getProfile();
      const userData = extractUser(res);

      setUser(userData);

      // Save role globally
      if (userData?.role) {
        localStorage.setItem("role", userData.role);
      }
    } catch (err) {
      console.error("Profile fetch error:", err);

      alert("Session expired. Please login again.");
      localStorage.clear();
      navigate("/login");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUser();
  }, []);

  // ✅ Handle input change
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!user) return;

    setUser({
      ...user,
      [e.target.name]: e.target.value,
    });
  };

  // ✅ Save profile
  const handleSave = async () => {
    if (!user) return;

    try {
      setLoading(true);

      const res = await updateProfile(user);
      const updatedUser = extractUser(res);

      setUser(updatedUser);
      setEditMode(false);
    } catch (err) {
      console.error("Update error:", err);
      alert("Failed to update profile");
    } finally {
      setLoading(false);
    }
  };

  // ✅ Upload avatar
  const handleImage = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!user) return;

    const file = e.target.files?.[0];
    if (!file) return;

    try {
      setLoading(true);

      const url = await uploadAvatar(file);

      setUser({
        ...user,
        photo: url,
      });
    } catch (err) {
      console.error("Upload error:", err);
      alert("Image upload failed");
    } finally {
      setLoading(false);
    }
  };

  // ⏳ Loading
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
        {/* Header */}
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

        {/* Admin Badge */}
        {user.role === "admin" && (
          <div className="mb-4 p-3 bg-orange-100 text-orange-700 rounded-lg text-sm text-center">
            👑 Admin Account – Full access enabled
          </div>
        )}

        {/* Avatar */}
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

        {/* Form */}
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

          {/* Role */}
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

// ✅ Reusable Input
const Input = ({ icon, ...props }: any) => (
  <div className="relative">
    <div className="absolute left-3 top-4 text-gray-400">{icon}</div>
    <input
      {...props}
      className="w-full pl-10 py-3 shadow-sm rounded-lg border border-gray-200"
    />
  </div>
);