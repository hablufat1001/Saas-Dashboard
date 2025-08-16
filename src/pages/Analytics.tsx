import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  BarChart, Bar, PieChart, Pie, Cell, Legend
} from "recharts";

export default function Analytics() {
  // demo data — keep yours if you already have it
  const users = [
    { m: "Jan", v: 800 }, { m: "Feb", v: 970 }, { m: "Mar", v: 1100 },
    { m: "Apr", v: 1050 }, { m: "May", v: 1300 }, { m: "Jun", v: 1480 },
  ];
  const revenue = [
    { m: "Jan", v: 8200 }, { m: "Feb", v: 9100 }, { m: "Mar", v: 9800 },
    { m: "Apr", v: 10400 }, { m: "May", v: 11800 }, { m: "Jun", v: 12950 },
  ];
  const plans = [
    { name: "Starter", value: 38 },
    { name: "Pro", value: 44 },
    { name: "Enterprise", value: 18 },
  ];
  const PIE = ["#60a5fa", "#22c55e", "#f59e0b"];

  return (
    <div className="space-y-6">
      <h1 className="text-2xl md:text-3xl font-bold">Analytics</h1>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Monthly Users (Area) */}
        <div className="rounded-2xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 p-4 md:p-5">
          <h3 className="text-base md:text-lg font-semibold text-gray-900 dark:text-gray-100 mb-3">
            Monthly Users
          </h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={users} margin={{ left: 0, right: 0, top: 6, bottom: 0 }}>
                <defs>
                  <linearGradient id="usersFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#60a5fa" stopOpacity={0.45} />
                    <stop offset="100%" stopColor="#60a5fa" stopOpacity={0.05} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeOpacity={0.15} />
                <XAxis dataKey="m" tickMargin={8} />
                <YAxis width={36} />
                <Tooltip />
                <Area type="monotone" dataKey="v" stroke="#60a5fa" strokeWidth={2} fill="url(#usersFill)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Monthly Revenue (Bar) */}
        <div className="rounded-2xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 p-4 md:p-5">
          <h3 className="text-base md:text-lg font-semibold text-gray-900 dark:text-gray-100 mb-3">
            Monthly Revenue
          </h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={revenue} margin={{ left: 0, right: 8, top: 6, bottom: 0 }}>
                <CartesianGrid strokeOpacity={0.15} />
                <XAxis dataKey="m" tickMargin={8} />
                <YAxis width={48} />
                <Tooltip />
                <Bar dataKey="v" fill="#22c55e" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* User Plan Distribution (Pie) */}
        <div className="lg:col-span-2 rounded-2xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 p-4 md:p-5">
          <h3 className="text-base md:text-lg font-semibold text-gray-900 dark:text-gray-100 mb-3">
            User Plan Distribution
          </h3>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={plans}
                  dataKey="value"
                  nameKey="name"
                  innerRadius={70}
                  outerRadius={110}
                  paddingAngle={2}
                >
                  {plans.map((_, i) => (
                    <Cell key={i} fill={PIE[i % PIE.length]} />
                  ))}
                </Pie>
                <Legend verticalAlign="bottom" height={24} />
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}
