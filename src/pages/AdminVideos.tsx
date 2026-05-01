// src/pages/AdminVideos.tsx

import { useEffect, useState } from "react";

import {
  FaTrash,
  FaPlus,
  FaSearch,
  FaVideo,
} from "react-icons/fa";

import {
  listVideos,
  deleteVideo,
} from "../data/videoService";

import UploadVideoModal from "../components/UploadVideoModal";

// ✅ VIDEO TYPE
type Video = {
  id: number;

  title: string;

  description?: string;

  fileName?: string;

  mimeType?: string;

  planId?: number;

  planName?: string;
};

// ✅ RESPONSE TYPE
type VideoResponse = {
  videos: Video[];

  data?: {
    videos?: Video[];
  };
};

export default function AdminVideos() {
  const [videos, setVideos] =
    useState<Video[]>([]);

  const [search, setSearch] =
    useState("");

  const [limit, setLimit] =
    useState(10);

  const [showModal, setShowModal] =
    useState(false);

  // ✅ LOAD VIDEOS
  const loadVideos = async () => {
    try {
      const res =
        await listVideos();

      console.log(
        "API RESPONSE 👉",
        res
      );

      // ✅ SAFE HANDLING
      const videoData =
        Array.isArray(res)
          ? res
          : Array.isArray(
                (
                  res as VideoResponse
                )?.videos
              )
            ? (
                res as VideoResponse
              ).videos
            : Array.isArray(
                  (
                    res as VideoResponse
                  )?.data
                    ?.videos
                )
              ? (
                  res as VideoResponse
                ).data!.videos!
              : [];

      setVideos(videoData);
    } catch (err) {
      console.error(err);

      setVideos([]);
    }
  };

  useEffect(() => {
    loadVideos();
  }, []);

  // ✅ DELETE
  const handleDelete =
    async (id: number) => {
      try {
        if (
          !confirm(
            "Delete this video?"
          )
        )
          return;

        await deleteVideo(id);

        loadVideos();
      } catch (err) {
        console.error(err);
      }
    };

  // ✅ FILTER
  const filtered =
    videos.filter((v) =>
      v.title
        ?.toLowerCase()
        .includes(
          search.toLowerCase()
        )
    );

  return (
    <>
      <div className="w-full h-full m-4 bg-white rounded-3xl shadow-[0_10px_40px_rgba(0,0,0,0.05)] border border-gray-200 flex flex-col overflow-hidden">
        {/* HEADER */}
        <div className="p-6 border-b border-gray-200 flex justify-between items-center flex-wrap gap-4 bg-white">
          {/* LEFT */}
          <div className="flex items-center gap-4 flex-wrap">
            {/* LIMIT */}
            <div className="flex items-center gap-2 text-sm text-gray-600">
              Show

              <select
                value={limit}
                onChange={(e) =>
                  setLimit(
                    Number(
                      e.target.value
                    )
                  )
                }
                className="border border-gray-300 rounded-lg px-2 py-1.5 focus:ring-2 focus:ring-[#265D85]/30"
              >
                {[10, 25, 50].map(
                  (n) => (
                    <option
                      key={n}
                    >
                      {n}
                    </option>
                  )
                )}
              </select>

              entries
            </div>

            {/* SEARCH */}
            <div className="relative">
              <FaSearch className="absolute left-3 top-3 text-gray-400 text-xs" />

              <input
                type="text"
                placeholder="Search videos..."
                value={search}
                onChange={(e) =>
                  setSearch(
                    e.target.value
                  )
                }
                className="pl-9 pr-3 py-2.5 border border-gray-300 rounded-xl text-sm focus:ring-2 focus:ring-[#265D85]/40 min-w-[250px]"
              />
            </div>
          </div>

          {/* BUTTON */}
          <button
            onClick={() =>
              setShowModal(true)
            }
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#FC8818] to-[#265D85] text-white font-medium shadow hover:shadow-lg transition"
          >
            <FaPlus />

            Upload Video
          </button>
        </div>

        {/* TABLE */}
        <div className="flex-1 overflow-auto">
          <div className="min-w-[1400px]">
            {/* HEADER */}
            <div className="grid grid-cols-[80px_280px_200px_320px_180px_150px] bg-gray-50 text-gray-500 text-xs uppercase border-b border-gray-200 font-semibold sticky top-0 z-10">
              <div className="px-5 py-4">
                ID
              </div>

              <div className="px-5 py-4">
                Video
              </div>

              <div className="px-5 py-4">
                Plan
              </div>

              <div className="px-5 py-4">
                Description
              </div>

              <div className="px-5 py-4">
                Type
              </div>

              <div className="px-5 py-4 text-right">
                Actions
              </div>
            </div>

            {/* BODY */}
            {filtered
              .slice(0, limit)
              .map((v) => (
                <div
                  key={v.id}
                  className="grid grid-cols-[80px_280px_200px_320px_180px_150px] items-center border-b border-gray-100 hover:bg-gray-50 transition"
                >
                  {/* ID */}
                  <div className="px-5 py-4 text-gray-700 font-medium">
                    {v.id}
                  </div>

                  {/* VIDEO */}
                  <div className="px-5 py-4 flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center text-[#265D85]">
                      <FaVideo />
                    </div>

                    <div>
                      <div className="font-semibold text-gray-800">
                        {v.title}
                      </div>

                      <div className="text-xs text-gray-500 mt-1">
                        {v.fileName ||
                          "video file"}
                      </div>
                    </div>
                  </div>

                  {/* PLAN */}
                  <div className="px-5 py-4 font-semibold text-[#265D85]">
                    {v.planName ||
                      `Plan #${v.planId}`}
                  </div>

                  {/* DESCRIPTION */}
                  <div className="px-5 py-4 text-gray-600 truncate">
                    {v.description}
                  </div>

                  {/* TYPE */}
                  <div className="px-5 py-4">
                    <span className="inline-flex px-3 py-1 rounded-full text-xs font-semibold bg-purple-100 text-purple-700">
                      {v.mimeType ||
                        "video/mp4"}
                    </span>
                  </div>

                  {/* ACTION */}
                  <div className="px-5 py-4 flex justify-end">
                    <button
                      onClick={() =>
                        handleDelete(
                          v.id
                        )
                      }
                      className="p-2.5 rounded-lg hover:bg-red-50 text-red-500 transition"
                    >
                      <FaTrash />
                    </button>
                  </div>
                </div>
              ))}

            {/* EMPTY */}
            {filtered.length ===
              0 && (
              <div className="py-16 text-center text-gray-500">
                No videos found.
              </div>
            )}
          </div>
        </div>
      </div>

      {/* MODAL */}
      {showModal && (
        <UploadVideoModal
          onClose={() =>
            setShowModal(false)
          }
          onSuccess={loadVideos}
        />
      )}
    </>
  );
}