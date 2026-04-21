import { useEffect, useState } from "react";
import { FaSearch } from "react-icons/fa";
import { listTransactions } from "../../data/transactionsService";

export default function TransactionsTable() {
  const [transactions, setTransactions] = useState<any[]>([]);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);

  const loadTransactions = async () => {
    try {
      const res = await listTransactions({
        page,
        limit,
        search,
        status,
      });

      setTransactions(res.transactions);
    } catch (err) {
      console.error("Failed to load transactions", err);
    }
  };

  useEffect(() => {
    loadTransactions();
  }, [page, limit, search, status]);

  return (
    <div className="w-full h-full bg-white rounded-2xl shadow border border-gray-100 flex flex-col">
      
      {/* TOP BAR */}
      <div className="p-5 border-b border-gray-200 shadow flex justify-between items-center flex-wrap gap-3">
        
        {/* Search */}
        <div className="relative">
          <FaSearch className="absolute left-3 top-3 text-gray-400 text-xs" />
          <input
            type="text"
            placeholder="Search payment/order..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9 pr-3 py-2.5 shadow rounded-xl text-sm"
          />
        </div>

        {/* Filter */}
        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          className="px-3 py-2 shadow rounded-xl text-sm"
        >
          <option value="">All</option>
          <option value="success">Success</option>
          <option value="failed">Failed</option>
          <option value="refunded">Refunded</option>
        </select>

        {/* Limit */}
        <select
          value={limit}
          onChange={(e) => setLimit(Number(e.target.value))}
          className="px-3 py-2 shadow rounded-xl text-sm"
        >
          {[10, 25, 50].map((n) => (
            <option key={n}>{n}</option>
          ))}
        </select>
      </div>

      {/* TABLE */}
      <div className="overflow-auto">
        <div className="min-w-[1200px]">

          {/* HEADER */}
          <div className="grid grid-cols-[80px_200px_160px_120px_140px_180px_200px] bg-gray-50 text-xs font-semibold text-gray-500 border-b border-gray-200 uppercase sticky top-0 z-10">
            <div className="p-3">ID</div>
            <div className="p-3">Plan</div>
            <div className="p-3">Payment ID</div>
            <div className="p-3">Amount</div>
            <div className="p-3">Status</div>
            <div className="p-3">Method</div>
            <div className="p-3">Date</div>
          </div>

          {/* BODY */}
          {transactions.map((t) => (
            <div
              key={t.id}
              className="grid grid-cols-[80px_200px_160px_120px_140px_180px_200px] border-b border-gray-200 hover:bg-gray-50"
            >
              <div className="p-3 font-medium">{t.id}</div>

              <div className="p-3">
                <div className="font-semibold">{t.order?.plan?.title}</div>
                <div className="text-xs text-gray-400">
                  {t.order?.plan?.category}
                </div>
              </div>

              <div className="p-3 text-sm">{t.razorpayPaymentId}</div>

              <div className="p-3 font-semibold text-[#265D85]">
                ₹{t.amount}
              </div>

              <div className="p-3">
                <span
                  className={`px-3 py-1 rounded-full text-xs font-semibold ${
                    t.status === "success"
                      ? "bg-green-100 text-green-600"
                      : t.status === "failed"
                      ? "bg-red-100 text-red-500"
                      : "bg-yellow-100 text-yellow-600"
                  }`}
                >
                  {t.status}
                </span>
              </div>

              <div className="p-3 text-sm">{t.paymentMethod}</div>

              <div className="p-3 text-sm text-gray-500">
                {new Date(t.createdAt).toLocaleString()}
              </div>
            </div>
          ))}

          {transactions.length === 0 && (
            <div className="p-10 text-center text-gray-500">
              No transactions found
            </div>
          )}
        </div>
      </div>

      {/* PAGINATION */}
      <div className="p-4 flex justify-between items-center">
        <button
          disabled={page === 1}
          onClick={() => setPage(page - 1)}
          className="px-4 py-2 shadow rounded"
        >
          Prev
        </button>

        <span className="text-sm text-gray-500">Page {page}</span>

        <button
          onClick={() => setPage(page + 1)}
          className="px-4 py-2 shadow rounded"
        >
          Next
        </button>
      </div>
    </div>
  );
}