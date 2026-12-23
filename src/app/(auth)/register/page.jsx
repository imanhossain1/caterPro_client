
"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { signUp } from "@/lib/auth-client";

export default function RegisterPage() {
  const router = useRouter();

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  // Input পরিবর্তন হলে State Update হবে
  function handleChange(event) {
    setFormData({
      ...formData,
      [event.target.name]: event.target.value,
    });
  }

  // Register Submit
  async function handleRegister(event) {
    event.preventDefault();

    setError("");

    // Password যাচাই
    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match!");
      return;
    }

    if (formData.password.length < 8) {
      setError("Password must be at least 8 characters.");
      return;
    }

    try {
      setLoading(true);

      // BetterAuth দিয়ে Customer Account তৈরি
      const { data, error } = await signUp.email({
        name: formData.name,
        email: formData.email,
        password: formData.password,
      });

      if (error) {
        setError(error.message);
        return;
      }

      console.log("Registration Successful:", data);

      // Register সফল হলে Home Page-এ যাবে
      router.replace("/");
      router.refresh();

    } catch (err) {
      console.log("Registration Error:", err);
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  // Google Login আপাতত চালু হবে না
  function handleGoogleLogin() {
    setError("Google Login will be available soon.");
  }

  return (
    <div className="min-h-[75vh] bg-[#fffdf7] flex items-center justify-center px-6 py-16">

      <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow-sm border border-gray-100">

        {/* Heading */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-[#12372a]">
            Create Account
          </h1>

          <p className="text-gray-500 mt-2">
            Join CaterPro and plan your special events.
          </p>
        </div>

        {/* Google Login */}
        <button
          type="button"
          onClick={handleGoogleLogin}
          className="w-full border border-gray-200 py-3 rounded-lg font-semibold hover:bg-gray-50 transition flex items-center justify-center gap-3"
        >
          <span className="text-xl font-bold text-blue-600">
            G
          </span>
          Continue with Google
        </button>

        {/* Divider */}
        <div className="flex items-center gap-4 my-6">
          <div className="flex-1 border-t border-gray-200"></div>
          <span className="text-sm text-gray-400">OR</span>
          <div className="flex-1 border-t border-gray-200"></div>
        </div>

        {/* Register Form */}
        <form onSubmit={handleRegister} className="space-y-5">

          {/* Full Name */}
          <div>
            <label className="block font-medium mb-2">
              Full Name
            </label>

            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter your full name"
              required
              className="w-full border border-gray-200 rounded-lg px-4 py-3 outline-none focus:border-orange-500"
            />
          </div>

          {/* Email */}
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

          {/* Password */}
          <div>
            <label className="block font-medium mb-2">
              Password
            </label>

            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Create a password"
              required
              minLength={8}
              className="w-full border border-gray-200 rounded-lg px-4 py-3 outline-none focus:border-orange-500"
            />
          </div>

          {/* Confirm Password */}
          <div>
            <label className="block font-medium mb-2">
              Confirm Password
            </label>

            <input
              type="password"
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleChange}
              placeholder="Confirm your password"
              required
              minLength={8}
              className="w-full border border-gray-200 rounded-lg px-4 py-3 outline-none focus:border-orange-500"
            />
          </div>

          {/* Error Message */}
          {error && (
            <p className="rounded-lg bg-red-50 p-3 text-sm text-red-600">
              {error}
            </p>
          )}

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[#12372a] text-white py-3 rounded-lg font-semibold hover:bg-orange-500 transition disabled:opacity-60"
          >
            {loading ? "Creating Account..." : "Create Account"}
          </button>

        </form>

        {/* Login Link */}
        <p className="text-center text-gray-600 mt-7">
          Already have an account?{" "}
          <Link
            href="/login"
            className="text-orange-500 font-semibold hover:underline"
          >
            Login
          </Link>
        </p>

      </div>
    </div>
  );
}
