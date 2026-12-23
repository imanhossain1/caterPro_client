
export default function CustomerPaymentsPage() {
  const payments = [
    {
      id: "PAY-1001",
      bookingId: "BK-1001",
      package: "Wedding Catering Package",
      amount: 40000,
      date: "18 Dec 2026",
      status: "Paid",
    },
    {
      id: "PAY-1002",
      bookingId: "BK-1002",
      package: "Birthday Party Package",
      amount: 15000,
      date: "19 Dec 2026",
      status: "Pending",
    },
    {
      id: "PAY-1003",
      bookingId: "BK-1003",
      package: "Corporate Catering Package",
      amount: 25000,
      date: "15 Dec 2026",
      status: "Failed",
    },
  ];

  return (
    <div className="space-y-6">

      {/* Heading */}
      <div>
        <h1 className="text-2xl font-bold">My Payments</h1>
        <p className="text-gray-500 mt-1">
          View your payment history and transactions
        </p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">

        <div className="bg-white border rounded-xl p-5">
          <p className="text-gray-500 text-sm">Total Payments</p>
          <h2 className="text-2xl font-bold mt-2">৳80,000</h2>
        </div>

        <div className="bg-white border rounded-xl p-5">
          <p className="text-gray-500 text-sm">Paid Amount</p>
          <h2 className="text-2xl font-bold text-green-600 mt-2">
            ৳40,000
          </h2>
        </div>

        <div className="bg-white border rounded-xl p-5">
          <p className="text-gray-500 text-sm">Pending Amount</p>
          <h2 className="text-2xl font-bold text-orange-500 mt-2">
            ৳15,000
          </h2>
        </div>

      </div>

      {/* Payment History */}
      <div className="bg-white border rounded-xl p-5">

        <h2 className="text-lg font-semibold mb-5">
          Payment History
        </h2>

        <div className="overflow-x-auto">
          <table className="w-full text-left min-w-[750px]">

            <thead>
              <tr className="border-b text-gray-500 text-sm">
                <th className="py-3 px-3">Transaction ID</th>
                <th className="py-3 px-3">Package</th>
                <th className="py-3 px-3">Amount</th>
                <th className="py-3 px-3">Date</th>
                <th className="py-3 px-3">Status</th>
              </tr>
            </thead>

            <tbody>
              {payments.map((payment) => (
                <tr key={payment.id} className="border-b text-sm">

                  <td className="py-4 px-3 font-medium">
                    {payment.id}
                  </td>

                  <td className="py-4 px-3">
                    <p>{payment.package}</p>
                    <p className="text-xs text-gray-400">
                      {payment.bookingId}
                    </p>
                  </td>

                  <td className="py-4 px-3 font-semibold">
                    ৳{payment.amount.toLocaleString()}
                  </td>

                  <td className="py-4 px-3 text-gray-500">
                    {payment.date}
                  </td>

                  <td className="py-4 px-3">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-medium ${
                        payment.status === "Paid"
                          ? "bg-green-100 text-green-700"
                          : payment.status === "Pending"
                          ? "bg-orange-100 text-orange-700"
                          : "bg-red-100 text-red-700"
                      }`}
                    >
                      {payment.status}
                    </span>
                  </td>

                </tr>
              ))}
            </tbody>

          </table>
        </div>

      </div>

    </div>
  );
}
