"use client";

import { useEffect, useState } from "react";
import { FaEdit, FaTrash, FaSearch, FaPlus, FaCrown } from "react-icons/fa";
import AddSubscriptionModal from "./Addplanmodal";
import {
  deletePlan,
  listPlans,
  updatePlan,
  type Plan as SubscriptionPlan,
} from "../../data/planService";

export default function SubscriptionTable() {
  const [plans, setPlans] = useState<SubscriptionPlan[]>([]);
  const [search, setSearch] = useState("");
  const [limit, setLimit] = useState(10);
  const [page, setPage] = useState(1);
  const [showAddModal, setShowAddModal] = useState(false);
  const [editPlan, setEditPlan] = useState<SubscriptionPlan | null>(null);

  const loadPlans = async () => {
    try {
      const result = await listPlans({
        search,
        page,
        limit,
        sort: "DESC",
      });

      // ✅ SHOW ONLY ACTIVE PLANS
      const activePlans = (result?.plans || []).filter(
        (plan: SubscriptionPlan) =>
          plan.status?.toLowerCase() === "active"
      );

      setPlans(activePlans);
    } catch (error) {
      console.error("Failed to load plans", error);
    }
  };

  const handleSearchChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    setSearch(e.target.value);
    setPage(1);
  };

  const handleAddPlan = async (createdPlan: SubscriptionPlan) => {
    try {
      // ✅ JUST UPDATE UI
      if (createdPlan.status?.toLowerCase() === "active") {
        setPlans((prev) => [createdPlan, ...prev]);
      }

      setPage(1);
    } catch (error) {
      console.error("Failed to add plan", error);
    }
  };

  const handleDeletePlan = async (id: number | string) => {
    if (!window.confirm("Delete this plan?")) return;

    try {
      await deletePlan(id);
      setPlans((prev) =>
        prev.filter((plan) => plan.id !== id)
      );
    } catch (error) {
      console.error("Failed to delete plan", error);
    }
  };

  const handleEditClick = (plan: SubscriptionPlan) => {
    setEditPlan(plan);
  };

  const handleUpdatePlan = async (
    updatedPlan: SubscriptionPlan
  ) => {
    try {
      const savedPlan = await updatePlan(updatedPlan.id, {
        title: updatedPlan.title,
        subtitle: updatedPlan.subtitle,
        description: updatedPlan.description,
        offerText: updatedPlan.offerText,
        category: updatedPlan.category,
        price: updatedPlan.price,
        duration: updatedPlan.duration,
        status: updatedPlan.status,
      });

      // ✅ REMOVE FROM TABLE IF INACTIVE
      if (savedPlan.status?.toLowerCase() !== "active") {
        setPlans((prev) =>
          prev.filter((plan) => plan.id !== savedPlan.id)
        );
      } else {
        setPlans((prev) =>
          prev.map((plan) =>
            plan.id === savedPlan.id
              ? { ...plan, ...savedPlan }
              : plan
          )
        );
      }

      setEditPlan(null);
    } catch (error) {
      console.error("Failed to update plan", error);
    }
  };

  useEffect(() => {
    loadPlans();
  }, [search, page, limit]);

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
                onChange={(e) =>
                  setLimit(Number(e.target.value))
                }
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
                onChange={handleSearchChange}
              />
            </div>
          </div>

          <button
            onClick={() => setShowAddModal(true)}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-linear-to-r from-[#FC8818] to-[#265D85] text-white font-medium shadow hover:shadow-lg transition"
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
              <div className="px-4 py-3">
                Category / Duration
              </div>
              <div className="px-4 py-3">Offer</div>
              <div className="px-4 py-3">Status</div>
              <div className="px-4 py-3">Created</div>
              <div className="px-4 py-3 text-right">
                Actions
              </div>
            </div>

            {/* BODY */}
            {plans.map((plan) => (
              <div
                key={plan.id}
                className="grid grid-cols-[80px_210px_140px_230px_320px_240px_130px_180px_130px] items-center border-b border-gray-200 hover:bg-gray-50 transition"
              >
                <div className="px-4 py-4 font-medium text-gray-700">
                  {plan.id}
                </div>

                <div className="px-4 py-4">
                  <div className="font-semibold text-gray-800">
                    {plan.title}
                  </div>

                  <div className="text-sm text-gray-500 mt-1">
                    {plan.subtitle}
                  </div>
                </div>

                <div className="px-4 py-4 font-bold text-[#265D85]">
                  ₹{plan.price}/-
                </div>

                <div className="px-4 py-4 text-gray-600 truncate">
                  {plan.description}
                </div>

                <div className="px-4 py-4">
                  <div className="space-y-1 text-sm text-gray-600">
                    <div>
                      Category: {plan.category}
                    </div>

                    <div>
                      Duration: {plan.duration} days
                    </div>
                  </div>
                </div>

                <div className="px-4 py-4">
                  {plan.offerText ? (
                    <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium bg-orange-50 text-orange-600 border border-orange-100">
                      <FaCrown className="text-[10px]" />
                      {plan.offerText}
                    </span>
                  ) : (
                    <span className="text-gray-400 text-sm">
                      —
                    </span>
                  )}
                </div>

                <div className="px-4 py-4">
                  <span className="inline-flex px-3 py-1 rounded-full text-xs font-semibold bg-green-100 text-green-700">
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
                    onClick={() =>
                      handleDeletePlan(plan.id)
                    }
                    className="p-2.5 rounded-lg hover:bg-red-50 text-red-500 transition"
                    title="Delete"
                  >
                    <FaTrash />
                  </button>
                </div>
              </div>
            ))}

            {plans.length === 0 && (
              <div className="py-14 text-center text-gray-500">
                No active subscription plans found.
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
    title: plan.title,
    subtitle: plan.subtitle,
    description: plan.description,
    offerText: plan.offerText,
    category: plan.category,
    price: String(plan.price),
    duration: String(plan.duration),
    status: plan.status,
    createdAt: plan.createdAt,
  });

  const handleSubmit = () => {
    onUpdate({
      id: form.id,
      title: form.title,
      subtitle: form.subtitle,
      description: form.description,
      offerText: form.offerText,
      category: form.category,
      price: Number(form.price),
      duration: Number(form.duration),
      status: form.status,
      createdAt: form.createdAt,
    });
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="w-full max-w-3xl bg-white rounded-3xl shadow-2xl border border-gray-100 overflow-hidden">
        <div className="flex justify-between items-center px-6 py-5 border-b bg-linear-to-r from-orange-50 to-blue-50">
          <div>
            <h2 className="text-xl font-bold text-[#265D85]">
              Edit Subscription
            </h2>

            <p className="text-sm text-gray-500">
              Update your subscription plan
            </p>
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
              value={form.title}
              onChange={(e) =>
                setForm({
                  ...form,
                  title: e.target.value,
                })
              }
              placeholder="Plan Title"
              className="w-full px-4 py-3 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-[#265D85]/30"
            />

            <input
              value={form.subtitle}
              onChange={(e) =>
                setForm({
                  ...form,
                  subtitle: e.target.value,
                })
              }
              placeholder="Subtitle"
              className="w-full px-4 py-3 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-[#265D85]/30"
            />
          </div>

          <textarea
            value={form.description}
            onChange={(e) =>
              setForm({
                ...form,
                description: e.target.value,
              })
            }
            placeholder="Description"
            className="w-full px-4 py-3 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-[#265D85]/30"
          />

          <div className="grid grid-cols-2 gap-4">
            <input
              value={form.offerText}
              onChange={(e) =>
                setForm({
                  ...form,
                  offerText: e.target.value,
                })
              }
              placeholder="Offer Text"
              className="w-full px-4 py-3 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-[#265D85]/30"
            />

            <input
              value={form.category}
              onChange={(e) =>
                setForm({
                  ...form,
                  category: e.target.value,
                })
              }
              placeholder="Category"
              className="w-full px-4 py-3 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-[#265D85]/30"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <input
              value={form.price}
              onChange={(e) =>
                setForm({
                  ...form,
                  price: e.target.value,
                })
              }
              placeholder="Price"
              type="number"
              className="w-full px-4 py-3 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-[#265D85]/30"
            />

            <input
              value={form.duration}
              onChange={(e) =>
                setForm({
                  ...form,
                  duration: e.target.value,
                })
              }
              placeholder="Duration (days)"
              type="number"
              className="w-full px-4 py-3 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-[#265D85]/30"
            />
          </div>

          <select
            value={form.status}
            onChange={(e) =>
              setForm({
                ...form,
                status: e.target.value,
              })
            }
            className="w-full px-4 py-3 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-[#265D85]/30"
          >
            <option value="Active">Active</option>
            <option value="Inactive">Inactive</option>
          </select>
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
            className="px-6 py-2 rounded-lg bg-linear-to-r from-orange-400 to-[#265D85] text-white font-medium shadow hover:shadow-lg"
          >
            Update Plan
          </button>
        </div>
      </div>
    </div>
  );
}