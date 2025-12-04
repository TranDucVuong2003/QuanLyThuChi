import { useState, useEffect } from "react";
import { supabase } from "./supabase";
import TransactionForm from "./components/TransactionForm";
import Dashboard from "./components/Dashboard";
import ExpenseChart from "./components/ExpenseChart";
import Swal from "sweetalert2";

function App() {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch transactions from Supabase
  useEffect(() => {
    fetchTransactions();
  }, []);

  const fetchTransactions = async () => {
    try {
      setLoading(true);
      const { data, error } = await supabase
        .from("transactions")
        .select("*")
        .order("date", { ascending: false });

      if (error) throw error;
      setTransactions(data || []);
    } catch (error) {
      console.error("Error fetching transactions:", error.message);
      Swal.fire({
        icon: "error",
        title: "Lỗi!",
        text: "Lỗi khi tải dữ liệu: " + error.message,
        confirmButtonColor: "#ef4444",
      });
    } finally {
      setLoading(false);
    }
  };

  // Add new transaction
  const handleAddTransaction = async (newTransaction) => {
    try {
      const { data, error } = await supabase
        .from("transactions")
        .insert([newTransaction])
        .select();

      if (error) throw error;

      // Update local state
      setTransactions([data[0], ...transactions]);
      Swal.fire({
        icon: "success",
        title: "Thành công!",
        text: "Thêm giao dịch thành công!",
        timer: 2000,
        showConfirmButton: false,
      });
    } catch (error) {
      console.error("Error adding transaction:", error.message);
      Swal.fire({
        icon: "error",
        title: "Lỗi!",
        text: "Lỗi khi thêm giao dịch: " + error.message,
        confirmButtonColor: "#ef4444",
      });
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-pink-50 via-rose-50 to-red-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-rose-500 mx-auto mb-4"></div>
          <p className="text-gray-700 font-semibold">Đang tải dữ liệu...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-rose-50 to-red-50 py-8">
      <div className="container mx-auto px-4">
        {/* Header */}
        <header className="text-center mb-8">
          <h1 className="text-5xl font-extrabold bg-gradient-to-r from-rose-600 via-pink-600 to-red-600 bg-clip-text text-transparent mb-3">
            💰 Quản lý Thu Chi
          </h1>
          <p className="text-gray-600 text-lg">Theo dõi tài chính cá nhân của bạn một cách thông minh</p>
        </header>

        {/* Transaction Form */}
        <div className="mb-8">
          <TransactionForm
            onAddTransaction={handleAddTransaction}
            onRefresh={fetchTransactions}
          />
        </div>

        {/* Dashboard */}
        <div className="mb-8">
          <Dashboard transactions={transactions} />
        </div>

        {/* Expense Chart */}
        <div className="mb-8">
          <ExpenseChart transactions={transactions} />
        </div>
      </div>
    </div>
  );
}

export default App;
