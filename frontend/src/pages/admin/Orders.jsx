import { useEffect, useState } from 'react';
import api from '../../api/axios';
import SideNav from '../../components/SideNav';
import { useAuth } from '../../context/AuthContext';
import toast from 'react-hot-toast';

const adminLinks = [
  { to: '/admin/dashboard', icon: 'dashboard', label: 'Dashboard' },
  { to: '/admin/orders', icon: 'inventory_2', label: 'Orders' },
  { to: '/admin/hubs', icon: 'hub', label: 'Hubs' },
  { to: '/admin/batches', icon: 'local_shipping', label: 'Batches' },
  { to: '/admin/products', icon: 'grass', label: 'Products' },
];

const statusOptions = ['placed', 'collected', 'at_hub', 'out_for_delivery', 'delivered', 'cancelled'];
const statusStyle = { placed: 'bg-blue-100 text-blue-700', collected: 'bg-gray-100 text-gray-700', at_hub: 'bg-orange-100 text-orange-700', out_for_delivery: 'bg-yellow-100 text-yellow-700', delivered: 'bg-green-100 text-green-700', cancelled: 'bg-red-100 text-red-700' };

export default function AdminOrders() {
  const { user } = useAuth();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');

  useEffect(() => {
    api.get(`/orders${filter ? `?status=${filter}` : ''}`).then(r => setOrders(r.data)).finally(() => setLoading(false));
  }, [filter]);

  const updateStatus = async (id, status) => {
    await api.put(`/orders/${id}/status`, { status, note: `Status updated to ${status}` });
    setOrders(prev => prev.map(o => o._id === id ? { ...o, status } : o));
    toast.success('Status updated');
  };

  return (
    <div className="flex min-h-screen bg-gray-50">
      <SideNav links={adminLinks} title="KrishiMart Admin" subtitle="Bangladesh Region" avatar={user?.avatar} />
      <div className="flex-1 md:ml-64 p-6">
        <div className="max-w-6xl mx-auto">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h1 className="text-2xl font-bold text-gray-900 font-manrope">Orders Management</h1>
              <p className="text-gray-500 text-sm mt-1">Track and manage active logistics pipelines.</p>
            </div>
            <button className="btn-outline flex items-center gap-2 text-sm py-2 px-4">
              <span className="material-symbols-outlined text-sm">download</span>Export Report
            </button>
          </div>

          {/* Filters */}
          <div className="bg-white rounded-2xl p-4 card-shadow mb-5 flex flex-wrap gap-3">
            <button onClick={() => setFilter('')} className={`px-4 py-2 rounded-full text-sm font-semibold transition-colors ${!filter ? 'bg-green-700 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}>All</button>
            {statusOptions.map(s => (
              <button key={s} onClick={() => setFilter(s)} className={`px-4 py-2 rounded-full text-sm font-semibold transition-colors capitalize ${filter === s ? 'bg-green-700 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}>
                {s.replace(/_/g, ' ')}
              </button>
            ))}
          </div>

          <div className="bg-white rounded-2xl card-shadow border border-gray-100 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead className="bg-gray-50 text-xs font-bold text-gray-500 uppercase tracking-wider">
                  <tr>
                    <th className="px-5 py-3">Order ID</th>
                    <th className="px-5 py-3">Customer</th>
                    <th className="px-5 py-3">Items</th>
                    <th className="px-5 py-3">Amount</th>
                    <th className="px-5 py-3">Status</th>
                    <th className="px-5 py-3">Update</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {loading ? (
                    <tr><td colSpan={6} className="px-5 py-8 text-center"><div className="w-6 h-6 border-2 border-green-700 border-t-transparent rounded-full animate-spin mx-auto" /></td></tr>
                  ) : orders.map(o => (
                    <tr key={o._id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-5 py-4 font-bold text-gray-900 text-sm">{o.orderId}</td>
                      <td className="px-5 py-4 text-gray-600 text-sm">{o.customerName || o.customer?.name}</td>
                      <td className="px-5 py-4 text-gray-600 text-sm max-w-[200px] truncate">{o.items.map(i => i.name).join(', ')}</td>
                      <td className="px-5 py-4 font-bold text-green-700">৳{o.totalAmount.toLocaleString()}</td>
                      <td className="px-5 py-4">
                        <span className={`text-xs font-bold px-2 py-1 rounded-full ${statusStyle[o.status] || 'bg-gray-100 text-gray-600'}`}>
                          {o.status.replace(/_/g, ' ')}
                        </span>
                      </td>
                      <td className="px-5 py-4">
                        <select value={o.status} onChange={e => updateStatus(o._id, e.target.value)}
                          className="text-xs border border-gray-200 rounded-lg px-2 py-1 bg-white focus:border-green-500 outline-none">
                          {statusOptions.map(s => <option key={s} value={s}>{s.replace(/_/g, ' ')}</option>)}
                        </select>
                      </td>
                    </tr>
                  ))}
                  {!loading && orders.length === 0 && <tr><td colSpan={6} className="px-5 py-8 text-center text-gray-400">No orders found</td></tr>}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
