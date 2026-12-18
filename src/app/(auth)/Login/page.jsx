"use client";

import Link from "next/link";
import { useState } from "react";

export default function LoginPage() {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  // Input থেকে Data সংগ্রহ
  function handleChange(event) {
    setFormData({
      ...formData,
      [event.target.name]: event.target.value,
    });
  }

  // Login Form Submit
  function handleLogin(event) {
    event.preventDefault();

    // BetterAuth API পরে যুক্ত করব
    console.log("Login Data:", formData);
  }

  return (
    <div className="min-h-[75vh] bg-[#fffdf7] flex items-center justify-center px-6 py-16">

      <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow-sm border border-gray-100">

        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-[#12372a]">
            Welcome Back!
          </h1>

          <p className="text-gray-500 mt-2">
            Login to your CaterPro account
          </p>
        </div>

        <form onSubmit={handleLogin} className="space-y-5">

          <div>
            <label className="block font-medium mb-2">
              Email Address
            </label>

            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter your email"
              required
              className="w-full border border-gray-200 rounded-lg px-4 py-3 outline-none focus:border-orange-500"
            />
          </div>

          <div>
            <label className="block font-medium mb-2">
              Password
            </label>

            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Enter your password"
              required
              className="w-full border border-gray-200 rounded-lg px-4 py-3 outline-none focus:border-orange-500"
            />
          </div>

          <div className="flex justify-between items-center text-sm">

            <label className="flex items-center gap-2">
              <input type="checkbox" className="accent-orange-500" />
              Remember Me
            </label>

            <Link
              href="/forgot-password"
              className="text-orange-500 hover:underline"
            >
              Forgot Password?
            </Link>

          </div>

          <button
            type="submit"
            className="w-full bg-[#12372a] text-white py-3 rounded-lg font-semibold hover:bg-orange-500 transition"
          >
            Login
          </button>

        </form>

        <p className="text-center text-gray-600 mt-7">
          Don't have an account?{" "}
          <Link
            href="/register"
            className="text-orange-500 font-semibold hover:underline"
          >
            Register
          </Link>
        </p>

      </div>
    </div>
  );
}