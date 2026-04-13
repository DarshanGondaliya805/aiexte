import { motion } from "framer-motion";
import { FaCheckCircle, FaExternalLinkAlt } from "react-icons/fa";

const plans = [

  {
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

export default function SubscriptionsPage() {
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
        
        {plans.map((plan, i) => (
          <motion.div
            key={i}
            whileHover={{ y: -6 }}
            className="relative group bg-white border border-gray-200 rounded-2xl p-6 shadow-sm hover:shadow-xl transition"
          >
            
            {/* TOP ACCENT */}
            {/* <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-orange-400 to-[#265D85] rounded-t-2xl" /> */}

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
              <span className="px-3 py-1 text-xs bg-green-100 text-green-600 rounded-full font-medium">
                Subscribed
              </span>
            </div>

            {/* CTA */}
            <a
              href={plan.link}
              target="_blank"
              className="inline-flex items-center justify-center gap-2 w-full py-2 rounded-lg bg-gradient-to-br from-[#265D85] via-[#1e3f5a] to-[#F48120] text-white text-sm font-medium hover:opacity-90 transition"
            >
              Visit
              <FaExternalLinkAlt className="text-xs" />
            </a>

          </motion.div>
        ))}

      </div>
    </div>
  );
}