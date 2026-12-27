
"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect } from "react";
import { authClient } from "@/lib/auth-client";

export default function DashboardLayout({ children }) {
  const pathname = usePathname();
  const router = useRouter();

  const { data: session, isPending } = authClient.useSession();

  const user = session?.user;
  const role = (user?.role || "customer").toLowerCase();

  // Login check
  useEffect(() => {
    if (!isPending && !user) {
      router.replace("/sign-in");
    }
  }, [isPending, user, router]);

  if (isPending) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#f7f8f5]">
        <span className="loading loading-spinner loading-lg text-[#12372a]"></span>
      </div>
    );
  }

  if (!user) return null;

  // Role অনুযায়ী Dashboard নির্ধারণ
  const dashboardByRole = {
    customer: "/dashboard/customer",
    manager: "/dashboard/manager",
    admin: "/dashboard/admin",
  };

  const myDashboard =
    dashboardByRole[role] || dashboardByRole.customer;

  // কোন Dashboard Route-এ কোন Role ঢুকতে পারবে
  const requiredRole = pathname.startsWith("/dashboard/admin")
    ? "admin"
    : pathname.startsWith("/dashboard/manager")
    ? "manager"
    : pathname.startsWith("/dashboard/customer")
    ? "customer"
    : null;

  const isForbidden = requiredRole && role !== requiredRole;

  // Role অনুযায়ী Sidebar Links
  const navLinksByRole = {
    customer: [
      { label: "Overview", href: "/dashboard/customer" },
      { label: "Expole Packages", href: "/dashboard/customer/packages" },
      { label: "My Bookings", href: "/dashboard/customer/bookings" },
      { label: "Payment History", href: "/dashboard/customer/payments" },
      { label: "Update Profile", href: "/dashboard/profile" },
    ],

    manager: [
      { label: "Overview", href: "/dashboard/manager" },
      { label: "My Packages", href: "/dashboard/manager/packages" },
      { label: "Events", href: "/dashboard/manager/events" },
      { label: "Payments", href: "/dashboard/manager/payments" },
      { label: "Update Profile", href: "/dashboard/profile" },
    ],

    admin: [
      { label: "Overview", href: "/dashboard/admin" },
      { label: "Manage Bookings", href: "/dashboard/admin/bookings" },
      { label: "Manage customers", href: "/dashboard/admin/customers" },
      { label: "Manage Managers", href: "/dashboard/admin/managers" },
      { label: "Manage Packages", href: "/dashboard/admin/packages" },
      { label: "Transactions", href: "/dashboard/admin/transactions" },
      { label: "Update Profile", href: "/dashboard/profile" },
    ],
  };

  const links = navLinksByRole[role] || navLinksByRole.customer;

  return (
    <div className="min-h-screen bg-[#f7f8f5]">

      {/* Dashboard Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 md:px-6 h-16 flex items-center justify-between">

          <Link href="/" className="text-2xl font-bold text-[#12372a]">
            Cater<span className="text-[#adbc9f]">Pro</span>
          </Link>

          <div className="flex items-center gap-3">
            <div className="text-right hidden sm:block">
              <p className="text-sm font-semibold text-gray-800">
                {user.name || "Dashboard User"}
              </p>
              <p className="text-xs text-gray-500 capitalize">
                {role} Dashboard
              </p>
            </div>

            <div className="w-10 h-10 rounded-full bg-[#adbc9f] text-[#12372a] flex items-center justify-center font-bold overflow-hidden">
              {user.image ? (
                <img
                  src={user.image}
                  alt="User"
                  className="w-full h-full object-cover"
                />
              ) : (
                (user.name || "U").charAt(0).toUpperCase()
              )}
            </div>
          </div>

        </div>
      </header>

      {/* Dashboard Body */}
      <div className="max-w-7xl mx-auto px-4 md:px-6 py-6">

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">

          {/* Sidebar */}
          <aside className="bg-white rounded-2xl border border-gray-100 p-5 h-fit">

            <div className="mb-5 pb-4 border-b border-gray-100">
              <p className="text-xs uppercase tracking-wider text-gray-400">
                Main Menu
              </p>

              <h2 className="text-lg font-bold text-[#12372a] mt-1 capitalize">
                {role} Panel
              </h2>
            </div>

            <nav className="space-y-2">
              {links.map((item) => {
                const active =
                  pathname === item.href ||
                  (item.href !== myDashboard &&
                    pathname.startsWith(item.href + "/"));

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`block px-4 py-3 rounded-xl text-sm font-medium transition ${
                      active
                        ? "bg-[#12372a] text-white"
                        : "text-gray-600 hover:bg-[#f0f3ed] hover:text-[#12372a]"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>

            <div className="mt-6 pt-5 border-t border-gray-100">
              <Link
                href="/"
                className="block text-sm text-gray-500 hover:text-[#12372a]"
              >
                ← Back to Home
              </Link>

              <p className="text-xs text-gray-400 mt-4 truncate">
                {user.email}
              </p>
            </div>

          </aside>

          {/* Main Content */}
          <main className="lg:col-span-3 min-w-0">

            {isForbidden ? (
              <div className="bg-white rounded-2xl border p-10 text-center">
                <h2 className="text-2xl font-bold text-red-600">
                  403 - Access Denied
                </h2>

                <p className="text-gray-500 mt-3">
                  আপনার বর্তমান Role এই Dashboard দেখার অনুমতি রাখে না।
                </p>

                <Link
                  href={myDashboard}
                  className="inline-block mt-6 px-6 py-3 bg-[#12372a] text-white rounded-xl"
                >
                  Go to My Dashboard
                </Link>
              </div>
            ) : (
              children
            )}

          </main>

        </div>
      </div>
    </div>
  );
}
