import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom';
import api from '../api/axios';
import toast from 'react-hot-toast';
import Footer from '../components/Footer';

const districts = ['Dhaka', 'Bogura', 'Rajshahi', 'Dinajpur', 'Rangpur', 'Sylhet', 'Chittagong', 'Gazipur', 'Faridpur'];

export default function Profile() {
  const { user, logout } = useAuth();
  const [form, setForm] = useState({
    name: user?.name || '',
    phone: user?.phone || '',
    district: user?.district || '',
    address: user?.address || '',
    farmName: user?.farmName || '',
    farmLocation: user?.farmLocation || '',
  });
  const [saving, setSaving] = useState(false);
  const [tab, setTab] = useState('profile');

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const { data } = await api.put('/auth/profile', form);
      // update local storage
      const stored = JSON.parse(localStorage.getItem('user') || '{}');
      localStorage.setItem('user', JSON.stringify({ ...stored, ...data }));
      toast.success('Profile updated!');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to update profile');
    } finally {
      setSaving(false);
    }
  };

  const roleColor = { farmer: 'bg-green-100 text-green-700', customer: 'bg-blue-100 text-blue-700', admin: 'bg-purple-100 text-purple-700' };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-6 py-10">
        {/* Header card */}
        <div className="bg-white rounded-2xl p-6 card-shadow mb-6 flex flex-col sm:flex-row items-center sm:items-start gap-5">
          <div className="relative">
            {user?.avatar
              ? <img src={user.avatar} alt="" className="w-20 h-20 rounded-full object-cover border-4 border-green-100" />
              : <div className="w-20 h-20 rounded-full bg-green-700 text-white flex items-center justify-center text-3xl font-black">{user?.name?.[0]}</div>}
            <span className={`absolute -bottom-1 -right-1 text-xs font-bold px-2 py-0.5 rounded-full capitalize ${roleColor[user?.role] || 'bg-gray-100 text-gray-600'}`}>
              {user?.role}
            </span>
          </div>
          <div className="flex-1 text-center sm:text-left">
            <h1 className="text-2xl font-black text-gray-900 font-manrope">{user?.name}</h1>
            <p className="text-gray-500 text-sm mt-0.5">{user?.email}</p>
            {user?.farmName && <p className="text-green-700 text-sm font-semibold mt-1 flex items-center gap-1 justify-center sm:justify-start"><span className="material-symbols-outlined text-sm">agriculture</span>{user.farmName}</p>}
          </div>
          <div className="flex gap-2">
            {user?.role === 'farmer' && (
              <Link to="/farmer/dashboard" className="btn-primary text-sm py-2 px-4 flex items-center gap-1">
                <span className="material-symbols-outlined text-sm">dashboard</span>Dashboard
              </Link>
            )}
            {user?.role === 'admin' && (
              <Link to="/admin/dashboard" className="btn-primary text-sm py-2 px-4 flex items-center gap-1">
                <span className="material-symbols-outlined text-sm">admin_panel_settings</span>Admin
              </Link>
            )}
            <button onClick={logout} className="btn-outline text-sm py-2 px-4 flex items-center gap-1 border-red-200 text-red-600 hover:bg-red-50">
              <span className="material-symbols-outlined text-sm">logout</span>Logout
            </button>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-1 bg-white rounded-xl p-1 card-shadow mb-6 w-fit">
          {['profile', 'orders', 'security'].map(t => (
            <button key={t} onClick={() => setTab(t)}
              className={`px-5 py-2 rounded-lg text-sm font-semibold capitalize transition-all ${tab === t ? 'bg-green-700 text-white shadow-sm' : 'text-gray-600 hover:text-gray-900'}`}>
              {t}
            </button>
          ))}
        </div>

        {tab === 'profile' && (
          <form onSubmit={handleSave} className="bg-white rounded-2xl p-6 card-shadow">
            <h2 className="font-bold text-gray-900 mb-5 flex items-center gap-2">
              <span className="material-symbols-outlined text-green-700">person</span>Personal Information
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
              <div>
                <label className="text-xs font-bold text-gray-500 uppercase tracking-wider block mb-1">Full Name</label>
                <input type="text" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm bg-gray-50 focus:bg-white" />
              </div>
              <div>
                <label className="text-xs font-bold text-gray-500 uppercase tracking-wider block mb-1">Phone</label>
                <input type="tel" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })}
                  placeholder="01XXXXXXXXX" className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm bg-gray-50 focus:bg-white" />
              </div>
              <div>
                <label className="text-xs font-bold text-gray-500 uppercase tracking-wider block mb-1">District</label>
                <select value={form.district} onChange={e => setForm({ ...form, district: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm bg-gray-50 focus:bg-white">
                  <option value="">Select District</option>
                  {districts.map(d => <option key={d}>{d}</option>)}
                </select>
              </div>
              <div>
                <label className="text-xs font-bold text-gray-500 uppercase tracking-wider block mb-1">Delivery Address</label>
                <input type="text" value={form.address} onChange={e => setForm({ ...form, address: e.target.value })}
                  placeholder="Street, Area" className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm bg-gray-50 focus:bg-white" />
              </div>
            </div>

            {user?.role === 'farmer' && (
              <>
                <h3 className="font-bold text-gray-900 mb-4 mt-6 flex items-center gap-2">
                  <span className="material-symbols-outlined text-green-700">agriculture</span>Farm Details
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                  <div>
                    <label className="text-xs font-bold text-gray-500 uppercase tracking-wider block mb-1">Farm Name</label>
                    <input type="text" value={form.farmName} onChange={e => setForm({ ...form, farmName: e.target.value })}
                      className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm bg-gray-50 focus:bg-white" />
                  </div>
                  <div>
                    <label className="text-xs font-bold text-gray-500 uppercase tracking-wider block mb-1">Farm Location</label>
                    <input type="text" value={form.farmLocation} onChange={e => setForm({ ...form, farmLocation: e.target.value })}
                      placeholder="Village, Upazila" className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm bg-gray-50 focus:bg-white" />
                  </div>
                </div>
              </>
            )}

            <div className="flex justify-end mt-2">
              <button type="submit" disabled={saving} className="btn-primary flex items-center gap-2 disabled:opacity-60">
                {saving ? <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" /> : <span className="material-symbols-outlined text-sm">save</span>}
                Save Changes
              </button>
            </div>
          </form>
        )}

        {tab === 'orders' && <OrdersTab />}

        {tab === 'security' && (
          <div className="bg-white rounded-2xl p-6 card-shadow">
            <h2 className="font-bold text-gray-900 mb-5 flex items-center gap-2">
              <span className="material-symbols-outlined text-green-700">lock</span>Security
            </h2>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl border border-gray-100">
                <div className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-green-700">email</span>
                  <div>
                    <p className="font-semibold text-gray-900 text-sm">Email Address</p>
                    <p className="text-gray-500 text-xs">{user?.email}</p>
                  </div>
                </div>
                <span className="text-xs bg-green-100 text-green-700 font-bold px-2 py-1 rounded-full">Verified</span>
              </div>
              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl border border-gray-100">
                <div className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-gray-500">lock</span>
                  <div>
                    <p className="font-semibold text-gray-900 text-sm">Password</p>
                    <p className="text-gray-500 text-xs">Last changed: Never</p>
                  </div>
                </div>
                <button className="text-green-700 text-sm font-semibold hover:underline">Change</button>
              </div>
              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl border border-gray-100">
                <div className="flex items-center gap-3">
                  <svg className="w-5 h-5" viewBox="0 0 24 24"><path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/><path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/><path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/><path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/></svg>
                  <div>
                    <p className="font-semibold text-gray-900 text-sm">Google Account</p>
                    <p className="text-gray-500 text-xs">{user?.firebaseUid ? 'Connected' : 'Not connected'}</p>
                  </div>
                </div>
                <span className={`text-xs font-bold px-2 py-1 rounded-full ${user?.firebaseUid ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'}`}>
                  {user?.firebaseUid ? 'Connected' : 'Not linked'}
                </span>
              </div>
            </div>
          </div>
        )}
      </div>
      <Footer />
    </div>
  );
}

