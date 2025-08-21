"use client";

import React from "react";

interface User {
  id: number;
  name: string;
  username: string;
  email: string;
  role: string;
}

const users: User[] = [
  {
    id: 1,
    name: "admin",
    username: "admin",
    email: "admin@deltholotto.com",
    role: "admin",
  },
  {
    id: 2,
    name: "John Doe",
    username: "johnd",
    email: "john@example.com",
    role: "user",
  },
];

export default function UserList() {
  return (
    <div className="p-4">
      <h1 className="text-2xl font-semibold text-center mb-6 text-orange-500">
        Users List
      </h1>

      {/* Mobile Design (Cards) */}
      <div className="space-y-4 md:hidden">
        {users.map((user) => (
          <div
            key={user.id}
            className="border rounded-lg p-4 shadow-sm bg-white flex flex-col"
          >
            <div className="flex justify-between items-center">
              <div>
                <p className="font-bold text-orange-500">
                  {user.name} ({user.username})
                </p>
                <p className="text-sm text-gray-600">{user.email}</p>
              </div>
              <span className="text-sm font-semibold text-orange-500">
                Role: {user.role}
              </span>
            </div>
            <button className="mt-2 text-blue-600 text-sm hover:underline">
              View Details
            </button>
          </div>
        ))}
      </div>

      {/* Tablet & Laptop Design (Table) */}
      <div className="hidden md:block overflow-x-auto">
        <table className="min-w-full border border-gray-200 rounded-lg shadow-sm bg-white">
          <thead className="bg-orange-500 text-white">
            <tr>
              <th className="px-4 py-2 text-left">Name</th>
              <th className="px-4 py-2 text-left">Username</th>
              <th className="px-4 py-2 text-left">Email</th>
              <th className="px-4 py-2 text-left">Role</th>
              <th className="px-4 py-2 text-left">Action</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr
                key={user.id}
                className="border-b hover:bg-gray-100 transition"
              >
                <td className="px-4 py-2 font-semibold">{user.name}</td>
                <td className="px-4 py-2">{user.username}</td>
                <td className="px-4 py-2">{user.email}</td>
                <td className="px-4 py-2 text-orange-500 font-medium">
                  {user.role}
                </td>
                <td className="px-4 py-2">
                  <button className="text-black hover:underline text-sm">
                    View Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
