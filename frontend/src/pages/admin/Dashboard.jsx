import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../../api/axios';
import SideNav from '../../components/SideNav';
import { useAuth } from '../../context/AuthContext';

const adminLinks = [
  { to: '/admin/dashboard', icon: 'dashboard', label: 'Dashboard' },
  { to: '/admin/orders', icon: 'inventory_2', label: 'Orders' },
  { to: '/admin/hubs', icon: 'hub', label: 'Hubs' },
  { to: '/admin/batches', icon: 'local_shipping', label: 'Batches' },
  { to: '/admin/products', icon: 'grass', label: 'Products' },
];

const batchStatusStyle = { en_route: 'bg-orange-100 text-orange-700', sorting: 'bg-blue-100 text-blue-700', completed: 'bg-green-100 text-green-700', building: 'bg-gray-100 text-gray-600', assigned: 'bg-purple-100 text-purple-700' };

export default function AdminDashboard() {
  const { user } = useAuth();
  const [stats, setStats] = useState(null);
  const [batches, setBatches] = useState([]);
  const [hubs, setHubs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([api.get('/stats/admin'), api.get('/batches'), api.get('/hubs')]).then(([s, b, h]) => {
      setStats(s.data);
      setBatches(b.data.slice(0, 5));
      setHubs(h.data.slice(0, 3));
    }).finally(() => setLoading(false));
  }, []);

  const statCards = stats ? [
    { label: 'Total Volume', value: '14,500 kg', icon: 'scale', color: 'text-green-700', bg: 'bg-green-50', sub: '+12% vs yesterday' },
    { label: 'Active Vans', value: stats.activeVans || 42, icon: 'airport_shuttle', color: 'text-blue-700', bg: 'bg-blue-50', sub: 'Out of 50 total fleet' },
    { label: 'Pending Collections', value: stats.pendingCollections || 18, icon: 'pending_actions', color: 'text-orange-700', bg: 'bg-orange-50', sub: 'Requires dispatch' },
    { label: 'Total Revenue', value: `৳${(stats.totalRevenue || 420000).toLocaleString()}`, icon: 'account_balance_wallet', color: 'text-white', bg: 'bg-green-700', sub: 'Estimated for today', dark: true },
  ] : [];

  return (
    <div className="flex min-h-screen bg-gray-50">
      <SideNav links={adminLinks} title="KrishiMart Admin" subtitle="Bangladesh Region" avatar={user?.avatar} />
      <div className="flex-1 md:ml-64">
        <header className="bg-white border-b border-gray-200 px-6 h-16 flex items-center justify-between sticky top-0 z-40">
          <div className="relative hidden md:block">
            <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm">search</span>
            <input placeholder="Search batches, routes, or hubs..." className="pl-10 pr-4 py-2 bg-gray-50 rounded-full text-sm w-72 border border-gray-200 focus:border-green-500 outline-none" />
          </div>
          <div className="flex items-center gap-2">
            <button className="p-2 text-gray-500 hover:bg-gray-50 rounded-full relative">
              <span className="material-symbols-outlined">notifications</span>
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full" />
            </button>
            {user?.avatar ? <img src={user.avatar} alt="" className="w-8 h-8 rounded-full object-cover border border-gray-200" /> : <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center text-green-700 font-bold text-sm">{user?.name?.[0]}</div>}
          </div>
        </header>

        <main className="p-6 max-w-6xl mx-auto">
          <div className="mb-6">
            <h1 className="text-2xl font-bold text-gray-900 font-manrope">Overview</h1>
            <p className="text-gray-500 text-sm mt-1">Live metrics for Bangladesh logistics operations.</p>
          </div>

          {loading ? (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
              {[...Array(4)].map((_, i) => <div key={i} className="h-28 bg-gray-200 rounded-2xl animate-pulse" />)}
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
              {statCards.map(s => (
                <div key={s.label} className={`rounded-2xl p-5 card-shadow ${s.dark ? 'bg-green-700' : 'bg-white border border-gray-100'}`}>
                  <div className={`w-10 h-10 rounded-xl ${s.bg} ${s.color} flex items-center justify-center mb-3 ${s.dark ? 'bg-white/20' : ''}`}>
                    <span className="material-symbols-outlined">{s.icon}</span>
                  </div>
                  <p className={`text-xs font-bold uppercase tracking-wider mb-1 ${s.dark ? 'text-green-200' : 'text-gray-500'}`}>{s.label}</p>
                  <p className={`text-2xl font-black font-manrope ${s.dark ? 'text-white' : 'text-gray-900'}`}>{s.value}</p>
                  <p className={`text-xs mt-1 ${s.dark ? 'text-green-200' : 'text-gray-400'}`}>{s.sub}</p>
                </div>
              ))}
            </div>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 mb-5">
            {/* Chart placeholder */}
            <div className="lg:col-span-2 bg-white rounded-2xl p-5 card-shadow border border-gray-100">
              <div className="flex justify-between items-center mb-4">
                <h3 className="font-bold text-gray-900">Logistics Health</h3>
                <span className="text-xs text-gray-500">Last 7 Days</span>
              </div>
              <div className="flex items-end justify-between gap-2 h-40 border-b border-gray-100 pb-2">
                {[60, 85, 92, 40, 75, 95, 88].map((h, i) => (
                  <div key={i} className="flex flex-col items-center gap-1 flex-1">
                    <div className={`w-full rounded-t-sm transition-all ${i === 3 ? 'bg-orange-400' : 'bg-green-600'}`} style={{ height: `${h}%` }} />
                    <span className="text-xs text-gray-400">{['M', 'T', 'W', 'T', 'F', 'S', 'S'][i]}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Active Hubs */}
            <div className="bg-white rounded-2xl p-5 card-shadow border border-gray-100">
              <h3 className="font-bold text-gray-900 mb-4">Active Hubs</h3>
              <div className="space-y-3">
                {hubs.map(hub => (
                  <div key={hub._id} className="flex items-center justify-between p-3 rounded-xl hover:bg-gray-50 transition-colors cursor-pointer">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-full bg-green-50 flex items-center justify-center relative">
                        <span className="material-symbols-outlined text-green-700 text-sm">warehouse</span>
                        <span className={`absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full border-2 border-white ${hub.status === 'operational' ? 'bg-green-500' : hub.status === 'at_capacity' ? 'bg-red-500' : 'bg-gray-400'}`} />
                      </div>
                      <div>
                        <p className="font-semibold text-gray-900 text-sm">{hub.name}</p>
                        <p className="text-xs text-gray-500">{hub.staffCount} Staff Active</p>
                      </div>
                    </div>
                    <span className="font-bold text-gray-900 text-sm">{hub.currentLoad?.toLocaleString()} <span className="text-xs font-normal text-gray-400">kg</span></span>
                  </div>
                ))}
              </div>
              <Link to="/admin/hubs" className="block text-center text-green-700 text-sm font-semibold mt-3 hover:underline">View All Hubs</Link>
            </div>
          </div>

          {/* Batches table */}
          <div className="bg-white rounded-2xl card-shadow border border-gray-100 overflow-hidden">
            <div className="p-5 border-b border-gray-100 flex justify-between items-center">
              <h3 className="font-bold text-gray-900">Recent Batch Deliveries</h3>
              <Link to="/admin/batches" className="text-green-700 text-sm font-semibold hover:underline">View All</Link>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead className="bg-gray-50 text-xs font-bold text-gray-500 uppercase tracking-wider">
                  <tr>
                    <th className="px-5 py-3">Batch ID</th>
                    <th className="px-5 py-3">Route</th>
                    <th className="px-5 py-3">Vehicle / Driver</th>
                    <th className="px-5 py-3">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {batches.map(b => (
                    <tr key={b._id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-5 py-4 font-bold text-green-700 text-sm">{b.batchId}</td>
                      <td className="px-5 py-4 text-gray-700 text-sm">{b.route}</td>
                      <td className="px-5 py-4 text-gray-600 text-sm">{b.vanId} ({b.driver})</td>
                      <td className="px-5 py-4">
                        <span className={`text-xs font-bold px-2 py-1 rounded-full ${batchStatusStyle[b.status] || 'bg-gray-100 text-gray-600'}`}>
                          {b.status.replace(/_/g, ' ')}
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
    </div>
  );
}
