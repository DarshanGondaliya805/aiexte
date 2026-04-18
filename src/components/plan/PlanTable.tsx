"use client";

import { useMemo, useState } from "react";
import { FaEdit, FaTrash, FaSearch, FaPlus, FaCrown } from "react-icons/fa";
import AddSubscriptionModal from "./Addplanmodal";

interface SubscriptionPlan {
  id: number;
  name: string;
  price: number;
  description: string;
  features: string[];
  highlight?: string;
  status: "Active" | "Inactive";
  createdAt: string;
}

const initialPlans: SubscriptionPlan[] = [
  {
    id: 1,
    name: "AiX Idea",
    price: 86,
    description: "Recorded Video",
    features: ["Basic of Prompting", "8 use cases of 8 AI Tools"],
    highlight: "Recorded learning experience for quick AI understanding",
    status: "Active",
    createdAt: "18-04-2026 06:00 PM",
  },
  {
    id: 2,
    name: "AiX Starter",
    price: 886,
    description: "Get Started with AI",
    features: ["Live Training Workshop", `"Perfect Prompt" Framework`, "Claude"],
    highlight: "Complete beginner to intermediate AI learning experience",
    status: "Active",
    createdAt: "18-04-2026 06:05 PM",
  },
  {
    id: 3,
    name: "AiX Ready",
    price: 1986,
    description: "Level Up: Implement AI",
    features: [
      "Hands-on Practical Workshop",
      "Prompt strategy for best output",
      "Claude",
    ],
    highlight: "Most Popular plan with implementation focus",
    status: "Active",
    createdAt: "18-04-2026 06:10 PM",
  },
  {
    id: 4,
    name: "AiX Pro",
    price: 8886,
    description: "Master AI Implementation",
    features: [
      "Exclusive Claude Masterclass",
      "Exclusive Gemini Masterclass",
      "Exclusive Workflow Automation Masterclass",
    ],
    highlight: "Complete mastery + real implementation support",
    status: "Active",
    createdAt: "18-04-2026 06:15 PM",
  },
];

