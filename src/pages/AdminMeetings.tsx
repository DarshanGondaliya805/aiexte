import { useEffect, useState } from "react";
import { FaEdit, FaTrash, FaSearch, FaPlus } from "react-icons/fa";
import {
  getAdminMeetings,
  createMeeting,
  updateMeeting,
  deleteMeeting,
} from "../data/meetingService";
import MeetingModal from "../components/MeetingModal";

export default function AdminMeetings() {
  const [meetings, setMeetings] = useState<any[]>([]);
  const [search, setSearch] = useState("");
  const [limit, setLimit] = useState(10);
  const [showModal, setShowModal] = useState(false);
  const [editData, setEditData] = useState<any>(null);

  const loadMeetings = async () => {
    try {
      const res = await getAdminMeetings();
      setMeetings((res as any).data || (res as any));
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    loadMeetings();
  }, []);

  const handleSubmit = async (data: any) => {
    try {
      if (editData) {
        await updateMeeting(editData.id, data);
      } else {
        await createMeeting(data);
      }

      setShowModal(false);
      setEditData(null);
      loadMeetings();
    } catch {
      alert("Error saving meeting");
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm("Delete meeting?")) return;
    await deleteMeeting(id);
    loadMeetings();
  };

  const filtered = meetings.filter((m) =>
    m.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <>
      <div className="w-full h-full bg-white rounded-2xl shadow overflow-hidden overflow-y-auto flex flex-col border border-gray-100">

        {/* 🔥 TOP BAR (SAME) */}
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
                  <option key={n}>{n}</option>
                ))}
              </select>
              entries
            </div>

            <div className="relative">
              <FaSearch className="absolute left-3 top-3 text-gray-400 text-xs" />
              <input
                type="text"
                placeholder="Search meetings..."
                className="pl-9 pr-3 py-2.5 border border-gray-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#265D85]/40 min-w-[240px]"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
          </div>

          <button
            onClick={() => setShowModal(true)}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-linear-to-r from-[#FC8818] to-[#265D85] text-white font-medium shadow hover:shadow-lg transition"
          >
            <FaPlus className="text-sm" />
            Add Meeting
          </button>
        </div>

        {/* 🔥 TABLE (EXACT GRID STYLE) */}
        <div className="flex-1 overflow-auto">
          <div className="min-w-[1400px]">

            {/* HEADER */}
            <div className="grid grid-cols-[100px_250px_200px_220px_220px_150px] bg-gray-50 text-gray-500 text-xs uppercase sticky top-0 z-10 border-b font-semibold whitespace-nowrap border-gray-200">
              <div className="px-4 py-3">ID</div>
              <div className="px-4 py-3">Title</div>
              <div className="px-4 py-3">Plan</div>
              <div className="px-4 py-3">Scheduled</div>
              <div className="px-4 py-3">Category</div>
              <div className="px-4 py-3 text-right">Actions</div>
            </div>

            {/* BODY */}
            {filtered.slice(0, limit).map((m) => (
              <div
                key={m.id}
                className="grid grid-cols-[100px_250px_200px_220px_220px_150px] items-center border-b border-gray-200 hover:bg-gray-50 transition"
              >
                <div className="px-4 py-4 font-medium text-gray-700">
                  {m.id}
                </div>

                <div className="px-4 py-4">
                  <div className="font-semibold text-gray-800">
                    {m.title}
                  </div>
                </div>

                <div className="px-4 py-4 font-bold text-[#265D85]">
                  Plan #{m.planId}
                </div>

                <div className="px-4 py-4 text-gray-600 text-sm whitespace-nowrap">
                  {new Date(m.scheduledAt).toLocaleString()}
                </div>

                <div className="px-4 py-4">
                  <span className="inline-flex px-3 py-1 rounded-full text-xs font-semibold bg-blue-100 text-blue-700">
                    {m.category}
                  </span>
                </div>

                <div className="px-4 py-4 flex justify-end gap-2">
                  <button
                    onClick={() => {
                      setEditData(m);
                      setShowModal(true);
                    }}
                    className="p-2.5 rounded-lg hover:bg-blue-50 text-[#265D85] transition"
                  >
                    <FaEdit />
                  </button>

                  <button
                    onClick={() => handleDelete(m.id)}
                    className="p-2.5 rounded-lg hover:bg-red-50 text-red-500 transition"
                  >
                    <FaTrash />
                  </button>
                </div>
              </div>
            ))}

            {filtered.length === 0 && (
              <div className="py-14 text-center text-gray-500">
                No meetings found.
              </div>
            )}
          </div>
        </div>
      </div>

      {/* MODAL */}
      {showModal && (
        <MeetingModal
          initialData={editData}
          onClose={() => {
            setShowModal(false);
            setEditData(null);
          }}
          onSubmit={handleSubmit}
        />
      )}
    </>
  );
}