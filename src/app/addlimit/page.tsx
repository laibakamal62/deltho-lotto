// components/AddLimitModal.tsx
"use client";

import { useState } from "react";

export default function AddLimitModal() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="relative w-full h-screen bg-gray-50 p-4">
      {/* Add Limit Button (Top Right) */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-semibold text-orange-500">Limit Lotteries</h1>
        <button
          onClick={() => setIsOpen(true)}
          className="px-6 py-2 bg-orange-500 text-white rounded-lg shadow hover:bg-orange-600 transition"
        >
          Add new Limit
        </button>
      </div>

      {/* Modal */}
      {isOpen && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/50 z-50">
          <div className="bg-white w-full max-w-md md:max-w-lg lg:max-w-xl rounded-2xl shadow-xl relative p-6 mx-4">
            {/* Close Button */}
            <button
              onClick={() => setIsOpen(false)}
              className="absolute top-3 right-3 text-orange-500 text-lg font-bold"
            >
              ✕
            </button>

            {/* Title */}
            <h2 className="text-xl font-semibold text-orange-500 text-center mb-4">
              Limit lottery
            </h2>

            {/* Select Lotteries */}
            <div className="mb-4">
              <label className="block text-orange-500 font-medium mb-1">
                Select Lotteries
              </label>
              <select className="w-full border rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-orange-500">
                <option>All</option>
                <option>BOR</option>
                <option>MAR</option>
                <option>LOT3</option>
                <option>LOT4.1</option>
                <option>LOT5.1</option>
              </select>
            </div>

            {/* Select User */}
            <div className="mb-4">
              <label className="block text-orange-500 font-medium mb-1">
                Select User
              </label>
              <select className="w-full border rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-orange-500">
                <option>All</option>
                <option>User 1</option>
                <option>User 2</option>
              </select>
            </div>

            {/* Lottery Tabs */}
            <div className="flex gap-2 mb-4 overflow-x-auto">
              {["BOR", "MAR", "LOT3", "LOT4.1", "LOT5.1"].map((lot) => (
                <button
                  key={lot}
                  className="px-4 py-2 rounded-lg bg-orange-100 text-orange-500 font-medium hover:bg-orange-200"
                >
                  {lot}
                </button>
              ))}
            </div>

            {/* Enter Amount */}
            <div className="mb-4">
              <label className="block text-orange-500 font-medium mb-1">
                Enter Amount
              </label>
              <input
                type="number"
                placeholder="Amount"
                className="w-full border rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-orange-500"
              />
            </div>

            {/* Add Button */}
            <button className="w-full bg-orange-500 text-white py-2 rounded-lg shadow-md hover:bg-orange-600 transition">
              Add
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
