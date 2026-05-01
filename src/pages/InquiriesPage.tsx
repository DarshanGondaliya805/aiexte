// src/pages/InquiriesPage.tsx

"use client";

import { useEffect, useState } from "react";

import {
  FaTrash,
  FaCheckCircle,
} from "react-icons/fa";

import {
  deleteInquiry,
  getInquiries,
  updateInquiryStatus,
} from "../data/inquiryService";

// ✅ TYPES
type Inquiry = {
  id: number;

  name: string;

  email: string;

  phone: string;

  description: string;

  status:
    | "pending"
    | "responded"
    | "closed";
};

// ✅ API RESPONSE
type InquiryResponse = {
  inquiries: Inquiry[];
};

export default function InquiriesPage() {
  const [data, setData] = useState<
    Inquiry[]
  >([]);

  const [loading, setLoading] =
    useState(false);

  // ✅ LOAD
  const load = async () => {
    try {
      setLoading(true);

      const res =
        await getInquiries({
          page: 1,
          limit: 10,
        });

      console.log(
        "INQUIRIES 👉",
        res
      );

      // ✅ SAFE DATA
      const inquiries =
        Array.isArray(
          (res as InquiryResponse)
            ?.inquiries
        )
          ? (
              res as InquiryResponse
            ).inquiries
          : [];

      setData(inquiries);
    } catch (err) {
      console.error(err);

      setData([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  // ✅ STATUS UPDATE
  const handleStatus = async (
    item: Inquiry
  ) => {
    try {
      const nextStatus =
        item.status === "pending"
          ? "responded"
          : "closed";

      await updateInquiryStatus(
        item.id,
        nextStatus
      );

      load();
    } catch (err) {
      console.error(err);
    }
  };

  // ❌ DELETE
  const handleDelete = async (
    id: number
  ) => {
    try {
      if (
        !confirm(
          "Delete this inquiry?"
        )
      )
        return;

      await deleteInquiry(id);

      load();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="w-full h-full m-6 bg-white rounded-2xl shadow border border-gray-100 flex flex-col overflow-hidden">
      {/* HEADER */}
      <div className="px-6 pt-6">
        <h1 className="text-3xl font-bold text-gray-800">
          Inquiries Management
        </h1>

        <p className="text-gray-500 mt-1">
          Manage all user inquiries
        </p>
      </div>

      {/* TOP BAR */}
      <div className="p-5 border-b border-gray-200 flex justify-between items-center gap-4 flex-wrap">
        <div className="flex items-center gap-3">
          <span className="text-sm text-gray-600">
            Show
          </span>

          <select className="border border-gray-300 rounded-lg px-2 py-1.5 text-sm">
            {[10, 25, 50].map((n) => (
              <option
                key={n}
              >
                {n}
              </option>
            ))}
          </select>

          <span className="text-sm text-gray-600">
            entries
          </span>
        </div>

        {/* SEARCH */}
        <div className="relative">
          <input
            placeholder="Search inquiries..."
            className="pl-4 pr-3 py-2.5 border border-gray-300 rounded-xl text-sm w-[260px] focus:ring-2 focus:ring-[#265D85]/40 outline-none"
          />
        </div>
      </div>

      {/* TABLE */}
      <div className="flex-1 overflow-auto">
        <div className="min-w-[1200px]">
          {/* HEADER */}
          <div className="grid grid-cols-[200px_240px_150px_300px_140px_140px] bg-gray-50 text-gray-500 text-xs uppercase border-b font-semibold">
            <div className="px-4 py-3">
              Name
            </div>

            <div className="px-4 py-3">
              Email
            </div>

            <div className="px-4 py-3">
              Phone
            </div>

            <div className="px-4 py-3">
              Description
            </div>

            <div className="px-4 py-3">
              Status
            </div>

            <div className="px-4 py-3 text-right">
              Actions
            </div>
          </div>

          {/* LOADING */}
          {loading && (
            <div className="py-16 text-center text-gray-500">
              Loading inquiries...
            </div>
          )}

          {/* BODY */}
          {!loading &&
            data.map((item) => (
              <div
                key={item.id}
                className="grid grid-cols-[200px_240px_150px_300px_140px_140px] items-center border-b hover:bg-gray-50 transition"
              >
                {/* NAME */}
                <div className="px-4 py-4 font-semibold text-gray-800">
                  {item.name}
                </div>

                {/* EMAIL */}
                <div className="px-4 py-4 text-gray-600 truncate">
                  {item.email}
                </div>

                {/* PHONE */}
                <div className="px-4 py-4 text-gray-600">
                  {item.phone}
                </div>

                {/* DESCRIPTION */}
                <div className="px-4 py-4 text-gray-500 truncate">
                  {
                    item.description
                  }
                </div>

                {/* STATUS */}
                <div className="px-4 py-4">
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      item.status ===
                      "closed"
                        ? "bg-red-100 text-red-600"
                        : item.status ===
                          "responded"
                        ? "bg-blue-100 text-blue-600"
                        : "bg-yellow-100 text-yellow-600"
                    }`}
                  >
                    {item.status}
                  </span>
                </div>

                {/* ACTIONS */}
                <div className="px-4 py-4 flex justify-end gap-2">
                  <button
                    onClick={() =>
                      handleStatus(
                        item
                      )
                    }
                    className="p-2.5 rounded-lg bg-green-100 text-green-600 hover:bg-green-200"
                  >
                    <FaCheckCircle />
                  </button>

                  <button
                    onClick={() =>
                      handleDelete(
                        item.id
                      )
                    }
                    className="p-2.5 rounded-lg bg-red-100 text-red-500 hover:bg-red-200"
                  >
                    <FaTrash />
                  </button>
                </div>
              </div>
            ))}

          {/* EMPTY */}
          {!loading &&
            data.length === 0 && (
              <div className="py-14 text-center text-gray-500">
                No inquiries found
              </div>
            )}
        </div>
      </div>
    </div>
  );
}