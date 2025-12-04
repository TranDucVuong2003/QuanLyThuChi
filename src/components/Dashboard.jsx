import { useMemo } from "react";

const Dashboard = ({ transactions }) => {
  // Calculate totals
  const { totalIncome, totalExpense, balance } = useMemo(() => {
    const income = transactions
      .filter((t) => t.type === "income")
      .reduce((sum, t) => sum + t.amount, 0);

    const expense = transactions
      .filter((t) => t.type === "expense")
      .reduce((sum, t) => sum + t.amount, 0);

    return {
      totalIncome: income,
      totalExpense: expense,
      balance: income - expense,
    };
  }, [transactions]);

  // Format currency to VND
  const formatCurrency = (amount) => {
    return new Intl.NumberFormat("vi-VN", {
      style: "currency",
      currency: "VND",
    }).format(amount);
  };

  // Format date
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return new Intl.DateTimeFormat("vi-VN", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
    }).format(date);
  };

  return (
    <div className="max-w-6xl mx-auto p-6">
      <h1 className="text-3xl font-bold bg-gradient-to-r from-rose-600 to-pink-600 bg-clip-text text-transparent mb-8">
        📊 Dashboard - Quản lý thu chi
      </h1>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {/* Total Income Card */}
        <div className="bg-gradient-to-br from-emerald-50 to-green-50 rounded-2xl shadow-lg hover:shadow-xl transition-all p-6 border-2 border-emerald-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 font-semibold mb-1">💰 Tổng thu</p>
              <p className="text-2xl font-bold text-emerald-600">
                {formatCurrency(totalIncome)}
              </p>
            </div>
            <div className="bg-gradient-to-br from-emerald-500 to-green-500 rounded-2xl p-3 shadow-lg">
              <svg
                className="w-8 h-8 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M12 4v16m8-8H4"
                />
              </svg>
            </div>
          </div>
        </div>

        {/* Total Expense Card */}
        <div className="bg-gradient-to-br from-rose-50 to-pink-50 rounded-2xl shadow-lg hover:shadow-xl transition-all p-6 border-2 border-rose-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 font-semibold mb-1">💸 Tổng chi</p>
              <p className="text-2xl font-bold text-rose-600">
                {formatCurrency(totalExpense)}
              </p>
            </div>
            <div className="bg-gradient-to-br from-rose-500 to-pink-500 rounded-2xl p-3 shadow-lg">
              <svg
                className="w-8 h-8 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M20 12H4"
                />
              </svg>
            </div>
          </div>
        </div>

        {/* Balance Card */}
        <div
          className={`bg-gradient-to-br ${
            balance >= 0
              ? "from-purple-50 to-indigo-50 border-purple-200"
              : "from-orange-50 to-amber-50 border-orange-200"
          } rounded-2xl shadow-lg hover:shadow-xl transition-all p-6 border-2`}
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 font-semibold mb-1">💎 Số dư</p>
              <p
                className={`text-2xl font-bold ${
                  balance >= 0 ? "text-purple-600" : "text-orange-600"
                }`}
              >
                {formatCurrency(balance)}
              </p>
            </div>
            <div
              className={`${
                balance >= 0 ? "bg-gradient-to-br from-purple-500 to-indigo-500" : "bg-gradient-to-br from-orange-500 to-amber-500"
              } rounded-2xl p-3 shadow-lg`}
            >
              <svg
                className="w-8 h-8 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            </div>
          </div>
        </div>
      </div>

      {/* Transactions List */}
      <div className="bg-white rounded-2xl shadow-xl p-6 border border-pink-100">
        <h2 className="text-2xl font-bold bg-gradient-to-r from-rose-600 to-pink-600 bg-clip-text text-transparent mb-6">
          📋 Danh sách giao dịch
        </h2>

        {transactions.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">✨ Chưa có giao dịch nào</p>
          </div>
        ) : (
          <div className="space-y-3">
            {transactions.map((transaction, index) => (
              <div
                key={transaction.id || index}
                className="flex items-center justify-between p-5 bg-gradient-to-r from-gray-50 to-pink-50 rounded-xl hover:shadow-lg transition-all border-2 border-gray-100 hover:border-pink-200"
              >
                {/* Left side - Category and Note */}
                <div className="flex items-center gap-4 flex-1">
                  <div
                    className={`w-14 h-14 rounded-2xl flex items-center justify-center shadow-md ${
                      transaction.type === "income"
                        ? "bg-gradient-to-br from-emerald-100 to-green-100"
                        : "bg-gradient-to-br from-rose-100 to-pink-100"
                    }`}
                  >
                    {transaction.type === "income" ? (
                      <svg
                        className="w-7 h-7 text-emerald-600"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2.5"
                          d="M7 11l5-5m0 0l5 5m-5-5v12"
                        />
                      </svg>
                    ) : (
                      <svg
                        className="w-7 h-7 text-rose-600"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2.5"
                          d="M17 13l-5 5m0 0l-5-5m5 5V6"
                        />
                      </svg>
                    )}
                  </div>

                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-gray-800">
                        {transaction.category}
                      </span>
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-bold shadow-sm ${
                          transaction.type === "income"
                            ? "bg-gradient-to-r from-emerald-100 to-green-100 text-emerald-700"
                            : "bg-gradient-to-r from-rose-100 to-pink-100 text-rose-700"
                        }`}
                      >
                        {transaction.type === "income" ? "💰 Thu" : "💸 Chi"}
                      </span>
                    </div>
                    {transaction.note && (
                      <p className="text-sm text-gray-600 mt-1">
                        {transaction.note}
                      </p>
                    )}
                    <p className="text-xs text-gray-500 mt-1">
                      {formatDate(transaction.date)}
                    </p>
                  </div>
                </div>

                {/* Right side - Amount */}
                <div className="text-right">
                  <p
                    className={`text-xl font-bold ${
                      transaction.type === "income"
                        ? "text-emerald-600"
                        : "text-rose-600"
                    }`}
                  >
                    {transaction.type === "income" ? "+" : "-"}{" "}
                    {formatCurrency(transaction.amount)}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
