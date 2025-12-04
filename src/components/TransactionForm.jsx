import { useState } from "react";
import Swal from "sweetalert2";

const TransactionForm = ({ onAddTransaction }) => {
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
      <h2 className="text-2xl font-bold mb-6 text-gray-800">
        Thêm giao dịch mới
      </h2>

      <form onSubmit={handleSubmit}>
        {/* Type Selection */}
        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Loại giao dịch
          </label>
          <div className="flex gap-4">
            <button
              type="button"
              onClick={() => handleTypeChange("income")}
              className={`flex-1 py-3 px-6 rounded-lg font-semibold transition-all ${
                type === "income"
                  ? "bg-green-500 text-white shadow-lg"
                  : "bg-gray-200 text-gray-700 hover:bg-gray-300"
              }`}
            >
              Thu
            </button>
            <button
              type="button"
              onClick={() => handleTypeChange("expense")}
              className={`flex-1 py-3 px-6 rounded-lg font-semibold transition-all ${
                type === "expense"
                  ? "bg-red-500 text-white shadow-lg"
                  : "bg-gray-200 text-gray-700 hover:bg-gray-300"
              }`}
            >
              Chi
            </button>
          </div>
        </div>

        {/* Amount Input */}
        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Số tiền (VNĐ) <span className="text-red-500">*</span>
          </label>
          <input
            type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="Nhập số tiền"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
            required
          />
        </div>

        {/* Date Input */}
        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Ngày <span className="text-red-500">*</span>
          </label>
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
            required
          />
        </div>

        {/* Category Dropdown */}
        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Danh mục <span className="text-red-500">*</span>
          </label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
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
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Ghi chú
          </label>
          <textarea
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="Thêm ghi chú..."
            rows="3"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none resize-none"
          />
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className={`w-full py-3 px-6 rounded-lg font-semibold text-white transition-all ${
            type === "income"
              ? "bg-green-500 hover:bg-green-600"
              : "bg-red-500 hover:bg-red-600"
          } shadow-lg hover:shadow-xl`}
        >
          Thêm giao dịch
        </button>
      </form>
    </div>
  );
};

export default TransactionForm;
