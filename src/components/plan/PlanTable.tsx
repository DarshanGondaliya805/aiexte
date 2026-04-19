"use client";

import { useEffect, useState } from "react";
import {
  FaEdit,
  FaTrash,
  FaPlus,
  FaSort,
} from "react-icons/fa";
import AddSubscriptionModal from "./Addplanmodal";
import EditPlanModal from "./EditPlanModal";
import { getPlans, deletePlan } from "../../data/planService";

export default function SubscriptionTable() {


  const [showAddModal, setShowAddModal] = useState(false);
  const [editPlan, setEditPlan] = useState<any>(null);

  // 🔥 STATE
  const [plans, setPlans] = useState<any[]>([]);
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [limit] = useState(10);
  const [page, setPage] = useState(1);
  const [sort, setSort] = useState("DESC");
  const [loading, setLoading] = useState(false);
  const [total, setTotal] = useState(0);
// show active / inactive
// const [filter, setFilter] = useState("active");

  // 🔥 DEBOUNCE SEARCH (FIX SEARCH ISSUE)
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search);
    }, 500); // wait 500ms

    return () => clearTimeout(timer);
  }, [search]);


  // 🔥 FETCH PLANS (SAFE + PRODUCTION)
 const fetchPlans = async () => {
  try {
    setLoading(true);

    const res = await getPlans({
      search: debouncedSearch,
      page,
      limit,
      sort,
    });

    console.log("FETCH RESPONSE 👉", res);

    const allPlans = res?.data?.plans || [];

    // ✅ FILTER ACTIVE ONLY (IMPORTANT FIX)
    const activePlans = allPlans.filter(
      (plan: any) => plan.status === "active"
    );

    setPlans(activePlans);
    setTotal(res?.data?.pagination?.totalRecords || 0);

  } catch (error) {
    console.error(error);
    setPlans([]);
  } finally {
    setLoading(false);
  }
};


  // 🔥 AUTO FETCH
  useEffect(() => {
    fetchPlans();
  }, [debouncedSearch, page, limit, sort]);


  // 🔥 DELETE PLAN (FIXED)
const handleDelete = async (id: number) => {
  if (!confirm("Delete this plan?")) return;

  try {
    await deletePlan(id);

    // 🔥 INSTANT REMOVE FROM UI
    setPlans((prev) => prev.filter((p) => p.id !== id));

  } catch (error) {
    console.error(error);
    alert("Delete failed");
  }
};

  return (
    <>
      <div className="bg-white rounded-2xl shadow ">

        {/* TOP */}
        <div className="p-4 flex justify-between flex-wrap gap-2 items-center">

          <div className="flex gap-2  justify-between items-center">

            <input
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1); // reset page when searching
              }}
              placeholder="Search..."
              className="border border-gray-200 px-3 py-2 rounded-xl"
            />

            <button
              onClick={() => setSort(sort === "DESC" ? "ASC" : "DESC")}
              className="px-3 py-2 border rounded-lg"
            >
              <FaSort /> {sort}
            </button>
          </div>

          <button
            onClick={() => setShowAddModal(true)}
            className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-[#FC8818] to-[#265D85] text-white rounded-lg"
          >
            <FaPlus /> Add Plan
          </button>
        </div>

        {/* TABLE */}
        <div>
          <div className="grid grid-cols-6 px-4 py-3 bg-gray-50 text-xs font-semibold text-gray-500 ">
            <div>Plan</div>
            <div>Price</div>
            <div>Category</div>
            <div>Status</div>
            <div>Duration</div>
            <div>Actions</div>
          </div>

          {loading ? (
            <div className="p-6 text-center">Loading...</div>
          ) : (
            plans.map((plan) => (
              <div
                key={plan.id}
                className="grid grid-cols-6 px-4 py-4 border-b border-gray-100 hover:bg-gray-50"
              >
                <div>
                  <div className="font-semibold">{plan.title}</div>
                  <div className="text-xs text-gray-400">{plan.subtitle}</div>
                </div>

                <div className="font-bold text-[#265D85]">
                  ₹{plan.price}
                </div>

                <div>{plan.category}</div>

                <div>
                  <span className="px-2 py-1 rounded text-xs bg-green-100 text-green-700">
                    {plan.status}
                  </span>
                </div>

                <div>{plan.duration} days</div>

                <div className="flex gap-2">
                  <button
                    onClick={() => setEditPlan(plan)}
                    className="p-2 border border-gray-200 rounded-lg hover:bg-blue-50 text-[#265D85]"
                  >
                    <FaEdit />
                  </button>

                  <button
                    onClick={() => handleDelete(plan.id)}
                    className="p-2 border border-gray-200 rounded-lg hover:bg-red-50 text-red-500"
                  >
                    <FaTrash />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {/* PAGINATION */}
        <div className="p-4 flex justify-between ">
          <button disabled={page === 1} onClick={() => setPage(page - 1)}>
            Prev
          </button>
          <button disabled={page >= Math.ceil(total / limit)} onClick={() => setPage(page + 1)}>
            Next
          </button>
        </div>
      </div>

      {showAddModal && (
        <AddSubscriptionModal
          onClose={() => setShowAddModal(false)}
          onAdd={fetchPlans}
        />
      )}

      {editPlan && (
        <EditPlanModal
          plan={editPlan}
          onClose={() => setEditPlan(null)}
          onUpdated={fetchPlans}
        />
      )}
    </>
  );
}