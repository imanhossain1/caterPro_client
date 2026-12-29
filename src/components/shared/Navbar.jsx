
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useSession, signOut } from "@/lib/auth-client";

export default function Navbar() {
  const router = useRouter();

  const { data: session, isPending, refetch } = useSession();

  const [menuOpen, setMenuOpen] = useState(false);
  const [liveName, setLiveName] = useState("");

  // Profile Update হলে Navbar Refresh হবে
  useEffect(() => {
    const handleProfileUpdated = (e) => {
      if (e?.detail?.name) {
        setLiveName(e.detail.name);
      }

      if (typeof refetch === "function") {
        refetch();
      }

      router.refresh();
    };

    window.addEventListener(
      "caterpro:profile-updated",
      handleProfileUpdated
    );

    return () => {
      window.removeEventListener(
        "caterpro:profile-updated",
        handleProfileUpdated
      );
    };
  }, [refetch, router]);

  const user = session?.user;

  const displayName = liveName || user?.name || "User";

  // User Role
  const role = user?.role;

  // Role অনুযায়ী Dashboard URL
  const dashboardLinks = {
    customer: "/dashboard/customer",
    manager: "/dashboard/manager",
    admin: "/dashboard/admin",
  };

  const userDashboard =
    dashboardLinks[role] || "/dashboard/customer";

  // Navbar Links
  const links = [
    { name: "Home", href: "/" },
    { name: "Packages", href: "/packages" },
    { name: "Food Menu", href: "/menu" },
    { name: "About", href: "/about" },
    { name: "Contact", href: "/contact" },
    { name: "dasboard", href: "/dashboard/customer" },
  ];

  // Logout Function
  const handleSignOut = async () => {
    try {
      await signOut();

      setMenuOpen(false);
      setLiveName("");

      router.push("/");
      router.refresh();
    } catch (error) {
      console.error("Logout Error:", error);
    }
  };

  return (
    <header className="sticky top-0 z-50 border-b border-green-900/10 bg-[#fffdf7]/95 backdrop-blur">

      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">

        {/* Logo */}
        <Link
          href="/"
          className="text-2xl font-extrabold tracking-tight text-green-950"
        >
          Cater<span className="text-orange-500">Pro.</span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-7 md:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-gray-600 transition hover:text-orange-600"
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* Desktop Right Side */}
        <div className="hidden items-center gap-4 md:flex">

          {!isPending && (
            <>
              {user ? (
                <div className="dropdown dropdown-end">

                  {/* User Profile Button */}
                  <button
                    tabIndex={0}
                    type="button"
                    className="flex items-center gap-2 rounded-full px-2 py-2 transition hover:bg-green-900/5"
                  >
                    <div className="flex h-9 w-9 items-center justify-center rounded-full bg-green-950 font-bold text-white">
                      {displayName.charAt(0).toUpperCase()}
                    </div>

                    <span className="max-w-28 truncate text-sm font-semibold text-green-950">
                      {displayName}
                    </span>

                    <span className="text-green-950">⌄</span>
                  </button>

                  {/* Profile Dropdown */}
                  <ul
                    tabIndex={0}
                    className="menu dropdown-content z-50 mt-3 w-56 rounded-xl border border-green-900/10 bg-[#fffdf7] p-3 shadow-xl"
                  >
                    <li className="menu-title">
                      <span className="text-green-950">
                        {displayName}
                      </span>
                    </li>

                    <li>
                      <Link href={userDashboard}>
                        📊 Dashboard
                      </Link>
                    </li>

                    <li>
                      <Link href="/dashboard/profile">
                        👤 My Profile
                      </Link>
                    </li>

                    {role === "customer" && (
                      <li>
                        <Link href="/dashboard/customer/bookings">
                          📅 My Bookings
                        </Link>
                      </li>
                    )}

                    <div className="divider my-1"></div>

                    <li>
                      <button
                        type="button"
                        onClick={handleSignOut}
                        className="text-red-600"
                      >
                        🚪 Sign Out
                      </button>
                    </li>
                  </ul>
                </div>
              ) : (
                <>
                  <Link
                    href="/sign-in"
                    className="text-sm font-semibold text-green-950 transition hover:text-orange-600"
                  >
                    Sign in
                  </Link>

                  <Link
                    href="/packages"
                    className="rounded-full bg-green-950 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-orange-600"
                  >
                    Get Started
                  </Link>
                </>
              )}
            </>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          className="rounded-lg border border-green-900/15 px-3 py-2 text-xl text-green-950 md:hidden"
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
        >
          {menuOpen ? "✕" : "☰"}
        </button>

      </nav>

      {/* Mobile Navigation */}
      {menuOpen && (
        <div className="border-t border-green-900/10 bg-[#fffdf7] px-5 py-5 md:hidden">

          <div className="flex flex-col gap-4">

            {/* Public Links */}
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="text-sm font-medium text-gray-700 transition hover:text-orange-600"
              >
                {link.name}
              </Link>
            ))}

            {!isPending && (
              user ? (
                <div className="border-t border-green-900/10 pt-4">

                  {/* Mobile User Info */}
                  <div className="mb-4 flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-green-950 font-bold text-white">
                      {displayName.charAt(0).toUpperCase()}
                    </div>

                    <div>
                      <p className="font-semibold text-green-950">
                        {displayName}
                      </p>

                      <p className="text-xs capitalize text-gray-500">
                        {role || "customer"}
                      </p>
                    </div>
                  </div>

                  {/* Mobile User Links */}
                  <div className="flex flex-col gap-4">

                    <Link
                      href={userDashboard}
                      onClick={() => setMenuOpen(false)}
                      className="text-sm font-semibold text-green-950"
                    >
                      📊 Dashboard
                    </Link>

                    <Link
                      href="/dashboard/profile"
                      onClick={() => setMenuOpen(false)}
                      className="text-sm font-medium text-gray-700"
                    >
                      👤 My Profile
                    </Link>

                    {role === "customer" && (
                      <Link
                        href="/dashboard/customer/bookings"
                        onClick={() => setMenuOpen(false)}
                        className="text-sm font-medium text-gray-700"
                      >
                        📅 My Bookings
                      </Link>
                    )}

                    <button
                      type="button"
                      onClick={handleSignOut}
                      className="text-left text-sm font-semibold text-red-600"
                    >
                      🚪 Sign Out
                    </button>

                  </div>
                </div>
              ) : (
                <div className="flex gap-3 border-t border-green-900/10 pt-4">

                  <Link
                    href="/login"
                    onClick={() => setMenuOpen(false)}
                    className="flex-1 rounded-full border border-green-950 py-2.5 text-center text-sm font-semibold text-green-950"
                  >
                    Login
                  </Link>

                  <Link
                    href="/packages"
                    onClick={() => setMenuOpen(false)}
                    className="flex-1 rounded-full bg-green-950 py-2.5 text-center text-sm font-semibold text-white"
                  >
                    Get Started
                  </Link>

                </div>
              )
            )}

          </div>
        </div>
      )}

    </header>
  );
}
