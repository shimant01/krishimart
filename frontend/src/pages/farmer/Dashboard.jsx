import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../../api/axios';
import SideNav from '../../components/SideNav';
import DashboardMobileNav from '../../components/DashboardMobileNav';
import { useAuth } from '../../context/AuthContext';

export const farmerLinks = [
  { to: '/farmer/dashboard', icon: 'dashboard', label: 'Dashboard' },
  { to: '/farmer/products', icon: 'inventory_2', label: 'Products' },
  { to: '/farmer/add-product', icon: 'add_circle', label: 'Add' },
  { to: '/farmer/pickups', icon: 'local_shipping', label: 'Pickups' },
];

const statusColors = {
  placed: 'bg-blue-100 text-blue-700',
  collected: 'bg-gray-100 text-gray-700',
  at_hub: 'bg-orange-100 text-orange-700',
  out_for_delivery: 'bg-yellow-100 text-yellow-700',
  delivered: 'bg-green-100 text-green-700',
  cancelled: 'bg-red-100 text-red-700',
};

// Simulated weekly revenue data
const weekData = [
  { day: 'Mon', value: 40 }, { day: 'Tue', value: 65 },
  { day: 'Wed', value: 30 }, { day: 'Thu', value: 80 },
  { day: 'Fri', value: 55 }, { day: 'Sat', value: 90 },
  { day: 'Sun', value: 75 },
];

