// src/pages/ProfilePage.tsx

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

import {
  api,
  getAuthToken,
  setAuthToken,
} from "../api/apiclient";

// ✅ USER TYPE
type User = {
  name?: string;
  email?: string;
  phone?: string;
  companyName?: string;
  companyUrl?: string;
  role?: string;
  photo?: string;
};

// ✅ API RESPONSE TYPE
type MeResponse = {
  user: User;
};

export default function ProfilePage() {
  const [user, setUser] =
    useState<User | null>(null);

  const [editMode, setEditMode] =
    useState(false);

  const [loading, setLoading] =
    useState(false);

  const navigate = useNavigate();

  // ✅ FETCH USER
  const fetchUser = async () => {
    try {
      setLoading(true);

      const token = getAuthToken();

      // ❌ NO TOKEN
      if (!token) {
        navigate("/login");
        return;
      }

      // ✅ API CALL
      const userData =
        await api.get<MeResponse>(
          "/auth/me"
        );

      console.log(
        "PROFILE DATA 👉",
        userData
      );

      // ✅ SAFE USER
      const profile =
        userData?.user || {};

      setUser(profile);

      // ✅ SAVE ROLE
      if (profile?.role) {
        localStorage.setItem(
          "role",
          profile.role
        );
      }
    } catch (err: any) {
      console.error(
        "Profile fetch error:",
        err?.message
      );

      // ❌ TOKEN INVALID
      setAuthToken(null);

      navigate("/login");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUser();
  }, []);

  // ✅ INPUT CHANGE
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    if (!user) return;

    setUser({
      ...user,
      [e.target.name]: e.target.value,
    });
  };

  // ✅ SAVE
  const handleSave = async () => {
    try {
      setLoading(true);

      // 👉 ADD UPDATE API HERE

      setEditMode(false);
    } catch (err) {
      alert(
        "Failed to update profile"
      );
    } finally {
      setLoading(false);
    }
  };

  // ✅ IMAGE
  const handleImage = async (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    if (!user) return;

    const file =
      e.target.files?.[0];

    if (!file) return;

    console.log(
      "Selected File 👉",
      file
    );

    // 👉 ADD UPLOAD API HERE
  };

  // ✅ LOADING
  if (loading && !user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        Loading profile...
      </div>
    );
  }

  // ❌ NO USER
  if (!user) return null;

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-orange-50 via-white to-[#e6f0f6] px-4 py-10">
      <motion.div
        initial={{
          y: 60,
          opacity: 0,
        }}
        animate={{
          y: 0,
          opacity: 1,
        }}
        className="w-full max-w-4xl bg-white shadow-xl rounded-3xl p-8"
      >
        {/* HEADER */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h2 className="text-3xl font-bold text-[#265D85]">
              My Profile
            </h2>

            <p className="text-gray-500 mt-1">
              Manage your account details
            </p>
          </div>

          {editMode ? (
            <button
              onClick={handleSave}
              disabled={loading}
              className="flex items-center gap-2 px-5 py-3 bg-green-500 hover:bg-green-600 text-white rounded-xl shadow"
            >
              <FaSave />

              {loading
                ? "Saving..."
                : "Save"}
            </button>
          ) : (
            <button
              onClick={() =>
                setEditMode(true)
              }
              className="flex items-center gap-2 px-5 py-3 bg-orange-500 hover:bg-orange-600 text-white rounded-xl shadow"
            >
              <FaEdit />

              Edit
            </button>
          )}
        </div>

        {/* ROLE BADGE */}
        {user.role === "admin" && (
          <div className="mb-6 p-4 bg-orange-100 text-orange-700 rounded-xl text-sm text-center font-medium">
            👑 Admin Account –
            Full access enabled
          </div>
        )}

        {/* PROFILE IMAGE */}
        <div className="flex justify-center mb-8">
          <div className="relative">
            <img
              src={
                user.photo ||
                "https://cdn-icons-png.flaticon.com/512/149/149071.png"
              }
              alt="profile"
              className="w-32 h-32 rounded-full border-4 border-white shadow-xl object-cover"
            />

            {editMode && (
              <label className="absolute bottom-1 right-1 bg-[#265D85] hover:bg-[#1f4a69] text-white p-3 rounded-full cursor-pointer shadow-lg">
                <FaCamera size={14} />

                <input
                  type="file"
                  hidden
                  onChange={
                    handleImage
                  }
                />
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
            value={
              user.companyName || ""
            }
            onChange={handleChange}
            disabled={!editMode}
            placeholder="Company Name"
          />

          <Input
            icon={<FaGlobe />}
            name="companyUrl"
            value={
              user.companyUrl || ""
            }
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
              className="w-full pl-10 py-3 bg-gray-100 rounded-xl border border-gray-200"
            />
          </div>
        </div>
      </motion.div>
    </div>
  );
}

// ✅ INPUT COMPONENT
const Input = ({
  icon,
  ...props
}: any) => (
  <div className="relative">
    <div className="absolute left-3 top-4 text-gray-400">
      {icon}
    </div>

    <input
      {...props}
      className="w-full pl-10 py-3 shadow-sm rounded-xl border border-gray-200 outline-none focus:border-[#265D85] disabled:bg-gray-50"
    />
  </div>
);