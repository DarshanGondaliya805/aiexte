// import { TransactionStats } from "../components/transaction/Transactionstat";
import TransactionsTable from "../components/transaction/TransactionTable";


export default function TransactionsPage() {
  return (
    <div className="p-6 space-y-6 bg-gray-50 min-h-screen">
      
      {/* PAGE HEADER */}
      <div>
        <h1 className="text-2xl font-bold text-gray-800">
          My Transactions
        </h1>
        <p className="text-sm text-gray-500">
          View all your payments and history
        </p>
      </div>

      {/* STATS */}
      {/* <TransactionStats /> */}

      {/* TABLE */}
      <TransactionsTable />
    </div>
  );
}