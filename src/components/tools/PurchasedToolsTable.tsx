// src/components/tools/PurchasedToolsTable.tsx

import { useEffect, useState } from "react";
import { FaSearch } from "react-icons/fa";
import { api } from "../../api/apiclient";

type PurchasedTool = {
  id: number;
  amount: string;
  currency: string;
  status: string;

  purchasedAt: string;
  createdAt: string;

  razorpayOrderId: string;
  razorpayPaymentId: string;

  userId: number;
  toolId: number;

  user: {
    id: number;
    name: string;
    email: string;
    phone: string;
  };

  tool: {
    id: number;
    title: string;
    ai_name: string;
    category: string;
    price: string;
  };
};

export default function PurchasedToolsTable() {
  const [tools, setTools] = useState<PurchasedTool[]>([]);
  const [loading, setLoading] = useState(false);

  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);

  const [totalPages, setTotalPages] = useState(1);

  const loadPurchasedTools = async () => {
    try {
      setLoading(true);

      const res = await api.post(
        "/purchases/admin/purchased-tools/list",
        {
          page,
          limit,
          search,
        }
      );

      console.log("PURCHASED TOOLS 👉", res);

      // ✅ YOUR REAL RESPONSE
      const toolsData = Array.isArray((res as any)?.purchasedTools)
        ? (res as any).purchasedTools
        : [];

      const total =
        (res as any)?.pagination?.totalPages || 1;

      setTools(toolsData);
      setTotalPages(total);
    } catch (err) {
      console.error(
        "Failed to load purchased tools",
        err
      );

      setTools([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadPurchasedTools();
  }, [page, limit, search]);

  return (
    <div className="w-full h-full bg-white rounded-2xl shadow border border-gray-100 flex flex-col overflow-hidden">
      {/* TOP BAR */}
      <div className="p-5 border-b border-gray-200 flex justify-between items-center flex-wrap gap-3">
        {/* SEARCH */}
        <div className="relative">
          <FaSearch className="absolute left-3 top-3 text-gray-400 text-xs" />

          <input
            type="text"
            placeholder="Search user/tool/payment..."
            value={search}
            onChange={(e) => {
              setPage(1);
              setSearch(e.target.value);
            }}
            className="pl-9 pr-4 py-2.5 rounded-xl shadow-sm border border-gray-200 text-sm outline-none focus:border-[#265D85]"
          />
        </div>

        {/* LIMIT */}
        <select
          value={limit}
          onChange={(e) => {
            setPage(1);
            setLimit(Number(e.target.value));
          }}
          className="px-3 py-2 rounded-xl border border-gray-200 shadow-sm text-sm outline-none"
        >
          {[10, 25, 50].map((n) => (
            <option key={n} value={n}>
              {n}
            </option>
          ))}
        </select>
      </div>

      {/* TABLE */}
      <div className="overflow-auto">
        <div className="min-w-[1600px]">
          {/* HEADER */}
          <div className="grid grid-cols-[80px_250px_250px_150px_150px_130px_150px_220px_220px] bg-gray-50 border-b text-xs font-semibold uppercase text-gray-500 sticky top-0 z-10">
            <div className="p-4">ID</div>

            <div className="p-4">User</div>

            <div className="p-4">Tool</div>

            <div className="p-4">Amount</div>

            <div className="p-4">Status</div>

            <div className="p-4">Currency</div>

            <div className="p-4">Tool Category</div>

            <div className="p-4">Payment ID</div>

            <div className="p-4">Purchased At</div>
          </div>

          {/* BODY */}
          {tools.map((item) => (
            <div
              key={item.id}
              className="grid grid-cols-[80px_250px_250px_150px_150px_130px_150px_220px_220px] border-b hover:bg-gray-50 transition"
            >
              {/* ID */}
              <div className="p-4 font-semibold text-gray-800">
                #{item.id}
              </div>

              {/* USER */}
              <div className="p-4">
                <div className="font-semibold text-gray-800">
                  {item.user?.name}
                </div>

                <div className="text-sm text-gray-500 mt-1">
                  {item.user?.email}
                </div>

                <div className="text-xs text-gray-400 mt-1">
                  {item.user?.phone}
                </div>
              </div>

              {/* TOOL */}
              <div className="p-4">
                <div className="font-semibold text-gray-800">
                  {item.tool?.title}
                </div>

                <div className="text-sm text-gray-500 mt-1">
                  {item.tool?.ai_name}
                </div>
              </div>

              {/* AMOUNT */}
              <div className="p-4 font-bold text-[#265D85]">
                ₹{item.amount}
              </div>

              {/* STATUS */}
              <div className="p-4">
                <span
                  className={`px-3 py-1 rounded-full text-xs font-semibold ${
                    item.status === "paid"
                      ? "bg-green-100 text-green-600"
                      : item.status === "pending"
                      ? "bg-yellow-100 text-yellow-600"
                      : "bg-red-100 text-red-500"
                  }`}
                >
                  {item.status}
                </span>
              </div>

              {/* CURRENCY */}
              <div className="p-4 text-sm font-medium text-gray-700">
                {item.currency}
              </div>

              {/* CATEGORY */}
              <div className="p-4">
                <span className="px-3 py-1 rounded-full bg-orange-100 text-orange-500 text-xs font-semibold uppercase">
                  {item.tool?.category}
                </span>
              </div>

              {/* PAYMENT ID */}
              <div className="p-4 text-sm break-all text-gray-600">
                {item.razorpayPaymentId}
              </div>

              {/* DATE */}
              <div className="p-4 text-sm text-gray-500">
                {new Date(
                  item.purchasedAt
                ).toLocaleString()}
              </div>
            </div>
          ))}

          {/* EMPTY */}
          {!loading && tools.length === 0 && (
            <div className="p-10 text-center text-gray-500">
              No purchased tools found
            </div>
          )}

          {/* LOADING */}
          {loading && (
            <div className="p-10 text-center text-gray-500">
              Loading purchased tools...
            </div>
          )}
        </div>
      </div>

      {/* PAGINATION */}
      <div className="p-4 border-t flex items-center justify-between">
        <button
          disabled={page === 1}
          onClick={() => setPage((p) => p - 1)}
          className="px-4 py-2 rounded-lg border bg-white shadow-sm disabled:opacity-50"
        >
          Prev
        </button>

        <div className="text-sm text-gray-500">
          Page {page} of {totalPages}
        </div>

        <button
          disabled={page >= totalPages}
          onClick={() => setPage((p) => p + 1)}
          className="px-4 py-2 rounded-lg border bg-white shadow-sm disabled:opacity-50"
        >
          Next
        </button>
      </div>
    </div>
  );
}