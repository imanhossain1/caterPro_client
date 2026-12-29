
"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { signUp } from "@/lib/auth-client";

export default function RegisterPage() {
  const router = useRouter();

  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  // Input পরিবর্তন হলে State Update হবে
  function handleChange(event) {
    const { name, value } = event.target;

    setFormData((previousData) => ({
      ...previousData,
      [name]: value,
    }));
  }

  // Register Submit
  async function handleRegister(event) {
    event.preventDefault();

    if (loading) return;

    // Password যাচাই
    if (formData.password !== formData.confirmPassword) {
      toast.error("Passwords do not match!");
      return;
    }

    if (formData.password.length < 8) {
      toast.error("Password must be at least 8 characters.");
      return;
    }

    if (!formData.name.trim()) {
      toast.error("Please enter your full name.");
      return;
    }

    try {
      setLoading(true);

      // Better Auth দিয়ে Customer Account তৈরি
      const { data, error } = await signUp.email({
        name: formData.name.trim(),
        email: formData.email.trim(),
        password: formData.password,
      });

      if (error) {
        toast.error(error.message || "Registration failed!");
        return;
      }

      console.log("Registration Successful:", data);

      toast.success("Registration successful!");

      // Register সফল হলে Home Page-এ যাবে
      router.replace("/");
      router.refresh();

    } catch (err) {
      console.error("Registration Error:", err);
      toast.error("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  // Google Login আপাতত চালু হবে না
  function handleGoogleLogin() {
    toast.error("Google Login will be available soon.");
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
        <form
          method="post"
          onSubmit={handleRegister}
          className="space-y-5"
        >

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
              autoComplete="name"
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
              autoComplete="email"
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
              autoComplete="new-password"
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
              autoComplete="new-password"
              required
              minLength={8}
              className="w-full border border-gray-200 rounded-lg px-4 py-3 outline-none focus:border-orange-500"
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[#12372a] text-white py-3 rounded-lg font-semibold hover:bg-orange-500 transition disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {loading ? "Creating Account..." : "Create Account"}
          </button>

        </form>

        {/* Login Link */}
        <p className="text-center text-gray-600 mt-7">
          Already have an account?{" "}
          <Link
            href="/sign-in"
            className="text-orange-500 font-semibold hover:underline"
          >
            sign in
          </Link>
        </p>

      </div>
    </div>
  );
}