export default function SubscriptionTable() {
  const [plans, setPlans] = useState<SubscriptionPlan[]>(initialPlans);
  const [search, setSearch] = useState("");
  const [limit, setLimit] = useState(10);
  const [showAddModal, setShowAddModal] = useState(false);
  const [editPlan, setEditPlan] = useState<SubscriptionPlan | null>(null);

  const filteredPlans = useMemo(() => {
    return plans.filter((plan) => {
      const q = search.toLowerCase();
      return (
        plan.name.toLowerCase().includes(q) ||
        plan.description.toLowerCase().includes(q) ||
        plan.status.toLowerCase().includes(q) ||
        String(plan.price).includes(q)
      );
    });
  }, [plans, search]);

  const handleAddPlan = (newPlan: SubscriptionPlan) => {
    setPlans((prev) => [
      {
        ...newPlan,
        id: Date.now(),
        createdAt: new Date().toLocaleString(),
        status: "Active",
      },
      ...prev,
    ]);
  };

  const handleDeletePlan = (id: number) => {
    setPlans((prev) => prev.filter((plan) => plan.id !== id));
  };

  const handleEditClick = (plan: SubscriptionPlan) => {
    setEditPlan(plan);
  };

  const handleUpdatePlan = (updatedPlan: SubscriptionPlan) => {
    setPlans((prev) =>
      prev.map((plan) =>
        plan.id === updatedPlan.id ? { ...plan, ...updatedPlan } : plan
      )
    );
    setEditPlan(null);
  };

  return (
    <>
      <div className="w-full h-full bg-white rounded-2xl shadow overflow-hidden overflow-y-auto flex flex-col border border-gray-100">
        {/* TOP BAR */}
        <div className="p-5 border-b border-gray-200 flex justify-between items-center gap-4 flex-wrap bg-white">
          <div className="flex items-center gap-3 flex-wrap">
            <div className="flex items-center gap-2 text-sm text-gray-600">
              Show
              <select
                value={limit}
                onChange={(e) => setLimit(Number(e.target.value))}
                className="border border-gray-300 rounded-lg px-2 py-1.5 text-sm outline-none focus:ring-2 focus:ring-[#265D85]/30"
              >
                {[10, 25, 50, 100].map((n) => (
                  <option key={n} value={n}>
                    {n}
                  </option>
                ))}
              </select>
              entries
            </div>

            <div className="relative">
              <FaSearch className="absolute left-3 top-3 text-gray-400 text-xs" />
              <input
                type="text"
                placeholder="Search subscription..."
                className="pl-9 pr-3 py-2.5 border border-gray-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#265D85]/40 min-w-[240px]"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
          </div>

          <button
            onClick={() => setShowAddModal(true)}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#FC8818] to-[#265D85] text-white font-medium shadow hover:shadow-lg transition"
          >
            <FaPlus className="text-sm" />
            Add Plan
          </button>
        </div>

        {/* TABLE */}
        <div className="flex-1 overflow-auto">
          <div className="min-w-[1650px]">
            {/* HEADER */}
            <div className="grid grid-cols-[80px_210px_140px_230px_320px_240px_130px_180px_130px] bg-gray-50 text-gray-500 text-xs uppercase sticky top-0 z-10 border-b font-semibold whitespace-nowrap border-gray-200">
              <div className="px-4 py-3">ID</div>
              <div className="px-4 py-3">Plan Name</div>
              <div className="px-4 py-3">Price</div>
              <div className="px-4 py-3">Description</div>
              <div className="px-4 py-3">Features</div>
              <div className="px-4 py-3">Highlight</div>
              <div className="px-4 py-3">Status</div>
              <div className="px-4 py-3">Created</div>
              <div className="px-4 py-3 text-right">Actions</div>
            </div>

            {/* BODY */}
            {filteredPlans.slice(0, limit).map((plan) => (
              <div
                key={plan.id}
                className="grid grid-cols-[80px_210px_140px_230px_320px_240px_130px_180px_130px] items-center border-b border-gray-200 hover:bg-gray-50 transition"
              >
                <div className="px-4 py-4 font-medium text-gray-700">{plan.id}</div>

                <div className="px-4 py-4">
                  <div className="font-semibold text-gray-800">{plan.name}</div>
                </div>

                <div className="px-4 py-4 font-bold text-[#265D85]">
                  ₹{plan.price}/-
                </div>

                <div className="px-4 py-4 text-gray-600 truncate">
                  {plan.description}
                </div>

                <div className="px-4 py-4">
                  <div className="space-y-1">
                    {plan.features.slice(0, 3).map((feature, index) => (
                      <div
                        key={index}
                        className="text-sm text-gray-600 truncate flex items-start gap-2"
                      >
                        <span className="text-green-500 mt-0.5">✔</span>
                        <span>{feature}</span>
                      </div>
                    ))}
                    {plan.features.length > 3 && (
                      <div className="text-xs text-[#FC8818] font-medium">
                        +{plan.features.length - 3} more
                      </div>
                    )}
                  </div>
                </div>

                <div className="px-4 py-4">
                  {plan.highlight ? (
                    <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium bg-orange-50 text-orange-600 border border-orange-100">
                      <FaCrown className="text-[10px]" />
                      {plan.highlight}
                    </span>
                  ) : (
                    <span className="text-gray-400 text-sm">—</span>
                  )}
                </div>

                <div className="px-4 py-4">
                  <span
                    className={`inline-flex px-3 py-1 rounded-full text-xs font-semibold ${
                      plan.status === "Active"
                        ? "bg-green-100 text-green-700"
                        : "bg-red-100 text-red-600"
                    }`}
                  >
                    {plan.status}
                  </span>
                </div>

                <div className="px-4 py-4 text-gray-500 text-sm whitespace-nowrap">
                  {plan.createdAt}
                </div>

                <div className="px-4 py-4 flex justify-end gap-2">
                  <button
                    onClick={() => handleEditClick(plan)}
                    className="p-2.5 rounded-lg hover:bg-blue-50 text-[#265D85] transition"
                    title="Edit"
                  >
                    <FaEdit />
                  </button>
                  <button
                    onClick={() => handleDeletePlan(plan.id)}
                    className="p-2.5 rounded-lg hover:bg-red-50 text-red-500 transition"
                    title="Delete"
                  >
                    <FaTrash />
                  </button>
                </div>
              </div>
            ))}

            {filteredPlans.length === 0 && (
              <div className="py-14 text-center text-gray-500">
                No subscription plans found.
              </div>
            )}
          </div>
        </div>
      </div>

      {/* ADD MODAL */}
      {showAddModal && (
        <AddSubscriptionModal
          onClose={() => setShowAddModal(false)}
          onAdd={handleAddPlan}
        />
      )}

      {/* EDIT MODAL */}
      {editPlan && (
        <EditSubscriptionModal
          plan={editPlan}
          onClose={() => setEditPlan(null)}
          onUpdate={handleUpdatePlan}
        />
      )}
    </>
  );
}

