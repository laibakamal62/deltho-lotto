// components/SaleReport.tsx
"use client";

import { useState } from "react";

export default function SaleReport() {
  const [fromDate, setFromDate] = useState("2025-08-21");
  const [toDate, setToDate] = useState("2025-08-21");

  return (
    <div className="w-full min-h-screen bg-gray-100 flex flex-col items-center p-10">
      {/* Header */}
      <div className="w-full max-w-4xl flex items-center justify-between mb-10">
        <h1 className="text-2xl font-bold text-orange-500">Sale Report</h1>
      </div>

      {/* Card */}
      <div className="w-full max-w-4xl bg-white shadow-lg rounded-2xl p-10">
        <div className="grid grid-cols-2 gap-8">
          {/* Report Type Dropdown */}
          <div className="col-span-2">
            <label className="block text-orange-500 font-medium mb-2">
              Report Type
            </label>
            <select className="w-full border rounded-lg px-4 py-3 text-lg outline-none focus:ring-2 focus:ring-orange-500">
              <option>All</option>
              <option>Admin Report</option>
              <option>User Report</option>
            </select>
          </div>

          {/* From Date */}
          <div>
            <label className="block text-orange-500 font-medium mb-2">
              From Date
            </label>
            <input
              type="date"
              value={fromDate}
              onChange={(e) => setFromDate(e.target.value)}
              className="w-full border rounded-lg px-4 py-3 text-lg outline-none focus:ring-2 focus:ring-orange-500"
            />
          </div>

          {/* To Date */}
          <div>
            <label className="block text-orange-500 font-medium mb-2">
              To Date
            </label>
            <input
              type="date"
              value={toDate}
              onChange={(e) => setToDate(e.target.value)}
              className="w-full border rounded-lg px-4 py-3 text-lg outline-none focus:ring-2 focus:ring-orange-500"
            />
          </div>
        </div>

        {/* View Report Button */}
        <div className="mt-10 flex justify-center">
          <button className="px-10 py-3 bg-orange-500 text-white text-lg font-semibold rounded-xl shadow-md hover:bg-orange-600 transition">
            View Report
          </button>
        </div>
      </div>
    </div>
  );
}
