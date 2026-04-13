import { useState } from "react";
import { motion } from "framer-motion";
import { FaPlus } from "react-icons/fa";
import UserTable from "../components/user/UserTable";
import AddUserModal from "../components/user/AddUserModal";

export default function UsersPage() {
  const [open, setOpen] = useState(false);

  return (
    <div className="h-full flex flex-col overflow-hidden">
      
      {/* HEADER (FIXED) */}
      <div className="p-6 pb-4 flex justify-between items-center shrink-0">
        <div>
          <h1 className="text-2xl font-bold text-[#265D85]">Users</h1>
          <p className="text-gray-500 text-sm">
            Manage all users in your system
          </p>
        </div>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setOpen(true)}
          className="flex items-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-r from-orange-400 to-[#265D85] text-white shadow"
        >
          <FaPlus />
          Add User
        </motion.button>
      </div>

      {/* TABLE AREA (SCROLL ONLY HERE) */}
      <div className="flex-1 px-6 pb-6 overflow-hidden">
        <UserTable />
      </div>

      {/* MODAL */}
      {open && <AddUserModal onClose={() => setOpen(false)} />}
    </div>
  );
}