interface EditSubscriptionModalProps {
  plan: SubscriptionPlan;
  onClose: () => void;
  onUpdate: (plan: SubscriptionPlan) => void;
}

function EditSubscriptionModal({
  plan,
  onClose,
  onUpdate,
}: EditSubscriptionModalProps) {
  const [form, setForm] = useState({
    id: plan.id,
    name: plan.name,
    price: String(plan.price),
    description: plan.description,
    features: plan.features.join("\n"),
    highlight: plan.highlight || "",
    status: plan.status,
    createdAt: plan.createdAt,
  });

  const handleSubmit = () => {
    onUpdate({
      id: form.id,
      name: form.name,
      price: Number(form.price),
      description: form.description,
      features: form.features
        .split("\n")
        .map((item) => item.trim())
        .filter(Boolean),
      highlight: form.highlight,
      status: form.status as "Active" | "Inactive",
      createdAt: form.createdAt,
    });
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="w-full max-w-3xl bg-white rounded-3xl shadow-2xl border border-gray-100 overflow-hidden">
        <div className="flex justify-between items-center px-6 py-5 border-b bg-gradient-to-r from-orange-50 to-blue-50">
          <div>
            <h2 className="text-xl font-bold text-[#265D85]">Edit Subscription</h2>
            <p className="text-sm text-gray-500">Update your subscription plan</p>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-red-500 text-xl"
          >
            ×
          </button>
        </div>

        <div className="p-6 space-y-5">
          <div className="grid grid-cols-2 gap-4">
            <input
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="Plan Name"
              className="w-full px-4 py-3 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-[#265D85]/30"
            />
            <input
              value={form.price}
              onChange={(e) => setForm({ ...form, price: e.target.value })}
              placeholder="Price"
              type="number"
              className="w-full px-4 py-3 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-[#265D85]/30"
            />
          </div>

          <textarea
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            placeholder="Description"
            className="w-full px-4 py-3 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-[#265D85]/30"
          />

          <textarea
            value={form.features}
            onChange={(e) => setForm({ ...form, features: e.target.value })}
            placeholder="Features, one per line"
            className="w-full px-4 py-3 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-[#265D85]/30 h-32"
          />

          <div className="grid grid-cols-2 gap-4">
            <input
              value={form.highlight}
              onChange={(e) => setForm({ ...form, highlight: e.target.value })}
              placeholder="Highlight"
              className="w-full px-4 py-3 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-[#265D85]/30"
            />

            <select
              value={form.status}
              onChange={(e) => setForm({ ...form, status: e.target.value as "Active" | "Inactive" })}
              className="w-full px-4 py-3 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-[#265D85]/30"
            >
              <option value="Active">Active</option>
              <option value="Inactive">Inactive</option>
            </select>
          </div>
        </div>

        <div className="flex justify-end gap-3 px-6 py-4 border-t bg-gray-50">
          <button
            onClick={onClose}
            className="px-5 py-2 rounded-lg bg-gray-100 hover:bg-gray-200 text-sm"
          >
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            className="px-6 py-2 rounded-lg bg-gradient-to-r from-orange-400 to-[#265D85] text-white font-medium shadow hover:shadow-lg"
          >
            Update Plan
          </button>
        </div>
      </div>
    </div>
  );
}