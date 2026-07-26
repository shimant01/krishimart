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

const statusStyle = { building: 'bg-gray-100 text-gray-600', assigned: 'bg-purple-100 text-purple-700', en_route: 'bg-orange-100 text-orange-700', sorting: 'bg-blue-100 text-blue-700', completed: 'bg-green-100 text-green-700' };

export default function AdminBatches() {
  const { user } = useAuth();
  const [batches, setBatches] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ vanId: '', route: '', driver: '', totalWeight: 0, totalVolume: 0 });

  useEffect(() => {
    api.get('/batches').then(r => setBatches(r.data)).finally(() => setLoading(false));
  }, []);

  const handleCreate = async (e) => {
    e.preventDefault();
    try {
      const { data } = await api.post('/batches', form);
      setBatches(prev => [data, ...prev]);
      setShowForm(false);
      toast.success('Batch created!');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to create batch');
    }
  };

  const updateStatus = async (id, status) => {
    await api.put(`/batches/${id}`, { status });
    setBatches(prev => prev.map(b => b._id === id ? { ...b, status } : b));
    toast.success('Batch status updated');
  };

  return (
    <div className="flex min-h-screen bg-gray-50">
      <SideNav links={adminLinks} title="KrishiMart Admin" subtitle="Bangladesh Region" avatar={user?.avatar} />
      <div className="flex-1 md:ml-64 p-6">
        <div className="max-w-5xl mx-auto">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h1 className="text-2xl font-bold text-gray-900 font-manrope">Delivery Batches</h1>
              <p className="text-gray-500 text-sm mt-1">Group farmer collections into van loads for transport.</p>
            </div>
            <button onClick={() => setShowForm(!showForm)} className="btn-primary flex items-center gap-2 text-sm">
              <span className="material-symbols-outlined text-sm">add</span>Create Batch
            </button>
          </div>

          {showForm && (
            <form onSubmit={handleCreate} className="bg-white rounded-2xl p-5 card-shadow mb-5 grid grid-cols-2 md:grid-cols-3 gap-4">
              <div>
                <label className="text-xs font-bold text-gray-500 uppercase tracking-wider block mb-1">Van ID</label>
                <input type="text" value={form.vanId} onChange={e => setForm({ ...form, vanId: e.target.value })}
                  placeholder="Van-04" className="w-full px-3 py-2 border border-gray-200 rounded-xl text-sm bg-gray-50 focus:bg-white" required />
              </div>
              <div>
                <label className="text-xs font-bold text-gray-500 uppercase tracking-wider block mb-1">Route</label>
                <input type="text" value={form.route} onChange={e => setForm({ ...form, route: e.target.value })}
                  placeholder="Bogra → Dhaka" className="w-full px-3 py-2 border border-gray-200 rounded-xl text-sm bg-gray-50 focus:bg-white" required />
              </div>
              <div>
                <label className="text-xs font-bold text-gray-500 uppercase tracking-wider block mb-1">Driver</label>
                <input type="text" value={form.driver} onChange={e => setForm({ ...form, driver: e.target.value })}
                  placeholder="Driver name" className="w-full px-3 py-2 border border-gray-200 rounded-xl text-sm bg-gray-50 focus:bg-white" />
              </div>
              <div className="col-span-2 md:col-span-3 flex gap-3 justify-end">
                <button type="button" onClick={() => setShowForm(false)} className="btn-outline text-sm py-2 px-4">Cancel</button>
                <button type="submit" className="btn-primary text-sm py-2 px-4">Create Batch</button>
              </div>
            </form>
          )}

          <div className="bg-white rounded-2xl card-shadow border border-gray-100 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead className="bg-gray-50 text-xs font-bold text-gray-500 uppercase tracking-wider">
                  <tr>
                    <th className="px-5 py-3">Batch ID</th>
                    <th className="px-5 py-3">Route</th>
                    <th className="px-5 py-3">Vehicle / Driver</th>
                    <th className="px-5 py-3">Weight</th>
                    <th className="px-5 py-3">Status</th>
                    <th className="px-5 py-3">Update</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {loading ? (
                    <tr><td colSpan={6} className="px-5 py-8 text-center"><div className="w-6 h-6 border-2 border-green-700 border-t-transparent rounded-full animate-spin mx-auto" /></td></tr>
                  ) : batches.map(b => (
                    <tr key={b._id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-5 py-4 font-bold text-green-700 text-sm">{b.batchId}</td>
                      <td className="px-5 py-4 text-gray-700 text-sm">{b.route}</td>
                      <td className="px-5 py-4 text-gray-600 text-sm">{b.vanId} ({b.driver || 'TBD'})</td>
                      <td className="px-5 py-4 text-gray-600 text-sm">{b.totalWeight} kg</td>
                      <td className="px-5 py-4">
                        <span className={`text-xs font-bold px-2 py-1 rounded-full ${statusStyle[b.status] || 'bg-gray-100 text-gray-600'}`}>
                          {b.status.replace(/_/g, ' ')}
                        </span>
                      </td>
                      <td className="px-5 py-4">
                        <select value={b.status} onChange={e => updateStatus(b._id, e.target.value)}
                          className="text-xs border border-gray-200 rounded-lg px-2 py-1 bg-white focus:border-green-500 outline-none">
                          {['building', 'assigned', 'en_route', 'sorting', 'completed'].map(s => <option key={s} value={s}>{s.replace(/_/g, ' ')}</option>)}
                        </select>
                      </td>
                    </tr>
                  ))}
                  {!loading && batches.length === 0 && <tr><td colSpan={6} className="px-5 py-8 text-center text-gray-400">No batches found</td></tr>}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
