"use client";

import { useState } from "react";
import { Eye, EyeOff, User, Phone, Mail, Home, Percent, Briefcase } from "lucide-react";

export default function AddSeller() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  return (
    <div className="min-h-screen flex flex-col items-center  py-10 px-4">
      {/* Header */}
      <h1 className="text-3xl font-extrabold text-orange-600 mb-10 tracking-wide">
        Add Seller
      </h1>

      {/* Form Card */}
      <form className="w-full max-w-3xl bg-white shadow-2xl rounded-xl p-10 border border-orange-100">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Name */}
          <div className="relative">
            <label className="block text-sm font-semibold text-gray-700">
              Name
            </label>
            <div className="flex items-center border rounded-full mt-2 px-4 py-2 shadow-sm focus-within:ring-2 focus-within:ring-orange-400">
              <User className="text-orange-500 mr-2" size={18} />
              <input
                type="text"
                placeholder="Enter Name"
                className="w-full outline-none bg-transparent"
              />
            </div>
          </div>

          {/* Phone */}
          <div className="relative">
            <label className="block text-sm font-semibold text-gray-700">
              Phone No.
            </label>
            <div className="flex items-center border rounded-full mt-2 px-4 py-2 shadow-sm focus-within:ring-2 focus-within:ring-orange-400">
              <Phone className="text-orange-500 mr-2" size={18} />
              <input
                type="text"
                placeholder="Enter Phone No."
                className="w-full outline-none bg-transparent"
              />
            </div>
          </div>

          {/* Email */}
          <div>
            <label className="block text-sm font-semibold text-gray-700">
              Email
            </label>
            <div className="flex items-center border rounded-full mt-2 px-4 py-2 shadow-sm focus-within:ring-2 focus-within:ring-orange-400">
              <Mail className="text-orange-500 mr-2" size={18} />
              <input
                type="email"
                placeholder="Enter Email"
                className="w-full outline-none bg-transparent"
              />
            </div>
          </div>

          {/* Address */}
          <div>
            <label className="block text-sm font-semibold text-gray-700">
              Address
            </label>
            <div className="flex items-center border rounded-full mt-2 px-4 py-2 shadow-sm focus-within:ring-2 focus-within:ring-orange-400">
              <Home className="text-orange-500 mr-2" size={18} />
              <input
                type="text"
                placeholder="Enter Address"
                className="w-full outline-none bg-transparent"
              />
            </div>
          </div>

          {/* Password */}
          <div className="relative">
            <label className="block text-sm font-semibold text-gray-700">
              Password
            </label>
            <div className="flex items-center border rounded-full mt-2 px-4 py-2 shadow-sm focus-within:ring-2 focus-within:ring-orange-400">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Enter Password"
                className="w-full outline-none bg-transparent"
              />
              <button
                type="button"
                className="text-gray-500 ml-2"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>

          {/* Confirm Password */}
          <div className="relative">
            <label className="block text-sm font-semibold text-gray-700">
              Confirm Password
            </label>
            <div className="flex items-center border rounded-full mt-2 px-4 py-2 shadow-sm focus-within:ring-2 focus-within:ring-orange-400">
              <input
                type={showConfirmPassword ? "text" : "password"}
                placeholder="Confirm Password"
                className="w-full outline-none bg-transparent"
              />
              <button
                type="button"
                className="text-gray-500 ml-2"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              >
                {showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>

          {/* Commission */}
          <div>
            <label className="block text-sm font-semibold text-gray-700">
              Commission Percentage
            </label>
            <div className="flex items-center border rounded-full mt-2 px-4 py-2 shadow-sm focus-within:ring-2 focus-within:ring-orange-400">
              <Percent className="text-orange-500 mr-2" size={18} />
              <input
                type="number"
                placeholder="Enter Commission %"
                className="w-full outline-none bg-transparent"
              />
            </div>
          </div>

          {/* Seller Type */}
          <div>
            <label className="block text-sm font-semibold text-gray-700">
              Seller Type
            </label>
            <div className="flex items-center border rounded-full mt-2 px-4 py-2 shadow-sm focus-within:ring-2 focus-within:ring-orange-400">
              <Briefcase className="text-orange-500 mr-2" size={18} />
              <select className="w-full outline-none bg-transparent">
                <option value="seller">Seller</option>
                <option value="admin">Manager</option>
              
              </select>
            </div>
          </div>
        </div>

        {/* Submit */}
        <div className="mt-10 flex justify-center">
          <button
            type="submit"
            className="bg-gradient-to-r from-orange-500 to-orange-600 text-white font-semibold px-10 py-3 rounded-full shadow-xl hover:scale-105 transition-all duration-300"
          >
            🚀 Save Seller
          </button>
        </div>
      </form>
    </div>
  );
}
