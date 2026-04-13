"use client";

import { motion } from "framer-motion";
import {
  FaCheckCircle,
  FaExternalLinkAlt,
  FaCrown,
} from "react-icons/fa";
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
    popular: true,
  },
];

export default function PremiumSubscriptions() {
  const [plans, setPlans] = useState(
    plansData.map((p) => ({
      ...p,
      isSubscribed: false,
    }))
  );

  const handleSubscribe = (id: number) => {
    setPlans((prev) =>
      prev.map((p) =>
        p.id === id ? { ...p, isSubscribed: true } : p
      )
    );
  };

  return (
    <div className="p-8 min-h-screen bg-gradient-to-br from-[#f8fafc] via-white to-[#eef2ff]">

      {/* HEADER */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-10"
      >
        <h1 className="text-3xl font-bold text-[#1e293b]">
          Your Subscriptions
        </h1>
        <p className="text-gray-500 mt-1">
          Unlock powerful tools for your business 🚀
        </p>
      </motion.div>

      {/* GRID */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {plans.map((plan, i) => (
          <motion.div
            key={plan.id}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            whileHover={{ y: -10, scale: 1.02 }}
            className="relative rounded-3xl p-[1px] bg-gradient-to-br from-[#265D85] via-[#6366f1] to-[#F48120]"
          >
            {/* INNER CARD */}
            <div className="rounded-3xl bg-white/90 backdrop-blur-xl p-6 h-full flex flex-col justify-between">

              {/* POPULAR BADGE */}
              {plan.popular && (
                <div className="absolute -top-3 left-4 bg-gradient-to-r from-yellow-400 to-orange-500 text-white text-xs px-3 py-1 rounded-full flex items-center gap-1 shadow">
                  <FaCrown className="text-xs" />
                  Popular
                </div>
              )}

              {/* CONTENT */}
              <div>
                <h2 className="text-xl font-semibold text-gray-800 mb-2">
                  {plan.title}
                </h2>

                <p className="text-sm text-gray-500 mb-5">
                  {plan.desc}
                </p>

                {/* FEATURES */}
                <div className="space-y-3 mb-6">
                  {plan.features.map((f, idx) => (
                    <div
                      key={idx}
                      className="flex items-center gap-2 text-sm text-gray-700"
                    >
                      <FaCheckCircle className="text-green-500 text-xs" />
                      {f}
                    </div>
                  ))}
                </div>
              </div>

              {/* FOOTER */}
              <div>
                {/* STATUS */}
                <div className="mb-4">
                  {plan.isSubscribed ? (
                    <span className="px-3 py-1 text-xs bg-green-100 text-green-600 rounded-full font-medium">
                      Subscribed
                    </span>
                  ) : (
                    <span className="px-3 py-1 text-xs bg-gray-100 text-gray-500 rounded-full font-medium">
                      Not Subscribed
                    </span>
                  )}
                </div>

                {/* CTA */}
                {plan.isSubscribed ? (
                  <a
                    href={plan.link}
                    target="_blank"
                    className="flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-gradient-to-r from-[#265D85] to-[#F48120] text-white font-medium shadow hover:opacity-90 transition"
                  >
                    Visit Platform
                    <FaExternalLinkAlt className="text-xs" />
                  </a>
                ) : (
                  <button
                    onClick={() => handleSubscribe(plan.id)}
                    className="w-full py-3 rounded-xl bg-gradient-to-r from-emerald-500 to-green-600 text-white font-medium shadow hover:scale-[1.02] transition"
                  >
                    Subscribe Now
                  </button>
                )}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}