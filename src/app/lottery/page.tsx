"use client";

import React, { useState } from "react";

export default function LotteryPage() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="p-6">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-semibold text-orange-500">Lotteries</h1>
        <button
          onClick={() => setIsOpen(true)}
          className="px-6 py-2 bg-orange-500 text-white rounded-lg shadow hover:bg-orange-600 transition"
        >
          Add Lottery
        </button>
      </div>

      {/* Modal */}
      {isOpen && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/50 z-50">
          <div className="bg-white rounded-xl shadow-lg w-full h-full md:h-auto md:max-w-lg md:mx-auto p-6 relative overflow-y-auto">
            {/* Close Button */}
            <button
              onClick={() => setIsOpen(false)}
              className="absolute top-3 right-3 text-gray-500 hover:text-gray-700"
            >
              ✕
            </button>

            {/* Modal Title */}
            <h2 className="text-xl font-bold text-center text-orange-500 mb-4">
              Add Lottery
            </h2>

            {/* Upload Image */}
            <div className="flex justify-center mb-4">
              <button className="flex flex-col items-center justify-center border-2 border-dashed border-orange-500 p-6 rounded-lg text-orange-500 hover:bg-orange-50 transition">
                <span className="text-3xl">📷</span>
                <span className="text-sm">Upload Image</span>
              </button>
            </div>

            {/* Form Fields */}
            <form className="space-y-4">
              {/* Name & Status */}
              <div className="flex items-center justify-between">
                <input
                  type="text"
                  placeholder="Name"
                  className="flex-1 border border-orange-500 rounded-lg px-3 py-2 mr-3 focus:ring-2 focus:ring-orange-500 outline-none"
                />
                <label className="flex items-center space-x-2">
                  <span className="text-orange-500 font-medium">Status</span>
                  <input
                    type="checkbox"
                    className="toggle-checkbox accent-orange-500"
                  />
                </label>
              </div>

              {/* Number & Raffle Period */}
              <div className="flex flex-col md:flex-row md:space-x-3">
                <input
                  type="number"
                  placeholder="Number"
                  className="flex-1 border border-orange-500 rounded-lg px-3 py-2 focus:ring-2 focus:ring-orange-500 outline-none mb-3 md:mb-0"
                />
                <select className="flex-1 border border-orange-500 rounded-lg px-3 py-2 focus:ring-2 focus:ring-orange-500 outline-none">
                  <option>Daily</option>
                  <option>Weekly</option>
                  <option>Monthly</option>
                </select>
              </div>

              {/* Open & Close Time */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-sm font-medium text-orange-500 mb-1">
                    Open Time
                  </label>
                  <input
                    type="time"
                    className="w-full border border-orange-500 rounded-lg px-3 py-2 focus:ring-2 focus:ring-orange-500 outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-orange-500 mb-1">
                    Close Time
                  </label>
                  <input
                    type="time"
                    className="w-full border border-orange-500 rounded-lg px-3 py-2 focus:ring-2 focus:ring-orange-500 outline-none"
                  />
                </div>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full bg-orange-500 text-white py-3 rounded-lg font-semibold hover:bg-orange-600 transition"
              >
                Add
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
