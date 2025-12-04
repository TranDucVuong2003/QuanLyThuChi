import { useMemo } from "react";
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Legend,
  Tooltip,
} from "recharts";

const ExpenseChart = ({ transactions }) => {
  // Group both income and expenses by category
  const chartData = useMemo(() => {
    const income = transactions.filter((t) => t.type === "income");
    const expenses = transactions.filter((t) => t.type === "expense");

    // Group income by category
    const groupedIncome = income.reduce((acc, transaction) => {
      const category = transaction.category;
      if (!acc[category]) {
        acc[category] = 0;
      }
      acc[category] += transaction.amount;
      return acc;
    }, {});

    // Group expenses by category
    const groupedExpenses = expenses.reduce((acc, transaction) => {
      const category = transaction.category;
      if (!acc[category]) {
        acc[category] = 0;
      }
      acc[category] += transaction.amount;
      return acc;
    }, {});

    // Convert to array format for recharts with type
    const incomeData = Object.entries(groupedIncome).map(([name, value]) => ({
      name: name + " (Thu)",
      value,
      type: "income",
      category: name,
    }));

    const expenseData = Object.entries(groupedExpenses).map(
      ([name, value]) => ({
        name: name + " (Chi)",
        value,
        type: "expense",
        category: name,
      })
    );

    return [...incomeData, ...expenseData];
  }, [transactions]);

  // Calculate totals
  const { totalIncome, totalExpense, total } = useMemo(() => {
    const income = chartData
      .filter((item) => item.type === "income")
      .reduce((sum, item) => sum + item.value, 0);
    const expense = chartData
      .filter((item) => item.type === "expense")
      .reduce((sum, item) => sum + item.value, 0);
    return {
      totalIncome: income,
      totalExpense: expense,
      total: income + expense,
    };
  }, [chartData]);

  // Get color based on type and index
  const getColor = (item, index) => {
    if (item.type === "income") {
      // Green shades for income
      const greenColors = [
        "#22c55e", // green-500
        "#10b981", // emerald-500
        "#14b8a6", // teal-500
        "#16a34a", // green-600
        "#059669", // emerald-600
        "#0d9488", // teal-600
      ];
      return greenColors[index % greenColors.length];
    } else {
      // Red/warm shades for expenses
      const redColors = [
        "#ef4444", // red-500
        "#f97316", // orange-500
        "#f59e0b", // amber-500
        "#dc2626", // red-600
        "#ea580c", // orange-600
        "#d97706", // amber-600
      ];
      return redColors[index % redColors.length];
    }
  };

  // Format currency to VND
  const formatCurrency = (amount) => {
    return new Intl.NumberFormat("vi-VN", {
      style: "currency",
      currency: "VND",
    }).format(amount);
  };

  // Custom tooltip
  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      const data = payload[0];
      const isIncome = data.payload.type === "income";
      const totalForType = isIncome ? totalIncome : totalExpense;
      const percentage = ((data.value / totalForType) * 100).toFixed(1);
      const percentageOfAll = ((data.value / total) * 100).toFixed(1);

      return (
        <div className="bg-white p-4 rounded-xl shadow-xl border-2 border-pink-200">
          <p className="font-bold text-gray-800">{data.name}</p>
          <p
            className={`font-bold text-lg ${
              isIncome ? "text-emerald-600" : "text-rose-600"
            }`}
          >
            {formatCurrency(data.value)}
          </p>
          <p className="text-sm text-gray-600">
            {percentage}% của {isIncome ? "tổng thu" : "tổng chi"}
          </p>
          <p className="text-xs text-gray-500">
            {percentageOfAll}% của tổng giao dịch
          </p>
        </div>
      );
    }
    return null;
  };

  // Custom label for pie chart
  const renderCustomLabel = ({
    cx,
    cy,
    midAngle,
    innerRadius,
    outerRadius,
    percent,
  }) => {
    const RADIAN = Math.PI / 180;
    const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
    const x = cx + radius * Math.cos(-midAngle * RADIAN);
    const y = cy + radius * Math.sin(-midAngle * RADIAN);

    if (percent < 0.05) return null; // Don't show label if less than 5%

    return (
      <text
        x={x}
        y={y}
        fill="white"
        textAnchor={x > cx ? "start" : "end"}
        dominantBaseline="central"
        className="font-bold text-sm"
      >
        {`${(percent * 100).toFixed(0)}%`}
      </text>
    );
  };

  return (
    <div className="bg-white rounded-2xl shadow-xl p-8 border border-pink-100">
      <h2 className="text-2xl font-bold bg-gradient-to-r from-rose-600 to-pink-600 bg-clip-text text-transparent mb-6">
        📊 Biểu đồ thu chi theo danh mục
      </h2>

      {chartData.length === 0 ? (
        <div className="text-center py-16">
          <svg
            className="w-20 h-20 text-pink-300 mx-auto mb-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
            />
          </svg>
          <p className="text-gray-500 text-lg">✨ Chưa có dữ liệu giao dịch</p>
        </div>
      ) : (
        <div>
          {/* Chart */}
          <ResponsiveContainer width="100%" height={400}>
            <PieChart>
              <Pie
                data={chartData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={renderCustomLabel}
                outerRadius={120}
                innerRadius={60}
                fill="#8884d8"
                dataKey="value"
                animationBegin={0}
                animationDuration={800}
              >
                {chartData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={getColor(entry, index)} />
                ))}
              </Pie>
              <Tooltip content={<CustomTooltip />} />
              <Legend
                verticalAlign="bottom"
                height={36}
                formatter={(value, entry) => {
                  const percentage = (
                    (entry.payload.value / total) *
                    100
                  ).toFixed(1);
                  return `${value} (${percentage}%)`;
                }}
              />
            </PieChart>
          </ResponsiveContainer>

          {/* Summary Table */}
          <div className="mt-8 border-t-2 border-pink-100 pt-6">
            <h3 className="font-bold text-gray-800 mb-4 text-lg">
              📝 Chi tiết thu chi
            </h3>
            <div className="space-y-3">
              {chartData
                .sort((a, b) => b.value - a.value)
                .map((item, index) => {
                  const percentage = ((item.value / total) * 100).toFixed(1);
                  const isIncome = item.type === "income";
                  return (
                    <div
                      key={index}
                      className="flex items-center justify-between p-4 bg-gradient-to-r from-gray-50 to-pink-50 rounded-xl border-2 border-gray-100 hover:border-pink-200 transition-all"
                    >
                      <div className="flex items-center gap-3">
                        <div
                          className="w-5 h-5 rounded-lg shadow-sm"
                          style={{
                            backgroundColor: getColor(item, index),
                          }}
                        />
                        <span className="font-semibold text-gray-700">
                          {item.name}
                        </span>
                      </div>
                      <div className="text-right">
                        <p
                          className={`font-bold ${
                            isIncome ? "text-emerald-600" : "text-rose-600"
                          }`}
                        >
                          {formatCurrency(item.value)}
                        </p>
                        <p className="text-sm text-gray-500">{percentage}%</p>
                      </div>
                    </div>
                  );
                })}

              {/* Totals */}
              <div className="space-y-3 mt-6">
                <div className="flex items-center justify-between p-4 bg-gradient-to-r from-emerald-50 to-green-50 rounded-xl border-2 border-emerald-200 shadow-md">
                  <span className="font-bold text-gray-800 text-base">💰 Tổng thu</span>
                  <p className="font-bold text-emerald-600 text-xl">
                    {formatCurrency(totalIncome)}
                  </p>
                </div>
                <div className="flex items-center justify-between p-4 bg-gradient-to-r from-rose-50 to-pink-50 rounded-xl border-2 border-rose-200 shadow-md">
                  <span className="font-bold text-gray-800 text-base">💸 Tổng chi</span>
                  <p className="font-bold text-rose-600 text-xl">
                    {formatCurrency(totalExpense)}
                  </p>
                </div>
                <div className="flex items-center justify-between p-4 bg-gradient-to-r from-purple-50 to-indigo-50 rounded-xl border-2 border-purple-200 shadow-md">
                  <span className="font-bold text-gray-800 text-base">💎 Số dư</span>
                  <p
                    className={`font-bold text-xl ${
                      totalIncome - totalExpense >= 0
                        ? "text-purple-600"
                        : "text-orange-600"
                    }`}
                  >
                    {formatCurrency(totalIncome - totalExpense)}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ExpenseChart;
