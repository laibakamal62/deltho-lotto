"use client"

import { useState } from "react"

export default function RecentlySoldLotteries() {
  const [fromDate, setFromDate] = useState("")
  const [toDate, setToDate] = useState("")
  const [lotteryType, setLotteryType] = useState("all")

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log({ fromDate, toDate, lotteryType })
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-8">
      <div className="w-full max-w-2xl bg-white shadow-lg rounded-2xl p-8">
        {/* Heading */}
        <h1 className="text-2xl md:text-3xl font-bold text-center text-orange-600 mb-8">
          Recently Sold Lotteries
        </h1>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Lottery Type */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Lottery Type
            </label>
            <select
              value={lotteryType}
              onChange={(e) => setLotteryType(e.target.value)}
              className="w-full border border-orange-500 rounded-xl px-4 py-2 focus:ring-2 focus:ring-orange-400 outline-none"
            >
              <option value="all">All</option>
              <option value="daily">Daily</option>
              <option value="weekly">Weekly</option>
              <option value="monthly">Monthly</option>
            </select>
          </div>

          {/* Date Range */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* From Date */}
            <div>
              <label className="block text-sm font-medium text-orange-600 mb-2">
                From Date
              </label>
              <input
                type="date"
                value={fromDate}
                onChange={(e) => setFromDate(e.target.value)}
                className="w-full border border-orange-500 rounded-xl px-4 py-2 focus:ring-2 focus:ring-orange-400 outline-none"
              />
            </div>

            {/* To Date */}
            <div>
              <label className="block text-sm font-medium text-orange-600 mb-2">
                To Date
              </label>
              <input
                type="date"
                value={toDate}
                onChange={(e) => setToDate(e.target.value)}
                className="w-full border border-orange-500 rounded-xl px-4 py-2 focus:ring-2 focus:ring-orange-400 outline-none"
              />
            </div>
          </div>

          {/* Submit */}
          <div className="flex justify-center">
            <button
              type="submit"
              className="w-full md:w-1/3 bg-orange-500 hover:bg-orange-600 text-white font-semibold py-3 rounded-xl shadow-md transition duration-200"
            >
              Next
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
