import { useEffect, useState } from "react";
import { getTransactionStats } from "../../data/transactionsService";

export function TransactionStats() {
  const [stats, setStats] = useState<any>(null);

  useEffect(() => {
    getTransactionStats().then(setStats);
  }, []);

  if (!stats) return null;

  return (
    <div className="grid grid-cols-3 gap-4 mb-6">
      <div className="p-4 bg-white rounded-xl shadow">
        <p className="text-sm text-gray-500">Total Spent</p>
        <h2 className="text-xl font-bold text-[#265D85]">
          ₹{stats.summary.totalSpent}
        </h2>
      </div>

      <div className="p-4 bg-white rounded-xl shadow">
        <p className="text-sm text-gray-500">Transactions</p>
        <h2 className="text-xl font-bold">
          {stats.summary.totalTransactions}
        </h2>
      </div>
    </div>
  );
}