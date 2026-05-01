// src/pages/BlogsPage.tsx

"use client";

import { useEffect, useState } from "react";

import {
  FaPlus,
  FaTrash,
  FaEdit,
} from "react-icons/fa";

import AddBlogModal from "../components/AddBlogModal";
import EditBlogModal from "../components/EditBlogModal";

import {
  deleteBlog,
  getBlogs,
} from "../data/blogService";

// ✅ BLOG TYPE
type Blog = {
  id: number;

  title: string;

  category:
    | string
    | string[];

  author: string;

  status:
    | "published"
    | "draft";

  date: string;
};

// ✅ RESPONSE TYPE
type BlogResponse = {
  blogs: Blog[];

  data?: {
    blogs?: Blog[];
  };
};

export default function BlogsPage() {
  const [blogs, setBlogs] =
    useState<Blog[]>([]);

  const [loading, setLoading] =
    useState(false);

  const [search, setSearch] =
    useState("");

  const [limit, setLimit] =
    useState(10);

  const [showAdd, setShowAdd] =
    useState(false);

  const [editData, setEditData] =
    useState<Blog | null>(null);

  // ✅ LOAD BLOGS
  const load = async () => {
    try {
      setLoading(true);

      const res =
        await getBlogs({
          search,
          page: 1,
          limit,
          sort:
            "createdAt:desc",
        });

      console.log(
        "BLOGS 👉",
        res
      );

      // ✅ SAFE BLOGS
      const blogData =
        Array.isArray(
          (
            res as BlogResponse
          )?.blogs
        )
          ? (
              res as BlogResponse
            ).blogs
          : Array.isArray(
                (
                  res as BlogResponse
                )?.data
                  ?.blogs
              )
            ? (
                res as BlogResponse
              ).data!.blogs!
            : [];

      setBlogs(blogData);
    } catch (err) {
      console.error(err);

      setBlogs([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, [search, limit]);

  // ✅ DELETE
  const handleDelete =
    async (id: number) => {
      try {
        if (
          !confirm(
            "Delete blog?"
          )
        )
          return;

        await deleteBlog(id);

        load();
      } catch (err) {
        console.error(err);
      }
    };

  return (
    <>
      <div className="w-full h-full m-6 mr-0 bg-white rounded-2xl shadow flex flex-col overflow-hidden">
        {/* HEADER */}
        <div className="p-6">
          <h1 className="text-3xl font-bold text-gray-800">
            Blogs
          </h1>

          <p className="text-gray-500">
            Manage blog content
          </p>
        </div>

        {/* TOP BAR */}
        <div className="p-5 border-b flex justify-between items-center flex-wrap gap-6">
          <div className="flex gap-3 items-center">
            {/* LIMIT */}
            <select
              value={limit}
              onChange={(e) =>
                setLimit(
                  Number(
                    e.target.value
                  )
                )
              }
              className="border px-2 py-1.5 rounded-lg"
            >
              {[10, 25, 50].map(
                (n) => (
                  <option
                    key={n}
                  >
                    {n}
                  </option>
                )
              )}
            </select>

            {/* SEARCH */}
            <input
              placeholder="Search blogs..."
              value={search}
              onChange={(e) =>
                setSearch(
                  e.target.value
                )
              }
              className="border px-4 py-2 rounded-xl w-[250px]"
            />
          </div>

          {/* ADD BUTTON */}
          <button
            onClick={() =>
              setShowAdd(true)
            }
            className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-[#FC8818] to-[#265D85] text-white rounded-xl"
          >
            <FaPlus />

            Add Blog
          </button>
        </div>

        {/* LOADING */}
        {loading && (
          <div className="py-16 text-center text-gray-500">
            Loading blogs...
          </div>
        )}

        {/* TABLE */}
        {!loading && (
          <div className="flex-1 overflow-auto">
            <div className="min-w-[1200px]">
              {/* HEADER */}
              <div className="grid grid-cols-[200px_200px_150px_150px_150px_150px] bg-gray-50 text-xs uppercase border-b font-semibold">
                <div className="px-4 py-3">
                  Title
                </div>

                <div className="px-4 py-3">
                  Category
                </div>

                <div className="px-4 py-3">
                  Author
                </div>

                <div className="px-4 py-3">
                  Status
                </div>

                <div className="px-4 py-3">
                  Date
                </div>

                <div className="px-4 py-3 text-right">
                  Actions
                </div>
              </div>

              {/* BODY */}
              {blogs.map((b) => (
                <div
                  key={b.id}
                  className="grid grid-cols-[200px_200px_150px_150px_150px_150px] border-b items-center hover:bg-gray-50"
                >
                  {/* TITLE */}
                  <div className="px-4 py-4 font-semibold">
                    {b.title}
                  </div>

                  {/* CATEGORY */}
                  <div className="px-4">
                    {Array.isArray(
                      b.category
                    )
                      ? b.category.join(
                          ", "
                        )
                      : typeof b.category ===
                        "string"
                      ? b.category
                      : "-"}
                  </div>

                  {/* AUTHOR */}
                  <div className="px-4">
                    {b.author}
                  </div>

                  {/* STATUS */}
                  <div className="px-4">
                    <span
                      className={`px-3 py-1 rounded-full text-xs ${
                        b.status ===
                        "published"
                          ? "bg-green-100 text-green-600"
                          : "bg-gray-200 text-gray-600"
                      }`}
                    >
                      {b.status}
                    </span>
                  </div>

                  {/* DATE */}
                  <div className="px-4">
                    {b.date}
                  </div>

                  {/* ACTIONS */}
                  <div className="px-4 flex justify-end gap-2">
                    <button
                      onClick={() =>
                        setEditData(
                          b
                        )
                      }
                      className="p-2 bg-blue-100 rounded"
                    >
                      <FaEdit />
                    </button>

                    <button
                      onClick={() =>
                        handleDelete(
                          b.id
                        )
                      }
                      className="p-2 bg-red-100 rounded"
                    >
                      <FaTrash />
                    </button>
                  </div>
                </div>
              ))}

              {/* EMPTY */}
              {blogs.length ===
                0 && (
                <div className="py-16 text-center text-gray-500">
                  No blogs found
                </div>
              )}
            </div>
          </div>
        )}

        {/* MODALS */}
        {showAdd && (
          <AddBlogModal
            onClose={() =>
              setShowAdd(false)
            }
            onSuccess={load}
            data={undefined}
          />
        )}

        {editData && (
          <EditBlogModal
            data={editData}
            onClose={() =>
              setEditData(null)
            }
            onSuccess={load}
          />
        )}
      </div>
    </>
  );
}