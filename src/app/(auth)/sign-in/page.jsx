
"use client";

import { Suspense, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";

import { signIn, authClient } from "@/lib/auth-client";

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  // Input Change
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Role অনুযায়ী Dashboard
  const getDashboardRoute = (role) => {
    if (role === "admin") {
      return "/dashboard/admin";
    }

    if (role === "manager") {
      return "/dashboard/manager";
    }

    return "/dashboard/customer";
  };

  // Login Submit
  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setIsLoading(true);

    try {
      // Step 1: Login
      const { error: loginError } = await signIn.email({
        email: formData.email,
        password: formData.password,
      });

      if (loginError) {
        setError(loginError.message);
        return;
      }

      // Step 2: Get User Session
      const { data: sessionData, error: sessionError } =
        await authClient.getSession();

      if (sessionError || !sessionData?.user) {
        setError("User session পাওয়া যায়নি।");
        return;
      }

      // Step 3: User Information
      const user = sessionData.user;

      console.log("Logged In User:", user);

      // Step 4: Get JWT Token
      // এই token frontend session cookie-এর replacement নয়।
      // Existing backend API-এর Authorization: Bearer <token> header-এ পাঠানো হবে।
      const tokenResult = await authClient.token();

      if (tokenResult.error || !tokenResult.data?.token) {
        setError("JWT Token পাওয়া যায়নি।");
        return;
      }

      const token = tokenResult.data.token;
      // Token secret হওয়ায় console-এ print করা হচ্ছে না।

      // Step 5: Role
      const role = user.role || "customer";

      // Step 6: Dashboard Redirect
      const dashboardRoute = getDashboardRoute(role);

      // Callback URL থাকলে সেটি ব্যবহার
      const callbackUrl = searchParams.get("callbackUrl");

      let redirectUrl = dashboardRoute;

      if (
        callbackUrl &&
        callbackUrl.startsWith("/") &&
        !callbackUrl.startsWith("//")
      ) {
        if (!callbackUrl.startsWith("/dashboard/")) {
          redirectUrl = callbackUrl;
        } else if (
          callbackUrl === dashboardRoute ||
          callbackUrl.startsWith(dashboardRoute + "/")
        ) {
          redirectUrl = callbackUrl;
        }
      }

      // Step 7: Redirect
      router.replace(redirectUrl);
      router.refresh();

    } catch (err) {
      console.error("Login Error:", err);
      setError("Something went wrong. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-base-200 px-4 py-10">

      <div className="card w-full max-w-md bg-base-100 shadow-xl">
        <div className="card-body">

          <h1 className="text-center text-3xl font-bold">
            Welcome Back
          </h1>

          <p className="text-center text-base-content/60 mb-4">
            Login to your CaterPro account.
          </p>

          <form onSubmit={handleSubmit} className="space-y-4">

            {/* Email */}
            <div>
              <label className="label">
                <span className="label-text font-semibold">
                  Email Address
                </span>
              </label>

              <input
                type="email"
                name="email"
                placeholder="Enter your email"
                className="input input-bordered w-full"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            {/* Password */}
            <div>
              <label className="label">
                <span className="label-text font-semibold">
                  Password
                </span>
              </label>

              <input
                type="password"
                name="password"
                placeholder="Enter your password"
                className="input input-bordered w-full"
                value={formData.password}
                onChange={handleChange}
                required
              />
            </div>

            {/* Error */}
            {error && (
              <p className="text-sm text-red-500">
                {error}
              </p>
            )}

            {/* Login Button */}
            <button
              type="submit"
              className="btn btn-primary w-full"
              disabled={isLoading}
            >
              {isLoading ? "Signing In..." : "Sign In"}
            </button>

          </form>

          {/* Register */}
          <p className="mt-5 text-center text-sm">
            Don't have an account?{" "}
            <Link
              href="/sign-up"
              className="link link-primary font-semibold"
            >
              Create Account
            </Link>
          </p>

          {/* Home */}
          <div className="text-center mt-3">
            <Link href="/" className="link text-sm">
              Back to Home
            </Link>
          </div>

        </div>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center">
          <span className="loading loading-spinner loading-lg"></span>
        </div>
      }
    >
      <LoginForm />
    </Suspense>
  );
}
