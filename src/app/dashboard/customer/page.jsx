
export default function CustomerDashboard() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">
          Customer Dashboard
        </h1>
        <p className="text-gray-500">
          Welcome to your CaterPro dashboard.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <div className="rounded-xl bg-white p-5 shadow">
          <h2 className="text-gray-500">Total Bookings</h2>
          <p className="mt-2 text-3xl font-bold">0</p>
        </div>

        <div className="rounded-xl bg-white p-5 shadow">
          <h2 className="text-gray-500">Pending Bookings</h2>
          <p className="mt-2 text-3xl font-bold">0</p>
        </div>

        <div className="rounded-xl bg-white p-5 shadow">
          <h2 className="text-gray-500">Completed Events</h2>
          <p className="mt-2 text-3xl font-bold">0</p>
        </div>
      </div>

      <div className="rounded-xl bg-white p-6 shadow">
        <h2 className="text-lg font-semibold">
          Welcome to CaterPro!
        </h2>
        <p className="mt-2 text-gray-500">
          Explore catering packages and manage your event bookings from here.
        </p>
      </div>
    </div>
  );
}
