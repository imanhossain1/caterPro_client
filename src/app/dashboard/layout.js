
import Link from "next/link";

export default function DashboardLayout({ children }) {
  return (
    <div className="min-h-screen bg-[#f7f8f5]">

      {/* Dashboard Header */}
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 md:px-6 h-16 flex items-center justify-between">

          <Link
            href="/"
            className="text-2xl font-bold text-[#12372a]"
          >
            Cater<span className="text-[#adbc9f]">Pro</span>
          </Link>

          <div className="flex items-center gap-3">
            <div className="text-right hidden sm:block">
              <p className="text-sm font-semibold text-gray-800">
                Dashboard User
              </p>
              <p className="text-xs text-gray-500">
                Welcome back
              </p>
            </div>

            <div className="w-10 h-10 rounded-full bg-[#adbc9f] text-[#12372a] flex items-center justify-center font-bold">
              U
            </div>
          </div>

        </div>
      </header>

      {/* Dashboard Content */}
      <main className="max-w-7xl mx-auto px-4 md:px-6 py-6">
        {children}
      </main>

    </div>
  );
}
