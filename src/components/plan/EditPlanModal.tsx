"use client";

import { useState } from "react";
import { updatePlan } from "../../data/planService";

export default function EditPlanModal({ plan, onClose, onUpdated }: any) {
  const [form, setForm] = useState({ ...plan });
  const [loading, setLoading] = useState(false);

  const handleChange = (e: any) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    try {
      setLoading(true);

      await updatePlan(plan.id, {
        ...form,
        price: Number(form.price),
        duration: Number(form.duration),
      });

      onUpdated();
      onClose();
    } catch (err: any) {
      alert(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <div className="bg-white rounded-2xl w-full max-w-xl p-6 space-y-4 shadow-xl">

        <h2 className="text-lg font-bold text-[#265D85]">Edit Plan</h2>

        <input name="title" value={form.title} onChange={handleChange} className="w-full p-3 border rounded-xl" />
        <input name="subtitle" value={form.subtitle} onChange={handleChange} className="w-full p-3 border rounded-xl" />
        <textarea
          name="description"
          value={form.description}
          onChange={handleChange}
          placeholder="Enter features (one per line)"
          className="w-full p-4 border rounded-xl h-32"
        ></textarea>

        <p className="text-xs text-gray-500">
          👉 Each line will become a bullet point
        </p>
        <input name="offerText" value={form.offerText} onChange={handleChange} className="w-full p-3 border rounded-xl" />

        <div className="grid grid-cols-2 gap-3">
          <input name="price" type="number" value={form.price} onChange={handleChange} className="p-3 border rounded-xl" />
          <input name="duration" type="number" value={form.duration} onChange={handleChange} className="p-3 border rounded-xl" />
        </div>

        <div className="flex justify-end gap-3">
          <button onClick={onClose} className="px-4 py-2 bg-gray-100 rounded-lg">Cancel</button>
          <button onClick={handleSubmit} className="px-4 py-2 bg-gradient-to-r from-[#FC8818] to-[#265D85] text-white rounded-lg">
            {loading ? "Updating..." : "Update"}
          </button>
        </div>

      </div>
    </div>
  );
}