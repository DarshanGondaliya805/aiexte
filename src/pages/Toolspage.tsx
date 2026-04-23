"use client";

import { useEffect, useState } from "react";
import { deleteTool, listToolsAdmin } from "../data/toolsService";
import AddToolModal from "../components/tools/Addtool";
import EditToolModal from "../components/tools/Edittool";
import { FaEdit, FaTrash } from "react-icons/fa";

type Tool = {
    id: string;
    title: string;
    category: string;
    status: "active" | "inactive";
};

export default function ToolsAdminPage() {
    const [tools, setTools] = useState<Tool[]>([]);
    const [page, setPage] = useState(1);
    const [limit] = useState(10);
    const [search, setSearch] = useState("");
    const [status, setStatus] = useState("");
    const [category, setCategory] = useState("");
    const [totalPages, setTotalPages] = useState(1);

    const [loading, setLoading] = useState(false);

    const [showAdd, setShowAdd] = useState(false);
    const [editData, setEditData] = useState<Tool | null>(null);

    // 🔄 LOAD DATA
    const loadTools = async () => {
        try {
            setLoading(true);

            const res = await listToolsAdmin({
                search,
                page,
                limit,
                status,
                category,
                sort: "createdAt:desc",
            });

            setTools(res?.tools || []);
            setTotalPages(res?.pagination?.totalPages || 1);
        } catch (err) {
            console.error("Failed to load tools", err);
            setTools([]);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadTools();
    }, [page, search, status, category]);

    const handleDelete = async (id: string) => {
        if (!confirm("Are you sure you want to delete this tool?")) return;

        await deleteTool(id);
        loadTools();
    };

    return (
        <div className="p-6 bg-white rounded-3xl shadow  m-6">

            {/* HEADER */}
            <div className="flex justify-between items-center mb-6 flex-wrap gap-3">
                <h1 className="text-2xl font-bold text-gray-800">
                    Tools Management
                </h1>

                <button
                    onClick={() => setShowAdd(true)}
                    className="bg-linear-to-r from-[#FC8818] to-[#265D85] text-white px-5 py-2 rounded-xl shadow hover:scale-105 transition"
                >
                    + Add Tool
                </button>
            </div>

            {/* FILTERS */}
            <div className="flex gap-3 mb-5 flex-wrap">

                <input
                    placeholder="Search tools..."
                    value={search}
                    onChange={(e) => {
                        setPage(1);
                        setSearch(e.target.value);
                    }}
                    className="px-4 py-2 rounded-xl  shadow-sm text-sm"
                />

                <select
                    value={category}
                    onChange={(e) => {
                        setPage(1);
                        setCategory(e.target.value);
                    }}
                    className="px-3 py-2 rounded-xl shadow text-sm"
                >
                    <option value="">All Category</option>
                    <option value="aitools">AI Tools</option>
                    <option value="finatools">Finance</option>
                    <option value="aiworkflow">Workflow</option>
                </select>

                <select
                    value={status}
                    onChange={(e) => {
                        setPage(1);
                        setStatus(e.target.value);
                    }}
                    className="px-3 py-2 rounded-xl shadow text-sm"
                >
                    <option value="">All Status</option>
                    <option value="active">Active</option>
                    <option value="inactive">Inactive</option>
                </select>

            </div>

            {/* TABLE */}
            <div className="overflow-auto rounded-2xl border border-gray-100">
                <table className="w-full text-sm">

                    <thead className="bg-gray-50 text-gray-600">
                        <tr>
                            <th className="p-3 text-left">Tool</th>
                            <th className="text-left">AI Name</th>
                            <th className="text-left">Price</th>
                            <th className="text-left">Category</th>
                            <th>Status</th>
                            <th className="text-center">Actions</th>
                        </tr>
                    </thead>

                    <tbody>

                        {loading ? (
                            <tr>
                                <td colSpan={6} className="text-center py-6 text-gray-400">
                                    Loading...
                                </td>
                            </tr>
                        ) : tools.length === 0 ? (
                            <tr>
                                <td colSpan={6} className="text-center py-6 text-gray-400">
                                    No tools found
                                </td>
                            </tr>
                        ) : (
                            tools.map((t: any) => (
                                <tr
                                    key={t.id}
                                    className="border-t border-gray-100 hover:bg-gray-50 transition"
                                >

                                    {/* TOOL INFO */}
                                    <td className="p-3">
                                        <div className="font-semibold text-gray-800">{t.title}</div>
                                        <div className="text-xs text-gray-400 line-clamp-1">
                                            {t.subtitle}
                                        </div>
                                    </td>

                                    {/* AI NAME */}
                                    <td className="text-gray-600">{t.ai_name || "-"}</td>

                                    {/* PRICE */}
                                    <td className="font-medium text-[#265D85]">
                                        {t.price || "-"}
                                    </td>

                                    {/* CATEGORY */}
                                    <td className="capitalize">{t.category}</td>

                                    {/* STATUS */}
                                    <td>
                                        <span
                                            className={`px-3 py-1 text-xs rounded-full ${t.status === "active"
                                                    ? "bg-green-100 text-green-600"
                                                    : "bg-red-100 text-red-500"
                                                }`}
                                        >
                                            {t.status}
                                        </span>
                                    </td>

                                    {/* ACTIONS */}
                                    <td className="flex justify-center gap-4 py-3">

                                        <button
                                            onClick={() => setEditData(t)}
                                            className="p-2 rounded-lg bg-blue-50 hover:bg-blue-100 text-blue-600"
                                        >
                                            <FaEdit size={14} />
                                        </button>

                                        <button
                                            onClick={() => handleDelete(t.id)}
                                            className="p-2 rounded-lg bg-red-50 hover:bg-red-100 text-red-500"
                                        >
                                            <FaTrash size={14} />
                                        </button>

                                    </td>

                                </tr>
                            ))
                        )}

                    </tbody>
                </table>
            </div>

            {/* PAGINATION */}
            <div className="flex justify-between items-center mt-5">

                <button
                    disabled={page === 1}
                    onClick={() => setPage((p) => p - 1)}
                    className="px-4 py-2 border rounded disabled:opacity-50"
                >
                    Prev
                </button>

                <span className="text-sm text-gray-500">
                    Page {page} of {totalPages}
                </span>

                <button
                    disabled={page >= totalPages}
                    onClick={() => setPage((p) => p + 1)}
                    className="px-4 py-2 border rounded disabled:opacity-50"
                >
                    Next
                </button>

            </div>

            {/* MODALS */}
            {showAdd && (
                <AddToolModal
                    onClose={() => setShowAdd(false)}
                    onSuccess={loadTools}
                />
            )}

            {editData && (
                <EditToolModal
                    data={editData}
                    onClose={() => setEditData(null)}
                    onSuccess={loadTools}
                />
            )}
        </div>
    );
}