import { Package, Truck, CheckCircle, Clock, Search, MapPin } from "lucide-react";
import { Link } from "react-router";

export function CustomerDashboard() {
  const activeOrders = [
    {
      id: "ORD-2026-901",
      date: "June 10, 2026",
      status: "Out for Delivery",
      items: [
        { name: "Fresh Native Tomatoes", qty: "2 kg", price: 130 },
        { name: "Ilocos Garlic & Red Onions", qty: "1 bundle", price: 150 }
      ],
      total: 365, // including 85 shipping
      farm: "Mang Juan Farm & Ilocos Farmers"
    }
  ];

  const pastOrders = [
    {
      id: "ORD-2026-842",
      date: "June 2, 2026",
      status: "Delivered",
      items: [
        { name: "Premium Dinorado Rice", qty: "1 sack", price: 2500 }
      ],
      total: 2585,
      farm: "Central Luzon Co-op"
    },
    {
      id: "ORD-2026-799",
      date: "May 25, 2026",
      status: "Delivered",
      items: [
        { name: "Guimaras Carabao Mangoes", qty: "3 kg", price: 540 }
      ],
      total: 625,
      farm: "Rizal Orchards"
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-bold text-neutral-900 mb-2">My Dashboard</h1>
          <p className="text-neutral-600">Welcome back, Juan! Track your fresh produce orders here.</p>
        </div>
        <Link to="/" className="bg-green-700 hover:bg-green-800 text-white px-6 py-3 rounded-xl font-semibold transition-colors shadow-sm">
          Shop More
        </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content: Orders */}
        <div className="lg:col-span-2 space-y-8">
          
          {/* Active Orders */}
          <section>
            <h2 className="text-xl font-bold text-neutral-900 mb-4 flex items-center gap-2">
              <Clock className="text-amber-500" /> Active Orders
            </h2>
            {activeOrders.map(order => (
              <div key={order.id} className="bg-white rounded-2xl border border-neutral-200 shadow-sm overflow-hidden mb-4">
                <div className="p-4 border-b border-neutral-100 bg-neutral-50 flex flex-wrap gap-4 justify-between items-center">
                  <div>
                    <span className="text-sm font-medium text-neutral-500">Order ID: </span>
                    <span className="font-bold text-neutral-900">{order.id}</span>
                  </div>
                  <div>
                    <span className="text-sm font-medium text-neutral-500">Placed on: </span>
                    <span className="font-medium text-neutral-900">{order.date}</span>
                  </div>
                  <div className="bg-amber-100 text-amber-800 px-3 py-1 rounded-full text-sm font-bold flex items-center gap-1">
                    <Truck size={16} /> {order.status}
                  </div>
                </div>
                
                <div className="p-6">
                  <div className="mb-4 text-sm text-neutral-500 flex items-center gap-1">
                    <MapPin size={16} /> Sourced from: <span className="font-medium text-neutral-700">{order.farm}</span>
                  </div>
                  <ul className="space-y-3 mb-6">
                    {order.items.map((item, idx) => (
                      <li key={idx} className="flex justify-between items-center">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-green-50 rounded-lg flex items-center justify-center text-green-700">
                            <Package size={20} />
                          </div>
                          <div>
                            <p className="font-semibold text-neutral-900">{item.name}</p>
                            <p className="text-sm text-neutral-500">{item.qty}</p>
                          </div>
                        </div>
                        <span className="font-medium">₱{item.price}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="flex justify-between items-center pt-4 border-t border-neutral-100">
                    <span className="font-medium text-neutral-500">Total (incl. shipping)</span>
                    <span className="text-2xl font-bold text-green-800">₱{order.total}</span>
                  </div>
                  <div className="mt-6">
                     <button className="w-full py-3 bg-neutral-900 text-white font-semibold rounded-xl hover:bg-neutral-800 transition-colors">
                       Track Delivery Status
                     </button>
                  </div>
                </div>
              </div>
            ))}
          </section>

          {/* Past Orders */}
          <section>
            <h2 className="text-xl font-bold text-neutral-900 mb-4 flex items-center gap-2">
              <CheckCircle className="text-green-600" /> Past Orders
            </h2>
            <div className="space-y-4">
              {pastOrders.map(order => (
                <div key={order.id} className="bg-white rounded-xl border border-neutral-200 p-5 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <span className="font-bold text-neutral-900">{order.id}</span>
                      <span className="bg-green-100 text-green-700 px-2 py-0.5 rounded text-xs font-bold">{order.status}</span>
                    </div>
                    <p className="text-sm text-neutral-600 mb-1">{order.items.map(i => i.name).join(", ")}</p>
                    <p className="text-xs text-neutral-400">{order.date} • {order.farm}</p>
                  </div>
                  <div className="flex flex-col sm:items-end gap-2">
                    <span className="font-bold text-lg text-neutral-900">₱{order.total}</span>
                    <button className="text-green-700 text-sm font-semibold hover:underline">Buy Again</button>
                  </div>
                </div>
              ))}
            </div>
          </section>

        </div>

        {/* Sidebar */}
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-white rounded-2xl border border-neutral-200 p-6 shadow-sm">
            <h3 className="font-bold text-neutral-900 mb-4">Account Details</h3>
            <div className="space-y-4 text-sm">
              <div>
                <p className="text-neutral-500 mb-1">Name</p>
                <p className="font-medium text-neutral-900">Juan Dela Cruz</p>
              </div>
              <div>
                <p className="text-neutral-500 mb-1">Email</p>
                <p className="font-medium text-neutral-900">juan@example.com</p>
              </div>
              <div>
                <p className="text-neutral-500 mb-1">Phone</p>
                <p className="font-medium text-neutral-900">+63 912 345 6789</p>
              </div>
              <div>
                <p className="text-neutral-500 mb-1">Default Address</p>
                <p className="font-medium text-neutral-900">123 Mabini St., Brgy. San Lorenzo, Makati City, Metro Manila</p>
              </div>
              <button className="text-green-700 font-semibold hover:underline pt-2 inline-block">Edit Details</button>
            </div>
          </div>

          <div className="bg-green-50 rounded-2xl border border-green-200 p-6">
            <h3 className="font-bold text-green-900 mb-2">FarmDirect Rewards</h3>
            <p className="text-sm text-green-800 mb-4">You have earned <span className="font-bold text-xl">450</span> points from your purchases!</p>
            <button className="w-full py-2 bg-green-700 text-white rounded-lg font-semibold hover:bg-green-800 transition-colors text-sm">
              Redeem Points
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
