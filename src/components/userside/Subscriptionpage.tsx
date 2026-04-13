import { motion } from "framer-motion";
import { FaCheckCircle, FaExternalLinkAlt } from "react-icons/fa";
import { useState } from "react";

const plansData = [
  {
    id: 1,
    title: "EcomBi",
    desc: "Complete e-commerce suite with analytics and reporting.",
    features: [
      "Order Management",
      "Multi E-Commerce",
      "Inventory Management",
      "AI Reports",
      "Accounting",
    ],
    link: "https://ecombi.in/",
  },
];

export default function UserSubscriptionsPage() {
  // 👉 simulate user subscription state
  const [plans, setPlans] = useState(
    plansData.map((p) => ({
      ...p,
      isSubscribed: false, // default
    }))
  );

  // 👉 handle subscribe click
  const handleSubscribe = (id: number) => {
    setPlans((prev) =>
      prev.map((p) =>
        p.id === id ? { ...p, isSubscribed: true } : p
      )
    );
  };

  return (
    <div className="p-6 space-y-6 h-full overflow-hidden overflow-y-auto">

      {/* HEADER */}
      <div>
        <h1 className="text-2xl font-bold text-[#265D85]">
          Subscriptions
        </h1>
        <p className="text-gray-500 text-sm">
          Manage your subscribed products
        </p>
      </div>

      {/* GRID */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {plans.map((plan) => (
          <motion.div
            key={plan.id}
            whileHover={{ y: -6 }}
            className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm hover:shadow-xl transition"
          >
            {/* TITLE */}
            <h2 className="text-lg font-semibold text-gray-800 mb-2">
              {plan.title}
            </h2>

            {/* DESCRIPTION */}
            <p className="text-sm text-gray-500 mb-4">
              {plan.desc}
            </p>

            {/* FEATURES */}
            <div className="space-y-2 mb-6">
              {plan.features.map((f, idx) => (
                <div
                  key={idx}
                  className="flex items-center gap-2 text-sm text-gray-600"
                >
                  <FaCheckCircle className="text-green-500 text-xs" />
                  {f}
                </div>
              ))}
            </div>

            {/* STATUS */}
            <div className="mb-4">
              {plan.isSubscribed ? (
                <span className="px-3 py-1 text-xs bg-green-100 text-green-600 rounded-full font-medium">
                  Subscribed
                </span>
              ) : (
                <span className="px-3 py-1 text-xs bg-yellow-100 text-yellow-600 rounded-full font-medium">
                  Not Subscribed
                </span>
              )}
            </div>

            {/* CTA */}
            {plan.isSubscribed ? (
              <a
                href={plan.link}
                target="_blank"
                className="inline-flex items-center justify-center gap-2 w-full py-2 rounded-lg bg-gradient-to-br from-[#265D85] via-[#1e3f5a] to-[#F48120] text-white text-sm font-medium hover:opacity-90 transition"
              >
                Visit
                <FaExternalLinkAlt className="text-xs" />
              </a>
            ) : (
              <button
                onClick={() => handleSubscribe(plan.id)}
                className="w-full py-2 rounded-lg bg-gradient-to-r from-green-500 to-emerald-600 text-white text-sm font-medium hover:opacity-90 transition"
              >
                Subscribe
              </button>
            )}
          </motion.div>
        ))}
      </div>
    </div>
  );
}