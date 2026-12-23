
export default function EditProfilePage() {
  return (
    <div className="space-y-6">

      {/* Heading */}
      <div>
        <h1 className="text-2xl font-bold">Edit Profile</h1>
        <p className="text-gray-500 mt-1">
          Update your personal information
        </p>
      </div>

      {/* Edit Form */}
      <div className="bg-white border rounded-xl shadow-sm p-6">

        <form className="space-y-5">

          <div>
            <label className="block text-sm font-medium mb-2">
              Full Name
            </label>
            <input
              type="text"
              defaultValue="User Name"
              placeholder="Enter your name"
              className="w-full border rounded-lg px-4 py-3 outline-none focus:border-orange-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">
              Email Address
            </label>
            <input
              type="email"
              defaultValue="user@example.com"
              readOnly
              className="w-full border rounded-lg px-4 py-3 bg-gray-100 outline-none"
            />
            <p className="text-xs text-gray-500 mt-1">
              Email address cannot be changed here.
            </p>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">
              Phone Number
            </label>
            <input
              type="tel"
              placeholder="Enter phone number"
              className="w-full border rounded-lg px-4 py-3 outline-none focus:border-orange-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">
              Address
            </label>
            <textarea
              rows="3"
              placeholder="Enter your address"
              className="w-full border rounded-lg px-4 py-3 outline-none focus:border-orange-500"
            />
          </div>

          {/* Buttons */}
          <div className="flex justify-end gap-3 pt-4 border-t">
            <a
              href="/dashboard/profile"
              className="px-5 py-2.5 border rounded-lg hover:bg-gray-100"
            >
              Cancel
            </a>

            <button
              type="submit"
              className="px-6 py-2.5 bg-orange-500 text-white rounded-lg hover:bg-orange-600"
            >
              Save Changes
            </button>
          </div>

        </form>
      </div>
    </div>
  );
}
