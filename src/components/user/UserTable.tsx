// src/components/user/UserTable.tsx

import {
  FaEdit,
  FaTrash,
  FaUserCircle,
} from "react-icons/fa";

import {
  useEffect,
  useState,
} from "react";

import {
  fetchUsers,
  deleteUserApi,
  type UserApiResponse,
} from "../../data/userService";

import EditUserModal from "./EditUserModal";

// ✅ RESPONSE TYPE
type UsersResponse = {
  users: UserApiResponse[];
};

export default function UserTable() {
  const [users, setUsers] =
    useState<UserApiResponse[]>(
      []
    );

  const [loading, setLoading] =
    useState(false);

  const [page, setPage] =
    useState(1);

  const [selectedUser, setSelectedUser] =
    useState<UserApiResponse | null>(
      null
    );

  const [showEditModal, setShowEditModal] =
    useState(false);

  // ✅ LOAD USERS
  const loadUsers = async () => {
    try {
      setLoading(true);

      const res =
        await fetchUsers({
          search: "",
          page,
          limit: 10,
          sort: "DESC",
        });

      console.log(
        "USERS 👉",
        res
      );

      // ✅ SAFE USERS
      const usersData =
        Array.isArray(
          (
            res as UsersResponse
          )?.users
        )
          ? (
              res as UsersResponse
            ).users
          : [];

      setUsers(usersData);
    } catch (err) {
      console.error(err);

      setUsers([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadUsers();
  }, [page]);

  // ✅ DELETE USER
  const deleteUser =
    async (id: number) => {
      const confirmDelete =
        window.confirm(
          "Are you sure you want to delete this user?"
        );

      if (!confirmDelete)
        return;

      try {
        await deleteUserApi(id);

        setUsers((prev) =>
          prev.filter(
            (u) => u.id !== id
          )
        );

        alert(
          "User deleted successfully ✅"
        );
      } catch (err: any) {
        alert(err.message);
      }
    };

  return (
    <div className="w-full bg-white rounded-2xl shadow overflow-hidden flex flex-col">
      {/* HEADER */}
      <div className="px-6 py-4 border-b border-gray-200 font-semibold text-gray-800">
        User Management
      </div>

      {/* LOADING */}
      {loading && (
        <div className="p-6 text-center text-gray-500">
          Loading users...
        </div>
      )}

      {/* TABLE */}
      {!loading && (
        <div className="flex-1 overflow-auto">
          {/* TABLE HEADER */}
          <div className="grid grid-cols-[260px_150px_150px_120px_150px] bg-gray-50 text-xs uppercase text-gray-500 font-medium border-b border-gray-200">
            <div className="px-6 py-3">
              User
            </div>

            <div className="px-6 py-3">
              Role
            </div>

            <div className="px-6 py-3">
              Phone
            </div>

            <div className="px-6 py-3">
              Status
            </div>

            <div className="px-6 py-3 text-right">
              Actions
            </div>
          </div>

          {/* BODY */}
          {users.map((user) => (
            <div
              key={user.id}
              className="grid grid-cols-[260px_150px_150px_120px_150px] items-center border-b border-gray-200 hover:bg-gray-50 transition"
            >
              {/* USER */}
              <div className="px-6 py-4 flex items-center gap-3">
                <FaUserCircle className="text-2xl text-gray-400" />

                <div>
                  <div className="font-medium text-gray-800">
                    {user.name}
                  </div>

                  <div className="text-xs text-gray-500">
                    {user.email}
                  </div>
                </div>
              </div>

              {/* ROLE */}
              <div className="px-6 py-4">
                <span className="px-3 py-1 text-xs font-bold rounded-full bg-indigo-100 text-indigo-600">
                  {user.role}
                </span>
              </div>

              {/* PHONE */}
              <div className="px-6 py-4 text-gray-600">
                {user.phone ||
                  "-"}
              </div>

              {/* STATUS */}
              <div className="px-6 py-4">
                <span
                  className={`px-3 py-1 text-xs rounded-full font-medium ${
                    user.isActive
                      ? "bg-green-100 text-green-600"
                      : "bg-red-100 text-red-500"
                  }`}
                >
                  {user.isActive
                    ? "Active"
                    : "Inactive"}
                </span>
              </div>

              {/* ACTIONS */}
              <div className="px-6 py-4 flex justify-end gap-2">
                <button
                  onClick={() => {
                    setSelectedUser(
                      user
                    );

                    setShowEditModal(
                      true
                    );
                  }}
                  className="p-2 rounded-lg hover:bg-gray-100"
                >
                  <FaEdit />
                </button>

                <button
                  onClick={() =>
                    deleteUser(
                      user.id
                    )
                  }
                  className="p-2 rounded-lg hover:bg-red-100 text-red-500"
                >
                  <FaTrash />
                </button>
              </div>
            </div>
          ))}

          {/* EMPTY */}
          {users.length ===
            0 && (
            <div className="p-6 text-center text-gray-400">
              No users found
            </div>
          )}
        </div>
      )}

      {/* PAGINATION */}
      <div className="p-4 flex justify-end items-center gap-3 border-t border-gray-200">
        <button
          onClick={() =>
            setPage((p) =>
              Math.max(
                p - 1,
                1
              )
            )
          }
          className="px-3 py-1 border rounded"
        >
          Prev
        </button>

        <span className="text-sm">
          Page {page}
        </span>

        <button
          onClick={() =>
            setPage((p) => p + 1)
          }
          className="px-3 py-1 border rounded"
        >
          Next
        </button>
      </div>

      {/* EDIT MODAL */}
      {showEditModal &&
        selectedUser && (
          <EditUserModal
            user={selectedUser}
            onClose={() => {
              setShowEditModal(
                false
              );

              loadUsers();
            }}
          />
        )}
    </div>
  );
}