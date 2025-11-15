"use client";

import { useState } from "react";

export default function Expenditure() {
  const [activeTab, setActiveTab] = useState<"capex" | "opex">("capex");

  const capexData = [
    { id: 1, project: "IT Infrastructure Upgrade", category: "Technology", amount: 2500000, status: "Approved", date: "2025-01-15" },
    { id: 2, project: "Building Renovation", category: "Facilities", amount: 5000000, status: "In Progress", date: "2025-02-01" },
    { id: 3, project: "Manufacturing Equipment", category: "Production", amount: 3750000, status: "Pending", date: "2025-03-10" },
    { id: 4, project: "Vehicle Fleet Expansion", category: "Transport", amount: 1200000, status: "Approved", date: "2025-01-20" },
  ];

  const opexData = [
    { id: 1, expense: "Office Supplies", category: "Administrative", amount: 45000, status: "Recurring", date: "2025-01-01" },
    { id: 2, expense: "Utility Bills", category: "Facilities", amount: 125000, status: "Recurring", date: "2025-01-01" },
    { id: 3, expense: "Software Licenses", category: "Technology", amount: 85000, status: "Annual", date: "2025-01-15" },
    { id: 4, expense: "Maintenance Services", category: "Operations", amount: 95000, status: "Recurring", date: "2025-01-01" },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Approved":
        return "bg-green-100 text-green-800";
      case "In Progress":
        return "bg-blue-100 text-blue-800";
      case "Pending":
        return "bg-yellow-100 text-yellow-800";
      case "Recurring":
        return "bg-purple-100 text-purple-800";
      case "Annual":
        return "bg-indigo-100 text-indigo-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(amount);
  };

  return (
    <div className="p-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-800 mb-2">
            Capex/Opex Expenditure
          </h1>
          <p className="text-slate-600">
            Track and manage capital and operational expenditures
          </p>
        </div>

        <div className="bg-white border border-slate-200 rounded-lg shadow-sm">
          <div className="border-b border-slate-200">
            <div className="flex">
              <button
                onClick={() => setActiveTab("capex")}
                className={`px-6 py-4 font-medium transition-colors ${
                  activeTab === "capex"
                    ? "border-b-2 border-slate-700 text-slate-800"
                    : "text-slate-600 hover:text-slate-800"
                }`}
              >
                Capital Expenditure (Capex)
              </button>
              <button
                onClick={() => setActiveTab("opex")}
                className={`px-6 py-4 font-medium transition-colors ${
                  activeTab === "opex"
                    ? "border-b-2 border-slate-700 text-slate-800"
                    : "text-slate-600 hover:text-slate-800"
                }`}
              >
                Operational Expenditure (Opex)
              </button>
            </div>
          </div>

          <div className="p-6">
            {activeTab === "capex" ? (
              <div>
                <div className="mb-6 grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="bg-slate-50 p-4 rounded-lg border border-slate-200">
                    <p className="text-sm text-slate-600 mb-1">Total Capex Budget</p>
                    <p className="text-2xl font-bold text-slate-800">{formatCurrency(15000000)}</p>
                  </div>
                  <div className="bg-slate-50 p-4 rounded-lg border border-slate-200">
                    <p className="text-sm text-slate-600 mb-1">Allocated</p>
                    <p className="text-2xl font-bold text-slate-800">{formatCurrency(12450000)}</p>
                  </div>
                  <div className="bg-slate-50 p-4 rounded-lg border border-slate-200">
                    <p className="text-sm text-slate-600 mb-1">Remaining</p>
                    <p className="text-2xl font-bold text-green-600">{formatCurrency(2550000)}</p>
                  </div>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-slate-50 border-y border-slate-200">
                      <tr>
                        <th className="px-4 py-3 text-left text-sm font-semibold text-slate-700">Project</th>
                        <th className="px-4 py-3 text-left text-sm font-semibold text-slate-700">Category</th>
                        <th className="px-4 py-3 text-left text-sm font-semibold text-slate-700">Amount</th>
                        <th className="px-4 py-3 text-left text-sm font-semibold text-slate-700">Status</th>
                        <th className="px-4 py-3 text-left text-sm font-semibold text-slate-700">Date</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200">
                      {capexData.map((item) => (
                        <tr key={item.id} className="hover:bg-slate-50">
                          <td className="px-4 py-3 text-sm text-slate-800">{item.project}</td>
                          <td className="px-4 py-3 text-sm text-slate-600">{item.category}</td>
                          <td className="px-4 py-3 text-sm font-medium text-slate-800">
                            {formatCurrency(item.amount)}
                          </td>
                          <td className="px-4 py-3">
                            <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(item.status)}`}>
                              {item.status}
                            </span>
                          </td>
                          <td className="px-4 py-3 text-sm text-slate-600">{item.date}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            ) : (
              <div>
                <div className="mb-6 grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="bg-slate-50 p-4 rounded-lg border border-slate-200">
                    <p className="text-sm text-slate-600 mb-1">Monthly Opex Budget</p>
                    <p className="text-2xl font-bold text-slate-800">{formatCurrency(500000)}</p>
                  </div>
                  <div className="bg-slate-50 p-4 rounded-lg border border-slate-200">
                    <p className="text-sm text-slate-600 mb-1">Current Month Spent</p>
                    <p className="text-2xl font-bold text-slate-800">{formatCurrency(350000)}</p>
                  </div>
                  <div className="bg-slate-50 p-4 rounded-lg border border-slate-200">
                    <p className="text-sm text-slate-600 mb-1">Remaining</p>
                    <p className="text-2xl font-bold text-green-600">{formatCurrency(150000)}</p>
                  </div>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-slate-50 border-y border-slate-200">
                      <tr>
                        <th className="px-4 py-3 text-left text-sm font-semibold text-slate-700">Expense</th>
                        <th className="px-4 py-3 text-left text-sm font-semibold text-slate-700">Category</th>
                        <th className="px-4 py-3 text-left text-sm font-semibold text-slate-700">Amount</th>
                        <th className="px-4 py-3 text-left text-sm font-semibold text-slate-700">Status</th>
                        <th className="px-4 py-3 text-left text-sm font-semibold text-slate-700">Date</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200">
                      {opexData.map((item) => (
                        <tr key={item.id} className="hover:bg-slate-50">
                          <td className="px-4 py-3 text-sm text-slate-800">{item.expense}</td>
                          <td className="px-4 py-3 text-sm text-slate-600">{item.category}</td>
                          <td className="px-4 py-3 text-sm font-medium text-slate-800">
                            {formatCurrency(item.amount)}
                          </td>
                          <td className="px-4 py-3">
                            <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(item.status)}`}>
                              {item.status}
                            </span>
                          </td>
                          <td className="px-4 py-3 text-sm text-slate-600">{item.date}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
