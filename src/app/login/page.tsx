"use client";

import { useState } from "react";
import { FaUser, FaLock } from "react-icons/fa";
import Image from "next/image";

export default function LoginPage() {
  const [formData, setFormData] = useState({
    username: "",
    password: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Login data:", formData);
    // handle login API call here
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50">
      <div className="w-full max-w-md rounded-2xl bg-white p-10 shadow-xl">
        
        {/* Logo */}
        <div className="flex justify-center mb-6">
          <Image
            src="/logo.webp" // <-- place your logo in public/logo.webp
            alt="Logo"
            width={120}
            height={120}
            className="rounded-full"
          />
        </div>

        {/* Title */}
        <h2 className="text-3xl font-bold text-center text-orange-500 mb-6">
          Login
        </h2>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Username Field */}
          <div className="relative">
            <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-400">
              <FaUser />
            </span>
            <input
              type="text"
              name="username"
              value={formData.username}
              onChange={handleChange}
              required
              className="w-full rounded-lg border border-gray-300 pl-10 pr-4 py-3 text-lg focus:border-orange-500 focus:ring-2 focus:ring-orange-500 outline-none"
              placeholder="Username"
            />
          </div>

          {/* Password Field */}
          <div className="relative">
            <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-400">
              <FaLock />
            </span>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              required
              className="w-full rounded-lg border border-gray-300 pl-10 pr-4 py-3 text-lg focus:border-orange-500 focus:ring-2 focus:ring-orange-500 outline-none"
              placeholder="Password"
            />
          </div>

          {/* Login Button */}
          <button
            type="submit"
            className="w-full rounded-lg bg-orange-500 py-3 font-semibold text-white text-lg transition hover:bg-orange-600"
          >
            Login
          </button>
        </form>
      </div>
    </div>
  );
}
