import Link from "next/link"
export default function ProfilePage() {
  return (
    <div className="space-y-6">

      {/* Page Heading */}
      <div>
        <h1 className="text-2xl font-bold">My Profile</h1>
        <p className="text-gray-500 mt-1">
          Manage your personal information
        </p>
      </div>

      {/* Profile Information */}
      <div className="bg-white rounded-xl shadow-sm border p-6">

        {/* Profile Header */}
        <div className="flex flex-col sm:flex-row items-center gap-5 border-b pb-6">
          <div className="w-24 h-24 rounded-full bg-orange-100 flex items-center justify-center text-3xl font-bold text-orange-600">
            U
          </div>

          <div className="text-center sm:text-left">
            <h2 className="text-xl font-bold">User Name</h2>
            <p className="text-gray-500">Customer</p>
            <span className="inline-block mt-2 px-3 py-1 rounded-full bg-green-100 text-green-700 text-sm">
              Active Account
            </span>
          </div>
        </div>

        {/* Personal Details */}
        <div className="pt-6">
          <h3 className="text-lg font-semibold mb-5">
            Personal Information
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

            <div>
              <label className="text-sm text-gray-500">Full Name</label>
              <p className="font-medium mt-1">User Name</p>
            </div>

            <div>
              <label className="text-sm text-gray-500">Email Address</label>
              <p className="font-medium mt-1">user@example.com</p>
            </div>

            <div>
              <label className="text-sm text-gray-500">Phone Number</label>
              <p className="font-medium mt-1">+880 1XXXXXXXXX</p>
            </div>

            <div>
              <label className="text-sm text-gray-500">Account Role</label>
              <p className="font-medium mt-1">Customer</p>
            </div>

            <div className="md:col-span-2">
              <label className="text-sm text-gray-500">Address</label>
              <p className="font-medium mt-1">Your Address</p>
            </div>

          </div>
        </div>

        {/* Edit Button */}
        <div className="border-t mt-6 pt-5 flex justify-end">
          <Link href="/dashboard/profile/edit" className="px-6 py-2.5 bg-orange-500 text-white rounded-lg hover:bg-orange-600">
  Edit Profile
</Link>
        </div>

      </div>
    </div>
  );
}
