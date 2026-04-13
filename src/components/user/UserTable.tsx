import {
  FaEdit,
  FaTrash,
  FaUserCircle,
  FaBuilding,
  FaEnvelope,
} from "react-icons/fa";
import { useState } from "react";

interface User {
  id: number;
  company: string;
  name: string;
  email: string;
  role: string;
  status: "Active" | "Inactive";
  created: string;
  lastLogin: string;
}

const initialUsers: User[] = [
  {
    id: 1,
    company: "Google",
    name: "John Doe",
    email: "john@example.com",
    role: "Admin",
    status: "Active",
    created: "12 Mar 2024",
    lastLogin: "10 Apr 2026",
  },
  {
    id: 2,
    company: "Meta",
    name: "Jane Smith",
    email: "jane@example.com",
    role: "Editor",
    status: "Inactive",
    created: "05 Jan 2024",
    lastLogin: "02 Apr 2026",
  },
  {
    id: 3,
    company: "Amazon",
    name: "Robert Fox",
    email: "robert@example.com",
    role: "User",
    status: "Active",
    created: "20 Feb 2024",
    lastLogin: "12 Apr 2026",
  },
];

export default function UserTable() {
  const [users, setUsers] = useState(initialUsers);

  const toggleStatus = (id: number) => {
    setUsers((prev) =>
      prev.map((u) =>
        u.id === id
          ? { ...u, status: u.status === "Active" ? "Inactive" : "Active" }
          : u
      )
    );
  };

  const deleteUser = (id: number) => {
    setUsers((prev) => prev.filter((u) => u.id !== id));
  };

  return (
    <div className="w-full h-full bg-white rounded-2xl shadow  overflow-hidden flex flex-col">

      {/* HEADER */}
      <div className="px-6 py-4 border-b border-gray-400 font-semibold text-gray-800">
        User Management
      </div>

      {/* SCROLL AREA */}
      <div className="flex-1 overflow-auto">

        {/* FORCE WIDTH */}
        <div className="min-w-[1450px]">

          {/* TABLE HEADER */}
          <div className="grid grid-cols-[180px_220px_260px_140px_160px_160px_140px_200px]
                          bg-gray-50 text-gray-500 text-xs uppercase tracking-wider
                          sticky top-0 z-10 border-b font-medium whitespace-nowrap border-gray-200">

            <div className="px-6 py-3 whitespace-nowrap">Company</div>
            <div className="px-6 py-3 whitespace-nowrap">User</div>
            <div className="px-6 py-3 whitespace-nowrap">Email</div>
            <div className="px-6 py-3 whitespace-nowrap">Role</div>
            <div className="px-6 py-3 whitespace-nowrap">Created</div>
            <div className="px-6 py-3 whitespace-nowrap">Last Login</div>
            <div className="px-6 py-3 whitespace-nowrap">Status</div>
            <div className="px-6 py-3  whitespace-nowrap">Actions</div>
          </div>

          {/* TABLE BODY */}
          {users.map((user) => (
            <div
              key={user.id}
              className="grid grid-cols-[180px_220px_260px_140px_160px_160px_140px_200px]
                         items-center border-b border-gray-200 hover:bg-gray-50 transition"
            >
              
              {/* COMPANY */}
              <div className="px-6 py-4 flex items-center gap-2 whitespace-nowrap">
                <FaBuilding className="text-gray-400" />
                <span className="font-medium text-gray-800">
                  {user.company}
                </span>
              </div>

              {/* USER */}
              <div className="px-6 py-4 flex items-center gap-3 whitespace-nowrap">
                <FaUserCircle className="text-2xl text-gray-400" />
                <span className="font-medium">{user.name}</span>
              </div>

              {/* EMAIL */}
              <div className="px-6 py-4 flex items-center gap-2 text-gray-500 whitespace-nowrap">
                <FaEnvelope className="text-xs" />
                {user.email}
              </div>

              {/* ROLE */}
              <div className="px-6 py-4 whitespace-nowrap">
                <span className="px-3 py-1 text-xs rounded-full bg-indigo-50 text-indigo-600 font-medium">
                  {user.role}
                </span>
              </div>

              {/* CREATED */}
              <div className="px-6 py-4 text-gray-500 whitespace-nowrap">
                {user.created}
              </div>

              {/* LAST LOGIN */}
              <div className="px-6 py-4 text-gray-500 whitespace-nowrap">
                {user.lastLogin}
              </div>

              {/* STATUS */}
              <div className="px-6 py-4 whitespace-nowrap">
                <span
                  className={`px-3 py-1 text-xs rounded-full font-medium ${
                    user.status === "Active"
                      ? "bg-green-100 text-green-600"
                      : "bg-red-100 text-red-500"
                  }`}
                >
                  {user.status}
                </span>
              </div>

              {/* ACTIONS */}
              <div className="px-6 py-4 flex justify-end items-center gap-2 whitespace-nowrap">
                
                <button
                  onClick={() => toggleStatus(user.id)}
                  className="text-xs px-3 py-1 rounded-lg bg-blue-50 text-blue-600 hover:bg-blue-100"
                >
                  {user.status === "Active" ? "Deactivate" : "Activate"}
                </button>

                <button className="p-2 rounded-lg hover:bg-gray-100">
                  <FaEdit />
                </button>

                <button
                  onClick={() => deleteUser(user.id)}
                  className="p-2 rounded-lg hover:bg-red-100 text-red-500"
                >
                  <FaTrash />
                </button>

              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}