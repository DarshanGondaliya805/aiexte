"use client";

import { useEffect, useState } from "react";
import { FaSearch, FaCrown } from "react-icons/fa";

interface UserSubscription {
  id: number;
  planName: string;
  price: number;
  features: string[];
  status: "Active" | "Expired";
  startDate: string;
  endDate: string;
}

// ✅ Dummy data (for now)
const dummySubscriptions: UserSubscription[] = [
  {
    id: 1,
    planName: "AiX Starter",
    price: 886,
    features: [
      "Live Training Workshop",
      "Perfect Prompt Framework",
      "Claude Access",
    ],
    status: "Active",
    startDate: "01-04-2026",
    endDate: "01-05-2026",
  },
  {
    id: 2,
    planName: "AiX Ready",
    price: 1986,
    features: [
      "Hands-on Practical Workshop",
      "Prompt Strategy",
      "Claude Advanced",
    ],
    status: "Expired",
    startDate: "01-02-2026",
    endDate: "01-03-2026",
  },
];

export default function UserSubscriptionsTable() {
  const [data, setData] = useState<UserSubscription[]>([]);
  const [search, setSearch] = useState("");

  // 🔥 API READY
  useEffect(() => {
    // 👉 FUTURE API CALL
    // fetch("/api/user-subscriptions")
    //   .then(res => res.json())
    //   .then(data => setData(data));

    // ✅ TEMP dummy
    setData(dummySubscriptions);
  }, []);

  const filtered = data.filter((item) =>
    item.planName.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="w-full bg-white rounded-2xl shadow  border-gray-100 overflow-hidden">

      {/* TOP BAR */}
      <div className="p-5  flex justify-between items-center flex-wrap gap-4">
        <h2 className="text-lg font-semibold text-[#265D85]">
          My Subscriptions
        </h2>

        <div className="relative">
          <FaSearch className="absolute left-3 top-3 text-gray-400 text-xs" />
          <input
            type="text"
            placeholder="Search plan..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9 pr-3 py-2  rounded-xl text-sm focus:ring-2 focus:ring-[#265D85]/30 outline-none"
          />
        </div>
      </div>

      {/* TABLE */}
      <div className="overflow-auto">
        <div className="min-w-[900px]">

          {/* HEADER */}
          <div className="grid grid-cols-[80px_200px_140px_260px_120px_160px_160px]
            bg-gray-50 shadow text-gray-500 text-xs uppercase  font-semibold">
            
            <div className="px-4 py-3">ID</div>
            <div className="px-4 py-3">Plan</div>
            <div className="px-4 py-3">Price</div>
            <div className="px-4 py-3">Features</div>
            <div className="px-4 py-3">Status</div>
            <div className="px-4 py-3">Start</div>
            <div className="px-4 py-3">Expiry</div>
          </div>

          {/* BODY */}
          {filtered.map((item) => (
            <div
              key={item.id}
              className="grid grid-cols-[80px_200px_140px_260px_120px_160px_160px]
              items-center  hover:bg-gray-50 transition"
            >
              <div className="px-4 py-4">{item.id}</div>

              {/* Plan */}
              <div className="px-4 py-4">
                <div className="font-semibold text-gray-800 flex items-center gap-2">
                  <FaCrown className="text-[#FC8818]" />
                  {item.planName}
                </div>
              </div>

              {/* Price */}
              <div className="px-4 py-4 font-bold text-[#265D85]">
                ₹{item.price}
              </div>

              {/* Features */}
              <div className="px-4 py-4">
                <div className="space-y-1">
                  {item.features.slice(0, 2).map((f, i) => (
                    <div key={i} className="text-sm text-gray-600 flex gap-2">
                      ✔ {f}
                    </div>
                  ))}
                  {item.features.length > 2 && (
                    <div className="text-xs text-[#FC8818]">
                      +{item.features.length - 2} more
                    </div>
                  )}
                </div>
              </div>

              {/* Status */}
              <div className="px-4 py-4">
                <span
                  className={`px-3 py-1 rounded-full text-xs font-semibold ${
                    item.status === "Active"
                      ? "bg-green-100 text-green-700"
                      : "bg-red-100 text-red-600"
                  }`}
                >
                  {item.status}
                </span>
              </div>

              {/* Dates */}
              <div className="px-4 py-4 text-sm text-gray-500">
                {item.startDate}
              </div>

              <div className="px-4 py-4 text-sm text-gray-500">
                {item.endDate}
              </div>
            </div>
          ))}

          {filtered.length === 0 && (
            <div className="p-10 text-center text-gray-500">
              No subscriptions found
            </div>
          )}
        </div>
      </div>
    </div>
  );
}