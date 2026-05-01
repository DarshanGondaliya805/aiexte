// src/pages/admin/PlanSubscriptionReportPage.tsx

import { useEffect, useState } from "react";
import {
  FaSearch,
  FaLayerGroup,
  FaChartLine,
} from "react-icons/fa";

import { api } from "../api/apiclient";

// ✅ PLAN TYPE
type PlanReport = {
  id: number;
  title: string;
  subtitle?: string;
  category: string;
  price: string;
  purchaseCount: number;
  status: string;
};

// ✅ API RESPONSE TYPE
type PlanReportResponse = {
  report: PlanReport[];

  pagination: {
    total: number;
    totalRecords: number;
    page: number;
    limit: number;
    totalPages: number;
  };

  filters?: {
    search?: string | null;
    startDate?: string | null;
    endDate?: string | null;
  };
};

export default function PlanSubscriptionReportPage() {
  const [loading, setLoading] =
    useState(false);

  const [report, setReport] =
    useState<PlanReport[]>([]);

  const [search, setSearch] =
    useState("");

  const [page, setPage] =
    useState(1);

  const [limit, setLimit] =
    useState(10);

  const [totalPages, setTotalPages] =
    useState(1);

  // ✅ LOAD REPORT
  const loadReport = async () => {
    try {
      setLoading(true);

      const res =
        await api.post<PlanReportResponse>(
          "/purchases/admin/report/plans",
          {
            search: search || null,
            startDate: null,
            endDate: null,
            page,
            limit,
          }
        );

      console.log(
        "PLAN REPORT 👉",
        res
      );

      // ✅ SAFE DATA
      const reportData = Array.isArray(
        res?.report
      )
        ? res.report
        : [];

      const total =
        res?.pagination?.totalPages ||
        1;

      setReport(reportData);

      setTotalPages(total);
    } catch (err) {
      console.error(
        "Failed to load plans report",
        err
      );

      setReport([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadReport();
  }, [page, limit, search]);

  // ✅ TOTAL SUBSCRIPTIONS
  const totalSubscriptions =
    report.reduce(
      (acc, item) =>
        acc + item.purchaseCount,
      0
    );

  // ✅ ACTIVE PLANS
  const activePlans =
    report.filter(
      (item) =>
        item.status === "active"
    ).length;

  return (
    <div className="min-h-screen bg-gray-50 p-6 space-y-6">
      {/* HEADER */}
      <div>
        <h1 className="text-3xl font-bold text-gray-800">
          Plan Subscription Report
        </h1>

        <p className="text-gray-500 mt-1">
          Analytics and subscription
          insights of plans
        </p>
      </div>

      {/* STATS */}
      <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-5">
        {/* TOTAL PLANS */}
        <div className="bg-white rounded-2xl p-6 shadow border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">
                Total Plans
              </p>

              <h2 className="text-3xl font-bold text-gray-800 mt-2">
                {report.length}
              </h2>
            </div>

            <div className="w-14 h-14 rounded-2xl bg-orange-100 flex items-center justify-center text-orange-500 text-2xl">
              <FaLayerGroup />
            </div>
          </div>
        </div>

        {/* TOTAL SUBSCRIPTIONS */}
        <div className="bg-white rounded-2xl p-6 shadow border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">
                Total Subscriptions
              </p>

              <h2 className="text-3xl font-bold text-[#265D85] mt-2">
                {totalSubscriptions}
              </h2>
            </div>

            <div className="w-14 h-14 rounded-2xl bg-blue-100 flex items-center justify-center text-[#265D85] text-2xl">
              <FaChartLine />
            </div>
          </div>
        </div>

        {/* ACTIVE PLANS */}
        <div className="bg-white rounded-2xl p-6 shadow border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">
                Active Plans
              </p>

              <h2 className="text-3xl font-bold text-green-600 mt-2">
                {activePlans}
              </h2>
            </div>

            <div className="w-14 h-14 rounded-2xl bg-green-100 flex items-center justify-center text-green-600 text-2xl">
              <FaLayerGroup />
            </div>
          </div>
        </div>
      </div>

      {/* TABLE */}
      <div className="bg-white rounded-2xl shadow border border-gray-100 overflow-hidden">
        {/* TOP BAR */}
        <div className="p-5 border-b flex items-center justify-between flex-wrap gap-3">
          {/* SEARCH */}
          <div className="relative">
            <FaSearch className="absolute left-3 top-3 text-gray-400 text-xs" />

            <input
              type="text"
              placeholder="Search plan..."
              value={search}
              onChange={(e) => {
                setPage(1);

                setSearch(
                  e.target.value
                );
              }}
              className="pl-9 pr-4 py-2.5 rounded-xl border border-gray-200 text-sm outline-none focus:border-[#265D85]"
            />
          </div>

          {/* LIMIT */}
          <select
            value={limit}
            onChange={(e) => {
              setPage(1);

              setLimit(
                Number(
                  e.target.value
                )
              );
            }}
            className="px-3 py-2 rounded-xl border border-gray-200 text-sm outline-none"
          >
            {[10, 25, 50].map(
              (n) => (
                <option
                  key={n}
                  value={n}
                >
                  {n}
                </option>
              )
            )}
          </select>
        </div>

        {/* TABLE */}
        <div className="overflow-auto">
          <div className="min-w-[1200px]">
            {/* HEADER */}
            <div className="grid grid-cols-[100px_300px_220px_180px_180px_180px] bg-gray-50 border-b text-xs font-semibold uppercase text-gray-500">
              <div className="p-4">
                ID
              </div>

              <div className="p-4">
                Plan
              </div>

              <div className="p-4">
                Category
              </div>

              <div className="p-4">
                Price
              </div>

              <div className="p-4">
                Subscriptions
              </div>

              <div className="p-4">
                Status
              </div>
            </div>

            {/* BODY */}
            {report.map((item) => (
              <div
                key={item.id}
                className="grid grid-cols-[100px_300px_220px_180px_180px_180px] border-b hover:bg-gray-50 transition"
              >
                {/* ID */}
                <div className="p-4 font-semibold text-gray-700">
                  #{item.id}
                </div>

                {/* PLAN */}
                <div className="p-4">
                  <div className="font-semibold text-gray-800">
                    {item.title}
                  </div>

                  {item.subtitle && (
                    <div className="text-sm text-gray-500 mt-1">
                      {
                        item.subtitle
                      }
                    </div>
                  )}
                </div>

                {/* CATEGORY */}
                <div className="p-4">
                  <span className="px-3 py-1 rounded-full bg-orange-100 text-orange-500 text-xs font-semibold uppercase">
                    {
                      item.category
                    }
                  </span>
                </div>

                {/* PRICE */}
                <div className="p-4 font-bold text-[#265D85]">
                  ₹{item.price}
                </div>

                {/* SUBSCRIPTIONS */}
                <div className="p-4">
                  <span className="px-3 py-1 rounded-full bg-blue-100 text-[#265D85] text-sm font-semibold">
                    {
                      item.purchaseCount
                    }
                  </span>
                </div>

                {/* STATUS */}
                <div className="p-4">
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      item.status ===
                      "active"
                        ? "bg-green-100 text-green-600"
                        : "bg-red-100 text-red-500"
                    }`}
                  >
                    {item.status}
                  </span>
                </div>
              </div>
            ))}

            {/* EMPTY */}
            {!loading &&
              report.length ===
                0 && (
                <div className="p-10 text-center text-gray-500">
                  No report data
                  found
                </div>
              )}

            {/* LOADING */}
            {loading && (
              <div className="p-10 text-center text-gray-500">
                Loading report...
              </div>
            )}
          </div>
        </div>

        {/* PAGINATION */}
        <div className="p-4 border-t flex items-center justify-between">
          <button
            disabled={page === 1}
            onClick={() =>
              setPage(
                (p) => p - 1
              )
            }
            className="px-4 py-2 rounded-lg border bg-white shadow-sm disabled:opacity-50"
          >
            Prev
          </button>

          <div className="text-sm text-gray-500">
            Page {page} of{" "}
            {totalPages}
          </div>

          <button
            disabled={
              page >=
              totalPages
            }
            onClick={() =>
              setPage(
                (p) => p + 1
              )
            }
            className="px-4 py-2 rounded-lg border bg-white shadow-sm disabled:opacity-50"
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
}