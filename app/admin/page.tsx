import { cookies } from "next/headers"
import { redirect } from "next/navigation"

export default async function AdminPage() {
  const role = (await cookies()).get("role")?.value

  if (role !== "admin") redirect("/login")

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-gray-800">
            Admin Dashboard
          </h1>
          <span className="text-sm bg-green-100 text-green-700 px-3 py-1 rounded-full">
            Admin
          </span>
        </div>
      </header>

      {/* Main content */}
      <main className="max-w-7xl mx-auto px-6 py-10">
        <h2 className="text-xl font-semibold text-gray-700 mb-6">
          Welcome back 👋
        </h2>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-xl shadow">
            <h3 className="text-gray-500 text-sm">Users</h3>
            <p className="text-3xl font-bold text-gray-800 mt-2">120</p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow">
            <h3 className="text-gray-500 text-sm">Orders</h3>
            <p className="text-3xl font-bold text-gray-800 mt-2">54</p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow">
            <h3 className="text-gray-500 text-sm">Revenue</h3>
            <p className="text-3xl font-bold text-gray-800 mt-2">$4,320</p>
          </div>
        </div>

        {/* Section */}
        <div className="mt-10 bg-white p-6 rounded-xl shadow">
          <h3 className="text-lg font-semibold text-gray-700 mb-2">
            Admin Actions
          </h3>
          <p className="text-gray-500">
            Manage users, view reports, and control application settings.
          </p>
        </div>
      </main>
    </div>
  )
}
