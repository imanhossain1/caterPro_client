
const managerStats = [
  {
    title: "Total Packages",
    value: "12",
    icon: "📦",
    color: "bg-blue-50",
  },
  {
    title: "Booking Requests",
    value: "08",
    icon: "📋",
    color: "bg-orange-50",
  },
  {
    title: "Confirmed Bookings",
    value: "15",
    icon: "✅",
    color: "bg-green-50",
  },
  {
    title: "Completed Events",
    value: "24",
    icon: "🎉",
    color: "bg-purple-50",
  },
  {
    title: "Total Revenue Received",
    value: "৳85,000",
    icon: "💰",
    color: "bg-emerald-50",
  },
  {
    title: "Awaiting Payment",
    value: "৳15,000",
    icon: "⏳",
    color: "bg-red-50",
  },
  {
    title: "Successful Transactions",
    value: "18",
    icon: "💳",
    color: "bg-indigo-50",
  },
];

export default function ManagerDashboardPage() {
  return (
    <div className="space-y-8">

      {/* Heading */}
      <div>
        <p className="text-sm text-gray-500">
          Dashboard / Overview
        </p>

        <h1 className="text-2xl font-bold text-[#12372a] mt-2">
          Manager Dashboard
        </h1>

        <p className="text-gray-500 mt-2">
          Manage your catering business and monitor your performance.
        </p>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">

        {managerStats.map((stat) => (
          <div
            key={stat.title}
            className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm"
          >
            <div className="flex items-center justify-between">
              <p className="text-sm text-gray-500">
                {stat.title}
              </p>

              <span className={`p-3 rounded-xl ${stat.color}`}>
                {stat.icon}
              </span>
            </div>

            <h2 className="text-3xl font-bold text-[#12372a] mt-5">
              {stat.value}
            </h2>
          </div>
        ))}

      </div>

      {/* Welcome Section */}
      <div className="bg-[#12372a] rounded-2xl p-8 text-white">
        <h2 className="text-2xl font-bold">
          Welcome to CaterPro!
        </h2>

        <p className="text-green-100 mt-3 max-w-xl">
          Manage your catering packages, customer bookings,
          upcoming events and payments from one place.
        </p>
      </div>

    </div>
  );
}