function OrdersTab() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useState(() => {
    api.get('/orders/my').then(r => setOrders(r.data)).finally(() => setLoading(false));
  }, []);

  const statusStyle = {
    placed: 'bg-blue-100 text-blue-700', collected: 'bg-gray-100 text-gray-700',
    at_hub: 'bg-orange-100 text-orange-700', out_for_delivery: 'bg-yellow-100 text-yellow-700',
    delivered: 'bg-green-100 text-green-700', cancelled: 'bg-red-100 text-red-700',
  };

  if (loading) return <div className="flex justify-center py-10"><div className="w-6 h-6 border-2 border-green-700 border-t-transparent rounded-full animate-spin" /></div>;

  return (
    <div className="bg-white rounded-2xl card-shadow overflow-hidden">
      <div className="p-5 border-b border-gray-100">
        <h2 className="font-bold text-gray-900 flex items-center gap-2">
          <span className="material-symbols-outlined text-green-700">receipt_long</span>Order History
        </h2>
      </div>
      {orders.length === 0 ? (
        <div className="text-center py-16">
          <span className="material-symbols-outlined text-5xl text-gray-300">shopping_bag</span>
          <p className="text-gray-500 mt-2 text-sm">No orders yet.</p>
          <Link to="/marketplace" className="btn-primary mt-4 inline-block text-sm py-2 px-5">Start Shopping</Link>
        </div>
      ) : (
        <div className="divide-y divide-gray-100">
          {orders.map(o => (
            <Link key={o._id} to={`/orders/${o._id}`} className="flex items-center justify-between px-5 py-4 hover:bg-gray-50 transition-colors">
              <div>
                <p className="font-semibold text-gray-900 text-sm">{o.orderId}</p>
                <p className="text-gray-500 text-xs mt-0.5">{o.items.map(i => i.name).join(', ')}</p>
                <p className="text-gray-400 text-xs mt-0.5">{new Date(o.createdAt).toLocaleDateString('en-BD', { year: 'numeric', month: 'short', day: 'numeric' })}</p>
              </div>
              <div className="text-right flex flex-col items-end gap-1">
                <p className="font-black text-green-700 font-manrope">৳{o.totalAmount.toLocaleString()}</p>
                <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${statusStyle[o.status] || 'bg-gray-100 text-gray-600'}`}>
                  {o.status.replace(/_/g, ' ')}
                </span>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