export default function FarmerDashboard() {
  const { user } = useAuth();
  const [stats, setStats] = useState(null);
  const [orders, setOrders] = useState([]);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      api.get('/stats/farmer'),
      api.get('/orders/my'),
      api.get('/products/farmer/mine'),
    ]).then(([s, o, p]) => {
      setStats(s.data);
      setOrders(o.data.slice(0, 5));
      setProducts(p.data.slice(0, 3));
    }).catch(() => {}).finally(() => setLoading(false));
  }, []);

  const statCards = stats ? [
    { label: 'Total Earnings', value: `৳${(stats.totalEarnings || 0).toLocaleString()}`, icon: 'account_balance_wallet', color: 'text-green-700', bg: 'bg-green-50', trend: '+12%' },
    { label: 'Total Sales', value: stats.totalSales || 0, icon: 'shopping_bag', color: 'text-blue-700', bg: 'bg-blue-50', trend: null },
    { label: 'Active Products', value: stats.activeProducts || 0, icon: 'grass', color: 'text-emerald-700', bg: 'bg-emerald-50', trend: null },
    { label: 'Upcoming Pickups', value: stats.upcomingPickups || 0, icon: 'local_shipping', color: 'text-orange-700', bg: 'bg-orange-50', trend: 'Today' },
  ] : [];

  return (
    <div className="flex min-h-screen bg-gray-50">
      <SideNav links={farmerLinks} title={user?.name || 'Farmer'} subtitle="Verified Producer" avatar={user?.avatar} />

      <div className="flex-1 md:ml-64 pb-20 md:pb-0">
        {/* Top bar */}
        <header className="bg-white border-b border-gray-200 px-4 md:px-6 h-16 flex items-center justify-between sticky top-0 z-40">
          <div className="flex items-center gap-3">
            <div className="md:hidden w-8 h-8 rounded-full bg-green-100 flex items-center justify-center text-green-700 font-bold text-sm">
              {user?.name?.[0]}
            </div>
            <div className="relative hidden md:block">
              <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm">search</span>
              <input placeholder="Search orders, products..." className="pl-10 pr-4 py-2 bg-gray-50 rounded-full text-sm w-64 border border-gray-200 focus:border-green-500 outline-none" />
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Link to="/farmer/add-product" className="hidden md:flex btn-primary text-sm py-2 px-4 items-center gap-1">
              <span className="material-symbols-outlined text-sm">add</span>New Listing
            </Link>
            <button className="p-2 text-gray-500 hover:bg-gray-50 rounded-full relative">
              <span className="material-symbols-outlined">notifications</span>
            </button>
            {user?.avatar
              ? <img src={user.avatar} alt="" className="w-8 h-8 rounded-full object-cover border border-gray-200" />
              : <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center text-green-700 font-bold text-sm">{user?.name?.[0]}</div>}
          </div>
        </header>

        <main className="p-4 md:p-6 max-w-6xl mx-auto space-y-5">
          {/* Greeting */}
          <div>
            <h1 className="text-xl md:text-2xl font-bold text-gray-900 font-manrope">
              Good day, {user?.name?.split(' ')[0]} 👋
            </h1>
            <p className="text-gray-500 text-sm mt-0.5">Here's what's happening on your farm today.</p>
          </div>

          {/* Stat cards */}
          {loading ? (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {[...Array(4)].map((_, i) => <div key={i} className="h-28 bg-gray-200 rounded-2xl animate-pulse" />)}
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {statCards.map(s => (
                <div key={s.label} className="bg-white rounded-2xl p-4 card-shadow border border-gray-100">
                  <div className="flex justify-between items-start mb-3">
                    <div className={`w-9 h-9 rounded-xl ${s.bg} ${s.color} flex items-center justify-center`}>
                      <span className="material-symbols-outlined text-lg">{s.icon}</span>
                    </div>
                    {s.trend && (
                      <span className={`text-xs font-bold px-1.5 py-0.5 rounded-full ${s.trend === 'Today' ? 'bg-orange-100 text-orange-700' : 'bg-green-100 text-green-700'}`}>
                        {s.trend}
                      </span>
                    )}
                  </div>
                  <p className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-0.5">{s.label}</p>
                  <p className="text-xl font-black text-gray-900 font-manrope">{s.value}</p>
                </div>
              ))}
            </div>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
            {/* Revenue chart */}
            <div className="lg:col-span-2 bg-white rounded-2xl p-5 card-shadow border border-gray-100">
              <div className="flex justify-between items-center mb-4">
                <h3 className="font-bold text-gray-900">Revenue This Week</h3>
                <select className="text-xs border border-gray-200 rounded-lg px-2 py-1 bg-white focus:border-green-500 outline-none text-gray-600">
                  <option>This Week</option>
                  <option>Last Week</option>
                  <option>This Month</option>
                </select>
              </div>
              <div className="flex items-end justify-between gap-2 h-36 relative">
                {/* Grid lines */}
                <div className="absolute inset-0 flex flex-col justify-between pointer-events-none">
                  {[...Array(4)].map((_, i) => <div key={i} className="border-b border-gray-100 w-full" />)}
                </div>
                {weekData.map((d, i) => (
                  <div key={d.day} className="flex flex-col items-center gap-1 flex-1 relative z-10">
                    <div
                      className={`w-full rounded-t-lg transition-all duration-500 cursor-pointer group relative ${i === 6 ? 'bg-green-700' : 'bg-green-200 hover:bg-green-400'}`}
                      style={{ height: `${d.value}%` }}
                    >
                      <div className="absolute -top-7 left-1/2 -translate-x-1/2 bg-gray-900 text-white text-xs px-1.5 py-0.5 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                        ৳{(d.value * 500).toLocaleString()}
                      </div>
                    </div>
                    <span className="text-xs text-gray-400 font-medium">{d.day}</span>
                  </div>
                ))}
              </div>
              <div className="flex items-center gap-4 mt-3 pt-3 border-t border-gray-100">
                <div>
                  <p className="text-xs text-gray-500">Total This Week</p>
                  <p className="font-black text-green-700 font-manrope">৳{(stats?.totalEarnings || 24500).toLocaleString()}</p>
                </div>
                <div className="flex items-center gap-1 text-green-600 text-xs font-semibold bg-green-50 px-2 py-1 rounded-full">
                  <span className="material-symbols-outlined text-xs">trending_up</span>+12% vs last week
                </div>
              </div>
            </div>

            {/* Quick actions */}
            <div className="bg-white rounded-2xl p-5 card-shadow border border-gray-100 flex flex-col">
              <h3 className="font-bold text-gray-900 mb-4">Quick Actions</h3>
              <div className="space-y-2 flex-1">
                {[
                  { to: '/farmer/add-product', icon: 'add_circle', label: 'Add New Product', color: 'text-green-700 bg-green-50' },
                  { to: '/farmer/products', icon: 'inventory_2', label: 'Manage Listings', color: 'text-blue-700 bg-blue-50' },
                  { to: '/farmer/pickups', icon: 'local_shipping', label: 'View Pickups', color: 'text-orange-700 bg-orange-50' },
                  { to: '/orders', icon: 'receipt_long', label: 'My Orders', color: 'text-purple-700 bg-purple-50' },
                  { to: '/profile', icon: 'person', label: 'Edit Profile', color: 'text-gray-700 bg-gray-100' },
                ].map(a => (
                  <Link key={a.to} to={a.to}
                    className="flex items-center gap-3 p-3 rounded-xl hover:bg-gray-50 transition-colors group">
                    <div className={`w-9 h-9 rounded-xl ${a.color} flex items-center justify-center flex-shrink-0`}>
                      <span className="material-symbols-outlined text-lg">{a.icon}</span>
                    </div>
                    <span className="text-sm font-semibold text-gray-700 group-hover:text-gray-900">{a.label}</span>
                    <span className="material-symbols-outlined text-gray-300 text-sm ml-auto group-hover:text-gray-500">chevron_right</span>
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* Recent products */}
          {products.length > 0 && (
            <div className="bg-white rounded-2xl card-shadow border border-gray-100 overflow-hidden">
              <div className="p-4 border-b border-gray-100 flex justify-between items-center">
                <h3 className="font-bold text-gray-900">My Recent Listings</h3>
                <Link to="/farmer/products" className="text-green-700 text-sm font-semibold hover:underline flex items-center gap-1">
                  View All <span className="material-symbols-outlined text-sm">arrow_forward</span>
                </Link>
              </div>
              <div className="divide-y divide-gray-100">
                {products.map(p => (
                  <div key={p._id} className="flex items-center gap-4 px-4 py-3 hover:bg-gray-50 transition-colors">
                    <img src={p.images?.[0]} alt={p.name} className="w-12 h-12 rounded-xl object-cover flex-shrink-0 bg-gray-100" />
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-gray-900 text-sm truncate">{p.name}</p>
                      <p className="text-gray-500 text-xs">{p.stock} {p.unit} available</p>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-green-700 text-sm">৳{p.price}/{p.unit}</p>
                      <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${p.status === 'listed' ? 'bg-green-100 text-green-700' : 'bg-orange-100 text-orange-700'}`}>
                        {p.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Recent orders */}
          <div className="bg-white rounded-2xl card-shadow border border-gray-100 overflow-hidden">
            <div className="p-4 border-b border-gray-100 flex justify-between items-center">
              <h3 className="font-bold text-gray-900">Recent Orders</h3>
              <Link to="/orders" className="text-green-700 text-sm font-semibold hover:underline flex items-center gap-1">
                View All <span className="material-symbols-outlined text-sm">arrow_forward</span>
              </Link>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead className="bg-gray-50 text-xs font-bold text-gray-500 uppercase tracking-wider">
                  <tr>
                    <th className="px-4 py-3">Order ID</th>
                    <th className="px-4 py-3 hidden sm:table-cell">Items</th>
                    <th className="px-4 py-3">Amount</th>
                    <th className="px-4 py-3">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {loading ? (
                    <tr><td colSpan={4} className="px-4 py-6 text-center"><div className="w-5 h-5 border-2 border-green-700 border-t-transparent rounded-full animate-spin mx-auto" /></td></tr>
                  ) : orders.length === 0 ? (
                    <tr><td colSpan={4} className="px-4 py-8 text-center text-gray-400 text-sm">No orders yet</td></tr>
                  ) : orders.map(o => (
                    <tr key={o._id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-4 py-3 font-semibold text-gray-900 text-sm">{o.orderId}</td>
                      <td className="px-4 py-3 text-gray-600 text-sm hidden sm:table-cell max-w-[180px] truncate">{o.items.map(i => i.name).join(', ')}</td>
                      <td className="px-4 py-3 font-bold text-green-700 text-sm">৳{o.totalAmount.toLocaleString()}</td>
                      <td className="px-4 py-3">
                        <span className={`text-xs font-bold px-2 py-1 rounded-full ${statusColors[o.status] || 'bg-gray-100 text-gray-700'}`}>
                          {o.status.replace(/_/g, ' ')}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </main>
      </div>

      <DashboardMobileNav links={farmerLinks} />
    </div>
  );
}
