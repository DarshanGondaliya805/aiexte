// src/components/UploadVideoModal.tsx

"use client";

import { useEffect, useState } from "react";

import { uploadVideo } from "../data/videoService";

import { motion } from "framer-motion";

import {
  FaTimes,
  FaUpload,
  FaVideo,
} from "react-icons/fa";

import { api } from "../api/apiclient";

// ✅ PLAN TYPE
type Plan = {
  id: number;

  title: string;

  price: string;
};

// ✅ RESPONSE TYPE
type PlansResponse = {
  plans: Plan[];

  data?: Plan[];
};

export default function UploadVideoModal({
  onClose,
  onSuccess,
}: any) {
  const [file, setFile] =
    useState<File | null>(null);

  const [form, setForm] =
    useState({
      title: "",
      description: "",
      planId: "",
      planName: "",
      category: "online",
    });

  const [plans, setPlans] =
    useState<Plan[]>([]);

  const [loadingPlans, setLoadingPlans] =
    useState(false);

  // ✅ FETCH PLANS
  const fetchPlans = async () => {
    try {
      setLoadingPlans(true);

      const res =
        await api.get<PlansResponse>(
          "/plans/filter/by-category",
          {
            category:
              form.category,
            limit: 20,
          }
        );

      console.log(
        "Plans 👉",
        res
      );

      // ✅ SAFE HANDLING
      const plansData =
        Array.isArray(res)
          ? res
          : Array.isArray(
                res?.plans
              )
            ? res.plans
            : Array.isArray(
                  res?.data
                )
              ? res.data
              : [];

      setPlans(plansData);
    } catch (err: any) {
      console.error(
        "Error loading plans",
        err?.message || err
      );

      setPlans([]);
    } finally {
      setLoadingPlans(false);
    }
  };

  useEffect(() => {
    fetchPlans();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [form.category]);

  // ✅ SUBMIT
  const handleSubmit =
    async () => {
      try {
        if (!file)
          return alert(
            "Video required"
          );

        if (!form.planId)
          return alert(
            "Select plan"
          );

        const fd =
          new FormData();

        fd.append(
          "video",
          file
        );

        fd.append(
          "title",
          form.title
        );

        fd.append(
          "description",
          form.description
        );

        fd.append(
          "planId",
          form.planId
        );

        fd.append(
          "planName",
          form.planName
        );

        await uploadVideo(fd);

        onSuccess();

        onClose();
      } catch (err) {
        console.error(err);
      }
    };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex justify-center items-center px-4">
      <motion.div
        initial={{
          opacity: 0,
          scale: 0.9,
          y: 40,
        }}
        animate={{
          opacity: 1,
          scale: 1,
          y: 0,
        }}
        className="bg-white w-full max-w-2xl rounded-3xl shadow-2xl p-6"
      >
        {/* HEADER */}
        <div className="flex justify-between items-center mb-5">
          <div>
            <h2 className="text-2xl font-bold text-gray-800">
              Upload Video
            </h2>

            <p className="text-sm text-gray-500">
              Select plan &
              upload video
            </p>
          </div>

          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-full"
          >
            <FaTimes />
          </button>
        </div>

        {/* FILE */}
        <label className="border-2 border-dashed border-gray-300 rounded-xl p-6 flex flex-col items-center cursor-pointer hover:border-orange-400 transition">
          <FaVideo className="text-3xl mb-2" />

          <span>
            {file
              ? file.name
              : "Click to upload video"}
          </span>

          <input
            type="file"
            accept="video/*"
            className="hidden"
            onChange={(e) =>
              setFile(
                e.target
                  .files?.[0] ||
                  null
              )
            }
          />
        </label>

        {/* FORM */}
        <div className="grid gap-4 mt-5">
          {/* TITLE */}
          <input
            placeholder="Video Title"
            className="input-style"
            onChange={(e) =>
              setForm({
                ...form,
                title:
                  e.target.value,
              })
            }
          />

          {/* DESCRIPTION */}
          <textarea
            placeholder="Description"
            className="input-style h-24"
            onChange={(e) =>
              setForm({
                ...form,
                description:
                  e.target.value,
              })
            }
          />

          {/* CATEGORY */}
          <select
            value={
              form.category
            }
            onChange={(e) =>
              setForm({
                ...form,
                category:
                  e.target.value,
                planId: "",
                planName: "",
              })
            }
            className="input-style"
          >
            <option value="online">
              Online
            </option>

            <option value="offline">
              Offline
            </option>

            <option value="physical">
              Physical
            </option>
          </select>

          {/* PLAN */}
          <select
            value={
              form.planId
            }
            onChange={(e) => {
              const selected =
                plans.find(
                  (p) =>
                    p.id.toString() ===
                    e.target.value
                );

              setForm({
                ...form,
                planId:
                  selected?.id.toString() ||
                  "",

                planName:
                  selected?.title ||
                  "",
              });
            }}
            className="input-style"
          >
            <option value="">
              {loadingPlans
                ? "Loading plans..."
                : "Select Plan"}
            </option>

            {plans.map((p) => (
              <option
                key={p.id}
                value={p.id}
              >
                {p.title} (₹
                {p.price})
              </option>
            ))}
          </select>
        </div>

        {/* BUTTON */}
        <button
          onClick={handleSubmit}
          className="mt-6 w-full flex items-center justify-center gap-2 bg-gradient-to-r from-orange-500 to-blue-600 text-white py-3 rounded-xl shadow-lg"
        >
          <FaUpload />

          Upload Video
        </button>
      </motion.div>
    </div>
  );
}