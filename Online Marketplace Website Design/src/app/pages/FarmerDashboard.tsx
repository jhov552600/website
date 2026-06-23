import { PackagePlus, TrendingUp, Package, Users, DollarSign, Bell } from "lucide-react";

export function FarmerDashboard() {
  const stats = [
    { label: "Total Sales", value: "₱45,230", icon: <DollarSign size={24} className="text-green-600" />, trend: "+12%" },
    { label: "Active Orders", value: "14", icon: <Package size={24} className="text-blue-600" />, trend: "+3" },
    { label: "Products Listed", value: "28", icon: <TrendingUp size={24} className="text-amber-600" />, trend: "Steady" },
    { label: "Happy Customers", value: "156", icon: <Users size={24} className="text-purple-600" />, trend: "+18%" },
  ];

  const recentOrders = [
    { id: "ORD-2026-891", customer: "Maria S.", items: "5kg Tomatoes, 2kg Onions", status: "Pending", amount: "₱625" },
    { id: "ORD-2026-890", customer: "Juan D.", items: "1 Sack Dinorado Rice", status: "Processing", amount: "₱2,500" },
    { id: "ORD-2026-889", customer: "Elena G.", items: "3kg Pork Belly", status: "Delivered", amount: "₱960" },
    { id: "ORD-2026-888", customer: "Pedro L.", items: "10kg Carabao Mangoes", status: "Delivered", amount: "₱1,800" },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
        <div className="flex items-center gap-4">
          <img 
            src="https://images.unsplash.com/photo-1520052203542-d3095f1b6cf0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaWxpcGlubyUyMGZhcm1lcnxlbnwxfHx8fDE3ODEwNzg3NzV8MA&ixlib=rb-4.1.0&q=80&w=1080" 
            alt="Farmer Profile" 
            className="w-16 h-16 rounded-full object-cover border-2 border-green-600"
          />
          <div>
            <h1 className="text-2xl font-bold text-neutral-900">Mang Juan Farm</h1>
            <p className="text-neutral-500">Laguna, Philippines • Seller ID: FAR-1029</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <button className="p-3 bg-white border border-neutral-200 rounded-full text-neutral-600 hover:text-green-700 hover:bg-green-50 transition-colors">
            <Bell size={20} />
          </button>
          <button className="bg-green-700 hover:bg-green-800 text-white px-6 py-3 rounded-xl font-semibold flex items-center gap-2 transition-colors shadow-sm">
            <PackagePlus size={20} /> Add New Product
          </button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, idx) => (
          <div key={idx} className="bg-white p-6 rounded-2xl border border-neutral-200 shadow-sm flex items-start justify-between">
            <div>
              <p className="text-sm font-medium text-neutral-500 mb-1">{stat.label}</p>
              <h3 className="text-2xl font-bold text-neutral-900 mb-2">{stat.value}</h3>
              <span className={`text-xs font-semibold px-2 py-1 rounded-full ${stat.trend.startsWith('+') ? 'bg-green-100 text-green-700' : 'bg-neutral-100 text-neutral-600'}`}>
                {stat.trend} this week
              </span>
            </div>
            <div className="p-3 bg-neutral-50 rounded-xl">
              {stat.icon}
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Recent Orders List */}
        <div className="lg:col-span-2 bg-white rounded-2xl border border-neutral-200 shadow-sm overflow-hidden">
          <div className="p-6 border-b border-neutral-200 flex items-center justify-between">
            <h2 className="text-lg font-bold text-neutral-900">Recent Orders</h2>
            <button className="text-green-700 font-medium text-sm hover:underline">View All</button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-neutral-50 text-neutral-500 text-sm">
                  <th className="p-4 font-medium">Order ID</th>
                  <th className="p-4 font-medium">Customer</th>
                  <th className="p-4 font-medium">Items</th>
                  <th className="p-4 font-medium">Status</th>
                  <th className="p-4 font-medium">Amount</th>
                </tr>
              </thead>
              <tbody className="text-sm divide-y divide-neutral-100">
                {recentOrders.map((order, idx) => (
                  <tr key={idx} className="hover:bg-neutral-50 transition-colors">
                    <td className="p-4 font-medium text-neutral-900">{order.id}</td>
                    <td className="p-4 text-neutral-600">{order.customer}</td>
                    <td className="p-4 text-neutral-600 max-w-[200px] truncate">{order.items}</td>
                    <td className="p-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold
                        ${order.status === 'Pending' ? 'bg-amber-100 text-amber-700' : ''}
                        ${order.status === 'Processing' ? 'bg-blue-100 text-blue-700' : ''}
                        ${order.status === 'Delivered' ? 'bg-green-100 text-green-700' : ''}
                      `}>
                        {order.status}
                      </span>
                    </td>
                    <td className="p-4 font-bold text-neutral-900">{order.amount}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Quick Actions / Notices */}
        <div className="space-y-6">
          <div className="bg-amber-50 rounded-2xl p-6 border border-amber-200">
            <h3 className="font-bold text-amber-900 mb-2">Weather Advisory</h3>
            <p className="text-sm text-amber-800 mb-4">
              Heavy rain expected in the Laguna region this weekend. Please secure your sensitive crops and anticipate slight delays in logistics pickups.
            </p>
            <button className="text-sm font-semibold text-amber-900 underline hover:text-amber-700">Read more</button>
          </div>

          <div className="bg-white rounded-2xl border border-neutral-200 p-6 shadow-sm">
            <h3 className="font-bold text-neutral-900 mb-4">Inventory Alerts</h3>
            <ul className="space-y-4">
              <li className="flex items-center justify-between border-b border-neutral-100 pb-3 last:border-0 last:pb-0">
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-red-500"></div>
                  <span className="text-sm font-medium">Native Tomatoes</span>
                </div>
                <span className="text-xs text-red-600 font-semibold bg-red-50 px-2 py-1 rounded">Low Stock (5kg)</span>
              </li>
              <li className="flex items-center justify-between border-b border-neutral-100 pb-3 last:border-0 last:pb-0">
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-amber-500"></div>
                  <span className="text-sm font-medium">White Onions</span>
                </div>
                <span className="text-xs text-amber-600 font-semibold bg-amber-50 px-2 py-1 rounded">Expiring Soon</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
