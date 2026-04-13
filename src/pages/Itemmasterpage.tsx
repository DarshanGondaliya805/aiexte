import { useState } from "react";
import { motion } from "framer-motion";
import { FaPlus } from "react-icons/fa";
import ItemTable from "../components/items/ItemTable";
import AddItemModal from "../components/items/AddItemModal";
// import AddItemModal from "../components/items/AddItemModal";

export default function ItemsPage() {
  const [open, setOpen] = useState(false);

  return (
    <div className="h-full flex flex-col overflow-hidden">
      
      {/* HEADER (FIXED) */}
      <div className="p-6 pb-4 flex justify-between items-center shrink-0">
        
        {/* Left */}
        <div>
          <h1 className="text-2xl font-bold text-[#265D85]">
            Items
          </h1>
          <p className="text-gray-500 text-sm">
            Manage all items in your system
          </p>
        </div>

        {/* Add Button */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setOpen(true)}
          className="flex items-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-br from-[#265D85] via-[#1e3f5a] to-[#F48120] text-white shadow"
        >
          <FaPlus />
          Add Item
        </motion.button>

      </div>

      {/* TABLE AREA (ONLY SCROLL HERE) */}
      <div className="flex-1 px-6 pb-6 overflow-hidden">
        <ItemTable />
      </div>

      {/* MODAL */}
      {open && <AddItemModal onClose={() => setOpen(false)} />}
    </div>
  );
}