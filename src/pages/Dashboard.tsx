import { motion } from "framer-motion";
import {
  FaUsers,
  FaBoxOpen,
  FaCreditCard,
  FaKey,
  FaArrowUp,
  FaArrowDown,
  FaUserPlus,
  FaPlus,
} from "react-icons/fa";

interface Stat {
  title: string;
  value: string;
  icon: any;
  color: string;
  change: string;
  trend: "up" | "down";
}

export default function Dashboard() {
  const stats: Stat[] = [
    {
      title: "Total Users",
      value: "1,245",
      icon: FaUsers,
      color: "from-orange-400 to-orange-300",
      change: "+12%",
      trend: "up",
    },
    {
      title: "Items",
      value: "320",
      icon: FaBoxOpen,
      color: "from-[#265D85] to-[#3b7aa8]",
      change: "+8%",
      trend: "up",
    },
    {
      title: "Subscriptions",
      value: "860",
      icon: FaCreditCard,
      color: "from-green-500 to-emerald-400",
      change: "-3%",
      trend: "down",
    },
    {
      title: "API Tokens",
      value: "58",
      icon: FaKey,
      color: "from-purple-500 to-indigo-400",
      change: "+5%",
      trend: "up",
    },
  ];

  return (
    <div className="p-6 space-y-6 bg-gradient-to-b from-gray-50 to-white  shadow overflow-hidden overflow-y-auto">
      
      {/* HEADER */}
      <div>
        <h1 className="text-2xl font-bold text-[#265D85]">
          Dashboard Overview
        </h1>
        <p className="text-gray-500 text-sm">
          Welcome back, here’s what’s happening today 🚀
        </p>
      </div>

      {/* STATS (UNCHANGED STRUCTURE BUT UPGRADED UI) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((item, index) => {
          const Icon = item.icon;

          return (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className="p-5 rounded-2xl bg-white  shadow-sm hover:shadow-xl transition relative overflow-hidden"
            >
              {/* Glow */}
              <div className={`absolute -top-10 -right-10 w-32 h-32 bg-gradient-to-br ${item.color} opacity-20 blur-2xl`} />

              <div className="flex justify-between items-start">
                <div>
                  <p className="text-gray-500 text-sm">{item.title}</p>
                  <h2 className="text-2xl font-bold mt-1 text-gray-800">
                    {item.value}
                  </h2>

                  {/* Trend */}
                  <div className="flex items-center gap-1 mt-2 text-xs">
                    {item.trend === "up" ? (
                      <FaArrowUp className="text-green-500" />
                    ) : (
                      <FaArrowDown className="text-red-500" />
                    )}
                    <span
                      className={
                        item.trend === "up"
                          ? "text-green-500"
                          : "text-red-500"
                      }
                    >
                      {item.change}
                    </span>
                  </div>
                </div>

                <div
                  className={`w-12 h-12 flex items-center justify-center rounded-xl bg-gradient-to-br ${item.color} text-white shadow`}
                >
                  <Icon />
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* MAIN GRID */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* CHART SECTION */}
        <div className="lg:col-span-2 bg-white p-6 rounded-2xl shadow ">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg font-semibold text-[#265D85]">
              Growth Overview
            </h2>
            <span className="text-xs text-gray-400">Last 7 days</span>
          </div>

          {/* Fake Chart */}
          <div className="h-48 flex items-end gap-2">
            {[40, 60, 30, 80, 55, 70, 90].map((h, i) => (
              <div
                key={i}
                className="flex-1 bg-gradient-to-br from-[#265D85] via-[#1e3f5a] to-[#F48120] rounded-t-md"
                style={{ height: `${h}%` }}
              />
            ))}
          </div>
        </div>

        {/* QUICK ACTIONS */}
        <div className="bg-white p-6 rounded-2xl shadow ">
          <h2 className="text-lg font-semibold text-[#265D85] mb-4">
            Quick Actions
          </h2>

          <div className="space-y-3">
            {[
              { label: "Add User", icon: FaUserPlus },
              { label: "Create Item", icon: FaPlus },
              { label: "New Subscription", icon: FaCreditCard },
              { label: "Generate API Key", icon: FaKey },
            ].map((action, i) => {
              const Icon = action.icon;
              return (
                <motion.button
                  key={i}
                  whileHover={{ scale: 1.03 }}
                  className="flex items-center gap-3 w-full px-4 py-3 rounded-xl bg-gray-50   hover:bg-gradient-to-br hover:from-[#265D85] hover:via-[#1e3f5a] hover:to-[#F48120] hover:text-white transition"
                >
                  <Icon />
                  {action.label}
                </motion.button>
              );
            })}
          </div>
        </div>
      </div>

      {/* BOTTOM SECTION */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* RECENT ACTIVITY */}
        <div className="bg-white p-6 rounded-2xl shadow  ">
          <h2 className="text-lg font-semibold text-[#265D85] mb-4">
            Recent Activity
          </h2>

          <div className="space-y-4">
            {[
              { text: "New user registered", icon: FaUsers },
              { text: "Subscription upgraded", icon: FaCreditCard },
              { text: "API token generated", icon: FaKey },
              { text: "Item added", icon: FaBoxOpen },
            ].map((activity, i) => {
              const Icon = activity.icon;
              return (
                <div
                  key={i}
                  className="flex items-center gap-3 text-sm text-gray-600"
                >
                  <div className="w-8 h-8 flex items-center justify-center rounded-full bg-gray-100">
                    <Icon className="text-xs" />
                  </div>
                  {activity.text}
                </div>
              );
            })}
          </div>
        </div>

        {/* TOP MODULES */}
        <div className="bg-white p-6 rounded-2xl shadow ">
          <h2 className="text-lg font-semibold text-[#265D85] mb-4">
            Top Modules Usage
          </h2>

          <div className="space-y-4">
            {[
              { name: "EcomBi", value: 80 },
              { name: "Data Mapping", value: 65 },
              { name: "Reconciliation", value: 50 },
            ].map((m, i) => (
              <div key={i}>
                <div className="flex justify-between text-sm mb-1">
                  <span>{m.name}</span>
                  <span>{m.value}%</span>
                </div>
                <div className="w-full h-2 bg-gray-100 rounded-full">
                  <div
                    className="h-2 bg-gradient-to-br from-[#265D85] via-[#1e3f5a] to-[#F48120] rounded-full"
                    style={{ width: `${m.value}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}