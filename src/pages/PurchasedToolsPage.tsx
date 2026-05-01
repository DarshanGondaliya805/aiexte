// src/pages/PurchasedToolsPage.tsx

import PurchasedToolsTable from "../components/tools/PurchasedToolsTable";

export default function PurchasedToolsPage() {
  return (
    <div className="p-6 space-y-6 bg-gray-50 min-h-screen">
      {/* PAGE HEADER */}
      <div>
        <h1 className="text-2xl font-bold text-gray-800">
          Purchased Tools
        </h1>

        <p className="text-sm text-gray-500">
          View all purchased AI tools and user purchases
        </p>
      </div>

      {/* TABLE */}
      <PurchasedToolsTable />
    </div>
  );
}