import { useState } from "react";
import { FaEdit, FaTrash, FaSearch, FaKey } from "react-icons/fa";

interface Token {
  id: number;
  name: string;
  email: string;
  token: string;
  created: string;
}

const initialData: Token[] = [
  {
    id: 1,
    name: "Primary Token",
    email: "admin@example.com",
    token: "sk_live_8sdf98sdf98sdf98",
    created: "10 Apr 2026",
  },
];

export default function ApiTokenTable() {
  const [search, setSearch] = useState("");
  const [limit, setLimit] = useState(50);

  const filtered = initialData.filter(
    (t) =>
      t.name.toLowerCase().includes(search.toLowerCase()) ||
      t.email.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="w-full h-full bg-white rounded-2xl shadow  flex flex-col overflow-hidden">
      
      {/* TOP BAR */}
      <div className="p-5 border-b border-gray-200 flex justify-between items-center flex-wrap gap-4">
        
        <div className="flex items-center gap-2 text-sm text-gray-600">
          Show
          <select
            value={limit}
            onChange={(e) => setLimit(Number(e.target.value))}
            className="border border-gray-300 rounded px-2 py-1"
          >
            {[10, 25, 50, 100].map((n) => (
              <option key={n}>{n}</option>
            ))}
          </select>
          entries
        </div>

        {/* Search */}
        <div className="relative">
          <FaSearch className="absolute left-3 top-2.5 text-gray-400 text-xs" />
          <input
            type="text"
            placeholder="Search..."
            className="pl-8 pr-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500/40"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      {/* TABLE */}
      <div className="flex-1 overflow-auto">
        <div className="min-w-[1200px] w-full">

          {/* HEADER */}
          <div className="grid grid-cols-[80px_200px_220px_300px_180px_140px]
                          bg-gray-50 text-gray-500 text-xs uppercase sticky top-0 z-10 border-b font-medium whitespace-nowrap border-gray-200">
            
            <div className="px-4 py-3">Id</div>
            <div className="px-4 py-3">Name</div>
            <div className="px-4 py-3">Email</div>
            <div className="px-4 py-3">Token</div>
            <div className="px-4 py-3">Created</div>
            <div className="px-4 py-3 text-right">Actions</div>
          </div>

          {/* BODY */}
          {filtered.slice(0, limit).map((t) => (
            <div
              key={t.id}
              className="grid grid-cols-[80px_200px_220px_300px_180px_140px]
                         items-center border-b border-gray-200 hover:bg-gray-50"
            >
              
              <div className="px-4 py-4">{t.id}</div>

              <div className="px-4 py-4 font-medium whitespace-nowrap">
                {t.name}
              </div>

              <div className="px-4 py-4 text-gray-500 whitespace-nowrap">
                {t.email}
              </div>

              {/* TOKEN */}
              <div className="px-4 py-4 flex items-center gap-2 text-gray-600 truncate">
                <FaKey className="text-xs text-gray-400" />
                {t.token}
              </div>

              <div className="px-4 py-4 text-gray-500 whitespace-nowrap">
                {t.created}
              </div>

              <div className="px-4 py-4 flex justify-end gap-2">
                <button className="p-2 hover:bg-gray-100 rounded">
                  <FaEdit />
                </button>
                <button className="p-2 hover:bg-red-100 text-red-500 rounded">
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