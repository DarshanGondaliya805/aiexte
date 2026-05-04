// src/pages/Dashboard.tsx

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  FaUsers,
  FaBoxOpen,
  FaCreditCard,
  FaShoppingCart,
  FaArrowUp,
} from "react-icons/fa";
import { api } from "../api/Apiclient";


interface DashboardStats {
  totalUsers: number;
  totalPlans: number;
  totalTools: number;
  dailyPlanSubscriptions: number;
  dailyToolPurchases: number;
}

interface ChartItem {
  date: string;
  planOrders: number;
  toolOrders: number;
  totalOrders: number;
}

interface Stat {
  title: string;
  value: string;
  icon: any;
  color: string;
}

export default function Dashboard() {
  const [loading, setLoading] = useState(true);

  const [stats, setStats] =
    useState<DashboardStats>({
      totalUsers: 0,
      totalPlans: 0,
      totalTools: 0,
      dailyPlanSubscriptions: 0,
      dailyToolPurchases: 0,
    });

  const [chartData, setChartData] = useState<
    ChartItem[]
  >([]);

  const loadDashboard = async () => {
    try {
      setLoading(true);

      // ✅ LAST 7 DAYS
      const endDate = new Date();

      const startDate = new Date();

      startDate.setDate(endDate.getDate() - 7);

      const formatDate = (date: Date) =>
        date.toISOString().split("T")[0];

      // ✅ STATS API
      const statsRes = await api.get<DashboardStats>(
        "/dashboard/stats"
      );

      // ✅ CHART API
      const chartRes = await api.get<{
        chartData: ChartItem[];
      }>(
        "/dashboard/chart",
        {
          startDate: formatDate(startDate),
          endDate: formatDate(endDate),
        }
      );

      console.log(
        "DASHBOARD STATS 👉",
        statsRes
      );

      console.log(
        "DASHBOARD CHART 👉",
        chartRes
      );

      // ✅ SET STATS
      setStats({
        totalUsers:
          statsRes?.totalUsers || 0,

        totalPlans:
          statsRes?.totalPlans || 0,

        totalTools:
          statsRes?.totalTools || 0,

        dailyPlanSubscriptions:
          statsRes?.dailyPlanSubscriptions ||
          0,

        dailyToolPurchases:
          statsRes?.dailyToolPurchases ||
          0,
      });

      // ✅ SET CHART
      setChartData(
        Array.isArray(chartRes?.chartData)
          ? chartRes.chartData
          : []
      );
    } catch (err) {
      console.error(
        "Failed to load dashboard",
        err
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDashboard();
  }, []);

  // ✅ CARDS
  const dashboardStats: Stat[] = [
    {
      title: "Total Users",
      value: stats.totalUsers.toString(),
      icon: FaUsers,
      color: "from-orange-400 to-orange-300",
    },

    {
      title: "Total Plans",
      value: stats.totalPlans.toString(),
      icon: FaCreditCard,
      color: "from-[#265D85] to-[#3b7aa8]",
    },

    {
      title: "Total Tools",
      value: stats.totalTools.toString(),
      icon: FaBoxOpen,
      color: "from-green-500 to-emerald-400",
    },

    {
      title: "Today's Orders",
      value: (
        stats.dailyPlanSubscriptions +
        stats.dailyToolPurchases
      ).toString(),
      icon: FaShoppingCart,
      color: "from-purple-500 to-indigo-400",
    },
  ];

  // ✅ MAX VALUE
  const maxChartValue =
    Math.max(
      ...chartData.map(
        (item) => item.totalOrders || 0
      ),
      5
    ) || 5;

  return (
    <div className="p-6 space-y-6 bg-gradient-to-b from-gray-50 to-white min-h-screen overflow-y-auto">
      {/* HEADER */}
      <div>
        <h1 className="text-3xl font-bold text-[#265D85]">
          Dashboard Overview
        </h1>

        <p className="text-gray-500 text-sm mt-1">
          Welcome back, here’s what’s happening today 🚀
        </p>
      </div>

      {/* LOADING */}
      {loading && (
        <div className="bg-white rounded-2xl shadow p-10 text-center text-gray-500">
          Loading dashboard...
        </div>
      )}

      {!loading && (
        <>
          {/* STATS */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {dashboardStats.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={index}
                  initial={{
                    opacity: 0,
                    y: 40,
                  }}
                  animate={{
                    opacity: 1,
                    y: 0,
                  }}
                  transition={{
                    delay: index * 0.1,
                  }}
                  whileHover={{
                    y: -5,
                  }}
                  className="p-5 rounded-2xl bg-white shadow-sm hover:shadow-xl transition relative overflow-hidden border border-gray-100"
                >
                  {/* GLOW */}
                  <div
                    className={`absolute -top-10 -right-10 w-32 h-32 bg-gradient-to-br ${item.color} opacity-20 blur-2xl`}
                  />

                  <div className="flex justify-between items-start">
                    <div>
                      <p className="text-gray-500 text-sm">
                        {item.title}
                      </p>

                      <h2 className="text-3xl font-bold mt-2 text-gray-800">
                        {item.value}
                      </h2>

                      <div className="flex items-center gap-1 mt-3 text-xs text-green-500">
                        <FaArrowUp />
                        Live Data
                      </div>
                    </div>

                    <div
                      className={`w-14 h-14 flex items-center justify-center rounded-2xl bg-gradient-to-br ${item.color} text-white shadow-lg`}
                    >
                      <Icon />
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* CHART */}
          <div className="bg-white p-6 rounded-2xl shadow border border-gray-100">
            {/* HEADER */}
            <div className="flex justify-between items-center mb-8">
              <div>
                <h2 className="text-xl font-bold text-[#265D85]">
                  Orders Growth
                </h2>

                <p className="text-sm text-gray-400 mt-1">
                  Plans & tools purchases overview
                </p>
              </div>
            </div>

            {/* CHART */}
            <div className="h-80 flex items-end gap-4">
              {chartData.map((item, i) => {
                const height =
                  (item.totalOrders /
                    maxChartValue) *
                  100;

                return (
                  <div
                    key={i}
                    className="flex-1 flex flex-col items-center justify-end"
                  >
                    {/* VALUE */}
                    <span className="text-xs text-gray-500 mb-2">
                      {item.totalOrders}
                    </span>

                    {/* BAR */}
                    <motion.div
                      initial={{
                        height: 0,
                      }}
                      animate={{
                        height: `${height}%`,
                      }}
                      transition={{
                        duration: 0.6,
                        delay: i * 0.08,
                      }}
                      className="w-full rounded-t-xl bg-gradient-to-br from-[#265D85] via-[#1e3f5a] to-[#F48120]"
                    />

                    {/* DATE */}
                    <span className="text-xs text-gray-400 mt-3">
                      {new Date(
                        item.date
                      ).toLocaleDateString(
                        "en-IN",
                        {
                          day: "numeric",
                          month: "short",
                        }
                      )}
                    </span>
                  </div>
                );
              })}
            </div>

            {/* LEGEND */}
            <div className="flex items-center gap-6 mt-8 text-sm">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-[#265D85]" />

                <span className="text-gray-600">
                  Total Orders
                </span>
              </div>

              <div className="text-gray-400">
                Includes plans & tools purchases
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}