"use client";

import { useEffect, useState } from "react";
import { FaPlus, FaTrash, FaEdit } from "react-icons/fa";
import AddBlogModal from "../components/AddBlogModal";
import EditBlogModal from "../components/EditBlogModal";
import { deleteBlog, getBlogs } from "../data/blogService";


export default function BlogsPage() {
    const [blogs, setBlogs] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    const [search, setSearch] = useState("");
    const [page, setPage] = useState(1);
    const [limit, setLimit] = useState(10);

    const [showAdd, setShowAdd] = useState(false);
    const [editData, setEditData] = useState<any>(null);

    const load = async () => {
        try {
            setLoading(true);

            const res = await getBlogs({
                search,
                page,
                limit,
                sort: "createdAt:desc",
            });

            setBlogs(res?.blogs || res?.data?.blogs || []);
        } catch (err) {
            console.error(err);
            setBlogs([]);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        load();
    }, [search, page, limit]);

    const handleDelete = async (id: number) => {
        if (!confirm("Delete blog?")) return;
        await deleteBlog(id);
        load();
    };

    return (
        <>
        <div className="w-full h-full m-6 mr-0 bg-white rounded-2xl shadow shadow flex flex-col">

            {/* HEADER */}
            <div className="p-6">
                <h1 className="text-3xl font-bold text-gray-800">Blogs</h1>
                <p className="text-gray-500">Manage blog content</p>
            </div>

            {/* TOP BAR */}
            <div className="p-5 border-b flex justify-between items-center flex-wrap gap-6">

                <div className="flex gap-3 items-center">
                    <select
                        value={limit}
                        onChange={(e) => setLimit(Number(e.target.value))}
                        className="border px-2 py-1.5 rounded-lg"
                    >
                        {[10, 25, 50].map((n) => (
                            <option key={n}>{n}</option>
                        ))}
                    </select>

                    <input
                        placeholder="Search blogs..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="border px-4 py-2 rounded-xl w-[250px]"
                    />
                </div>

                <button
                    onClick={() => setShowAdd(true)}
                    className="flex items-center gap-2 px-4 py-2 bg-linear-to-r from-[#FC8818] to-[#265D85] text-white rounded-xl"
                >
                    <FaPlus />
                    Add Blog
                </button>
            </div>

            {/* GRID TABLE */}
            <div className="flex-1 overflow-auto">
                <div className="min-w-[1200px]">

                    {/* HEADER */}
                    <div className="grid grid-cols-[200px_200px_150px_150px_150px_150px] bg-gray-50 text-xs uppercase border-b font-semibold">
                        <div className="px-4 py-3">Title</div>
                        <div className="px-4 py-3">Category</div>
                        <div className="px-4 py-3">Author</div>
                        <div className="px-4 py-3">Status</div>
                        <div className="px-4 py-3">Date</div>
                        <div className="px-4 py-3 text-right">Actions</div>
                    </div>

                    {/* BODY */}
                    {blogs.map((b) => (
                        <div
                            key={b.id}
                            className="grid grid-cols-[200px_200px_150px_150px_150px_150px] border-b items-center hover:bg-gray-50"
                        >
                            <div className="px-4 py-4 font-semibold">{b.title}</div>
                            <div className="px-4">{Array.isArray(b.category)
                                ? b.category.join(", ")
                                : typeof b.category === "string"
                                    ? b.category
                                    : "-"}</div>
                            <div className="px-4">{b.author}</div>

                            <div className="px-4">
                                <span className={`px-3 py-1 rounded-full text-xs ${b.status === "published"
                                        ? "bg-green-100 text-green-600"
                                        : "bg-gray-200 text-gray-600"
                                    }`}>
                                    {b.status}
                                </span>
                            </div>

                            <div className="px-4">{b.date}</div>

                            <div className="px-4 flex justify-end gap-2">
                                <button
                                    onClick={() => setEditData(b)}
                                    className="p-2 bg-blue-100 rounded"
                                >
                                    <FaEdit />
                                </button>

                                <button
                                    onClick={() => handleDelete(b.id)}
                                    className="p-2 bg-red-100 rounded"
                                >
                                    <FaTrash />
                                </button>
                            </div>
                        </div>
                    ))}

                </div>
            </div>

            {/* MODALS */}
            {showAdd && (
                <AddBlogModal onClose={() => setShowAdd(false)} onSuccess={load} data={undefined} />
            )}

            {editData && (
                <EditBlogModal
                    data={editData}
                    onClose={() => setEditData(null)}
                    onSuccess={load}
                />
            )}
        </div>
        </>
    );
}