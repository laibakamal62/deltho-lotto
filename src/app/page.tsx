"use client";

import { Home, BarChart2, Settings, List, DollarSign, Wallet, Users, AppWindow } from "lucide-react";

export default function Dashboard() {
  const cards = [
    { title: "Lotteries amount (Sell)", value: "0.00", icon: <DollarSign size={28} /> },
    { title: "Paid winning amount", value: "0.00", icon: <Wallet size={28} /> },
    { title: "Total Paid", value: "0.00", icon: <Wallet size={28} /> },
    { title: "Commission", value: "0.00", icon: <Users size={28} /> },
    { title: "Advance", value: "0.00", icon: <DollarSign size={28} /> },
    { title: "Balance", value: "0.00", icon: <Wallet size={28} /> },
    { title: "App", value: "0.00", icon: <AppWindow size={28} /> },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      {/* Header */}
      <header className="bg-orange-500 text-white py-4 px-6 flex justify-between items-center shadow-md">
        <h1 className="text-xl font-bold">ADMIN</h1>
        <div className="flex gap-4">
          <button className="relative">
            <span className="absolute -top-1 -right-2 bg-red-600 text-xs text-white rounded-full w-5 h-5 flex items-center justify-center">0</span>
            🔔
          </button>
        </div>
      </header>

      {/* Dashboard Content */}
      <main className="flex-1 p-6">
        <div className="grid gap-6 
                        grid-cols-1 
                        sm:grid-cols-2 
                        md:grid-cols-3 
                        lg:grid-cols-4 
                        xl:grid-cols-5">
          {cards.map((card, index) => (
            <div
              key={index}
              className="bg-orange-500 text-white rounded-xl shadow-md p-6 flex flex-col items-center justify-center hover:scale-105 transition"
            >
              <div className="mb-3">{card.icon}</div>
              <h2 className="text-lg font-semibold text-center">{card.title}</h2>
              <p className="text-xl font-bold mt-2">{card.value}</p>
            </div>
          ))}
        </div>

        {/* Refresh */}
        <div className="text-center mt-6">
          <button className="text-orange-600 font-medium hover:underline">
            Refresh Page
          </button>
        </div>
      </main>

      {/* Bottom Nav */}
     
    </div>
  );
}
