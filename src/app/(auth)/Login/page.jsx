
"use client";

import { Suspense, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";

import { signIn, authClient } from "@/lib/auth-client";

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  // Input change
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value,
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
      // Step 1: BetterAuth Login
      const { error: loginError } = await signIn.email({
        email: formData.email,
        password: formData.password,
      });

      if (loginError) {
        setError(loginError.message);
        return;
      }

      // Step 2: Login Session
      const {
        data: sessionData,
        error: sessionError,
      } = await authClient.getSession();

      if (sessionError || !sessionData?.user) {
        setError("Login হয়েছে, কিন্তু User Session পাওয়া যায়নি।");
        return;
      }

      // Step 3: User Information
      const user = sessionData.user;
      const role = user.role || "customer";

      // Step 4: Dashboard
      const dashboardRoute = getDashboardRoute(role);

      // Step 5: Callback URL
      const callbackUrl = searchParams.get("callbackUrl");

      let redirectUrl = dashboardRoute;

      if (
        callbackUrl &&
        callbackUrl.startsWith("/") &&
        !callbackUrl.startsWith("//")
      ) {
        if (callbackUrl.startsWith("/dashboard/")) {
          const isOwnDashboard =
            callbackUrl === dashboardRoute ||
            callbackUrl.startsWith(dashboardRoute + "/");

          if (isOwnDashboard) {
            redirectUrl = callbackUrl;
          }
        } else {
          redirectUrl = callbackUrl;
        }
      }

      // Step 6: Redirect
      router.replace(redirectUrl);
      router.refresh();

    } catch (err) {
      console.error("CaterPro Login Error:", err);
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
              href={`/register${
                searchParams.get("callbackUrl")
                  ? `?callbackUrl=${encodeURIComponent(
                      searchParams.get("callbackUrl")
                    )}`
                  : ""
              }`}
              className="link link-primary font-semibold"
            >
              Create Account
            </Link>
          </p>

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
