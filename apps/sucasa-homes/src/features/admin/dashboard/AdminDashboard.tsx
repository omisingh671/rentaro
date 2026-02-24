import { FiUsers, FiHome, FiBookOpen, FiDollarSign } from "react-icons/fi";

const stats = [
  {
    label: "Total Users",
    value: "1,248",
    icon: FiUsers,
  },
  {
    label: "Spaces",
    value: "42",
    icon: FiHome,
  },
  {
    label: "Active Bookings",
    value: "86",
    icon: FiBookOpen,
  },
  {
    label: "Revenue (This Month)",
    value: "₹4,32,000",
    icon: FiDollarSign,
  },
];

const recentActivity = [
  {
    id: 1,
    message: "New booking created for Space A",
    time: "5 minutes ago",
  },
  {
    id: 2,
    message: "Pricing updated for Deluxe Room",
    time: "30 minutes ago",
  },
  {
    id: 3,
    message: "User Amit Sharma registered",
    time: "1 hour ago",
  },
  {
    id: 4,
    message: "Availability blocked for Maintenance",
    time: "2 hours ago",
  },
];

export default function AdminDashboard() {
  return (
    <div className="space-y-8">
      {/* Stats */}
      <section>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-lg border border-slate-200 bg-white p-5"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-500">{stat.label}</p>
                  <p className="mt-1 text-2xl font-semibold text-slate-900">
                    {stat.value}
                  </p>
                </div>
                <div className="rounded-md bg-slate-100 p-2 text-slate-600">
                  <stat.icon size={20} />
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Recent Activity */}
      <section>
        <div className="rounded-lg border border-slate-200 bg-white">
          <div className="border-b border-slate-200 px-6 py-4">
            <h3 className="text-sm font-semibold text-slate-900">
              Recent Activity
            </h3>
          </div>

          <ul className="divide-y divide-slate-100">
            {recentActivity.map((item) => (
              <li
                key={item.id}
                className="flex items-start justify-between px-6 py-4"
              >
                <p className="text-sm text-slate-700">{item.message}</p>
                <span className="ml-4 shrink-0 text-xs text-slate-400">
                  {item.time}
                </span>
              </li>
            ))}
          </ul>

          {recentActivity.length === 0 && (
            <div className="px-6 py-10 text-center text-sm text-slate-500">
              No recent activity
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
