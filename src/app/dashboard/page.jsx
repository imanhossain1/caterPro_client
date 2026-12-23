
import Link from "next/link";

export default function DashboardPage() {
  return (
    <div className="space-y-8">

      {/* Welcome Section */}
      <section className="bg-[#12372a] rounded-2xl p-8 md:p-12 text-white">
        <p className="text-[#adbc9f] font-medium mb-3">
          Welcome to CaterPro
        </p>

        <h1 className="text-3xl md:text-4xl font-bold mb-4">
          Manage Your Catering Events
        </h1>

        <p className="text-gray-200 max-w-xl mb-6">
          Explore catering packages, manage your bookings
          and make your special events memorable.
        </p>

        <Link
          href="/packages"
          className="inline-block bg-[#adbc9f] text-[#12372a] px-6 py-3 rounded-lg font-semibold hover:bg-white transition"
        >
          Explore Packages
        </Link>
      </section>

      {/* Quick Links */}
      <section>
        <h2 className="text-2xl font-bold text-[#12372a] mb-5">
          Quick Access
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">

          <Link
            href="/dashboard/customer/bookings"
            className="bg-white p-6 rounded-xl border border-gray-200 hover:shadow-md transition"
          >
            <h3 className="text-lg font-bold text-gray-800 mb-2">
              My Bookings
            </h3>
            <p className="text-gray-500 text-sm">
              View and manage your catering bookings.
            </p>
          </Link>

          <Link
            href="/dashboard/customer/payments"
            className="bg-white p-6 rounded-xl border border-gray-200 hover:shadow-md transition"
          >
            <h3 className="text-lg font-bold text-gray-800 mb-2">
              Payment History
            </h3>
            <p className="text-gray-500 text-sm">
              Check your previous payment records.
            </p>
          </Link>

          <Link
            href="/dashboard/customer/profile"
            className="bg-white p-6 rounded-xl border border-gray-200 hover:shadow-md transition"
          >
            <h3 className="text-lg font-bold text-gray-800 mb-2">
              My Profile
            </h3>
            <p className="text-gray-500 text-sm">
              Manage your personal information.
            </p>
          </Link>

        </div>
      </section>

    </div>
  );
}
