import { useState } from "react";
import { motion } from "framer-motion";
import { FaPlus } from "react-icons/fa";
import ApiTokenTable from "../components/apitoken/ApiTokenTable";
import CreateApiTokenModal from "../components/apitoken/CreateApiTokenModal";


export default function ApiTokensPage() {
  const [open, setOpen] = useState(false);

  return (
    <div className="h-full flex flex-col overflow-hidden">
      
      {/* HEADER */}
      <div className="p-6 flex justify-between items-center shrink-0">
        <div>
          <h1 className="text-2xl font-bold text-[#265D85]">
            API Tokens
          </h1>
          <p className="text-gray-500 text-sm">
            Manage your API access tokens
          </p>
        </div>

        <motion.button
          whileTap={{ scale: 0.95 }}
          whileHover={{ scale: 1.05 }}
          onClick={() => setOpen(true)}
          className="flex items-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-r from-orange-400 to-[#265D85] text-white"
        >
          <FaPlus />
          Create Token
        </motion.button>
      </div>

      {/* TABLE */}
      <div className="flex-1 px-6 pb-6 overflow-hidden">
        <ApiTokenTable />
      </div>

      {/* MODAL */}
      {open && (
        <CreateApiTokenModal onClose={() => setOpen(false)} />
      )}
    </div>
  );
}