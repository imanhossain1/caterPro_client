"use client";

import { useState } from "react";
import Link from "next/link";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");

  function handleSubmit(event) {
    event.preventDefault();

    // API লাগবে: পরে BetterAuth দিয়ে Reset Email পাঠাব।
    console.log("Password Reset Email:", email);
  }

  return (
    <div className="min-h-[75vh] bg-[#fffdf7] flex items-center justify-center px-6 py-16">

      <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow-sm border border-gray-100">

        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-[#12372a]">
            Forgot Password?
          </h1>

          <p className="text-gray-500 mt-3">
            Enter your email address. We will send you a password reset link.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">

          <div>
            <label className="block font-medium mb-2">
              Email Address
            </label>

            <input
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="Enter your email"
              required
              className="w-full border border-gray-200 rounded-lg px-4 py-3 outline-none focus:border-orange-500"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-[#12372a] text-white py-3 rounded-lg font-semibold hover:bg-orange-500 transition"
          >
            Send Reset Link
          </button>

        </form>

        <div className="text-center mt-7">
          <Link
            href="/login"
            className="text-orange-500 font-semibold hover:underline"
          >
            ← Back to Login
          </Link>
        </div>

      </div>
    </div>
  );
}