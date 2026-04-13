import { useState } from "react";
import { FaEdit, FaTrash, FaSearch } from "react-icons/fa";

interface Item {
  id: number;
  key: string;
  name: string;
  ip: string;
  redirect: string;
  created: string;
}

const initialData: Item[] = [
  {
    id: 6,
    key: "60c882b84f8adccd0b37",
    name: "Confirmation",
    ip: "162.214.81.25,103.159.46.210,0.0.0.0",
    redirect: "http://confirmation.aiextensive.com/login",
    created: "09-06-2022 04:28 AM",
  },
  {
    id: 7,
    key: "0ab49e9b1058377c81e9",
    name: "Data Mapping (Column Mapping/Parser)",
    ip: "194.163.165.59,194.233.69.175,0.0.0.0",
    redirect: "https://datamapping.aiextensive.com/",
    created: "23-01-2023 02:35 PM",
  },
  {
    id: 8,
    key: "2d3f52f439dc548dd7b0",
    name: "Ledger Reconciliation",
    ip: "162.214.81.25,103.159.46.210,0.0.0.0",
    redirect: "http://reconciliation.aiextensive.com/login",
    created: "27-01-2023 11:36 AM",
  },
  {
    id: 11,
    key: "884294c732643795c2fe",
    name: "EcomBi",
    ip: "https://ecombi.in/",
    redirect: "https://ecombi.in/",
    created: "10-02-2023 11:59 AM",
  },
  {
    id: 12,
    key: "d4ac1240011ac42a430e",
    name: "Master Data Management (MDM)",
    ip: "https://www.aiextensive.com/",
    redirect: "https://www.aiextensive.com/",
    created: "18-03-2023 05:04 PM",
  },
];

export default function ItemTable() {
  const [search, setSearch] = useState("");
  const [limit, setLimit] = useState(50);

  const filtered = initialData.filter(
    (item) =>
      item.name.toLowerCase().includes(search.toLowerCase()) ||
      item.key.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="w-full h-full bg-white rounded-2xl shadow   overflow-hidden flex flex-col">
      
      {/* TOP BAR */}
      <div className="p-5 border-b border-gray-200 flex justify-between items-center gap-4 flex-wrap">
        
        {/* Show entries */}
        <div className="flex items-center gap-2 text-sm text-gray-600">
          Show
          <select
            value={limit}
            onChange={(e) => setLimit(Number(e.target.value))}
            className="border rounded px-2 py-1 text-sm"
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
            className="pl-8 pr-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/40"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      {/* TABLE SCROLL */}
      <div className="flex-1 overflow-auto">
        
        <div className="min-w-[1450px]">

          {/* HEADER */}
          <div className="grid grid-cols-[80px_220px_260px_280px_280px_180px_140px]
                          bg-gray-50 text-gray-500 text-xs uppercase sticky top-0 z-10 border-b font-medium whitespace-nowrap border-gray-200">

            <div className="px-4 py-3 whitespace-nowrap">Id</div>
            <div className="px-4 py-3 whitespace-nowrap">Item Key</div>
            <div className="px-4 py-3 whitespace-nowrap">Name</div>
            <div className="px-4 py-3 whitespace-nowrap">Allowed IP</div>
            <div className="px-4 py-3 whitespace-nowrap">Redirect URL</div>
            <div className="px-4 py-3 whitespace-nowrap">Created</div>
            <div className="px-4 py-3 text-right whitespace-nowrap">Actions</div>
          </div>

          {/* BODY */}
          {filtered.slice(0, limit).map((item) => (
            <div
              key={item.id}
              className="grid grid-cols-[80px_220px_260px_280px_280px_180px_140px]
                         items-center border-b border-gray-200 hover:bg-gray-50 transition"
            >
              
              <div className="px-4 py-4">{item.id}</div>

              <div className="px-4 py-4 font-medium text-gray-700 whitespace-nowrap">
                {item.key}
              </div>

              <div className="px-4 py-4 ">
                {item.name}
              </div>

              <div className="px-4 py-4 text-gray-500 truncate">
                {item.ip}
              </div>

              <div className="px-4 py-4 text-blue-600 truncate">
                {item.redirect}
              </div>

              <div className="px-4 py-4 text-gray-500 whitespace-nowrap">
                {item.created}
              </div>

              <div className="px-4 py-4 flex justify-end gap-2">
                <button className="p-2 rounded hover:bg-gray-100">
                  <FaEdit />
                </button>
                <button className="p-2 rounded hover:bg-red-100 text-red-500">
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