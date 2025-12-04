import { useState } from "react";
import Swal from "sweetalert2";

const TransactionForm = ({ onAddTransaction, onRefresh }) => {
  const [type, setType] = useState("expense");
  const [amount, setAmount] = useState("");
  const [date, setDate] = useState(new Date().toISOString().split("T")[0]);
  const [category, setCategory] = useState("");
  const [note, setNote] = useState("");

  const categories = {
    income: ["Lương", "Thưởng"],
    expense: ["Ăn uống", "Đi lại", "Hóa đơn"],
  };

  const handleTypeChange = (newType) => {
    setType(newType);
    setCategory(""); // Reset category when type changes
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Validate amount
    const numAmount = parseFloat(amount);
    if (!numAmount || numAmount <= 0) {
      Swal.fire({
        icon: "warning",
        title: "Cảnh báo!",
        text: "Số tiền phải lớn hơn 0",
        confirmButtonColor: "#f59e0b",
      });
      return;
    }

    // Call the parent function with form data
    onAddTransaction({
      type,
      amount: numAmount,
      date,
      category,
      note,
    });

    // Reset form
    setAmount("");
    setDate(new Date().toISOString().split("T")[0]);
    setCategory("");
    setNote("");
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6 max-w-2xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-800">Thêm giao dịch mới</h2>
        <button
          type="button"
          onClick={onRefresh}
          className="flex items-center gap-2 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-all shadow-md hover:shadow-lg"
        >
          <svg
            className="w-5 h-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
            />
          </svg>
          Làm mới
        </button>
      </div>

      <form onSubmit={handleSubmit}>
        {/* Type Selection */}
        <div className="mb-6">
          <label className="block text-sm font-semibold text-gray-700 mb-3">
            Loại giao dịch
          </label>
          <div className="flex gap-4">
            <button
              type="button"
              onClick={() => handleTypeChange("income")}
              className={`flex-1 py-3.5 px-6 rounded-xl font-bold transition-all ${
                type === "income"
                  ? "bg-gradient-to-r from-emerald-500 to-green-500 text-white shadow-xl scale-105"
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200 border-2 border-gray-200"
              }`}
            >
              💰 Thu
            </button>
            <button
              type="button"
              onClick={() => handleTypeChange("expense")}
              className={`flex-1 py-3.5 px-6 rounded-xl font-bold transition-all ${
                type === "expense"
                  ? "bg-gradient-to-r from-rose-500 to-pink-500 text-white shadow-xl scale-105"
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200 border-2 border-gray-200"
              }`}
            >
              💸 Chi
            </button>
          </div>
        </div>

        {/* Amount Input */}
        <div className="mb-5">
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Số tiền (VNĐ) <span className="text-rose-500">*</span>
          </label>
          <input
            type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="Nhập số tiền"
            className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-rose-400 focus:border-rose-400 outline-none transition-all bg-gray-50 hover:bg-white"
            required
          />
        </div>

        {/* Date Input */}
        <div className="mb-5">
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Ngày <span className="text-rose-500">*</span>
          </label>
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-rose-400 focus:border-rose-400 outline-none transition-all bg-gray-50 hover:bg-white"
            required
          />
        </div>

        {/* Category Dropdown */}
        <div className="mb-5">
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Danh mục <span className="text-rose-500">*</span>
          </label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-rose-400 focus:border-rose-400 outline-none transition-all bg-gray-50 hover:bg-white"
            required
          >
            <option value="">-- Chọn danh mục --</option>
            {categories[type].map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>

        {/* Note Input */}
        <div className="mb-6">
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Ghi chú
          </label>
          <textarea
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="Thêm ghi chú..."
            rows="3"
            className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-rose-400 focus:border-rose-400 outline-none resize-none transition-all bg-gray-50 hover:bg-white"
          />
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className={`w-full py-4 px-6 rounded-xl font-bold text-white transition-all shadow-xl hover:shadow-2xl hover:scale-105 ${
            type === "income"
              ? "bg-gradient-to-r from-emerald-500 to-green-500 hover:from-emerald-600 hover:to-green-600"
              : "bg-gradient-to-r from-rose-500 via-pink-500 to-red-500 hover:from-rose-600 hover:via-pink-600 hover:to-red-600"
          }`}
        >
          ✨ Thêm giao dịch
        </button>
      </form>
    </div>
  );
};

export default TransactionForm;
