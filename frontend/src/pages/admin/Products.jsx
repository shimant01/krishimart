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

const statusStyle = { listed: 'bg-green-100 text-green-700', pending: 'bg-orange-100 text-orange-700', rejected: 'bg-red-100 text-red-700', sold_out: 'bg-gray-100 text-gray-600' };

export default function AdminProducts() {
  const { user } = useAuth();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/products?status=pending&limit=50').then(r => {
      setProducts(r.data.products);
    }).catch(() => {
      // fallback: fetch all listed too
      api.get('/products?limit=50').then(r => setProducts(r.data.products));
    }).finally(() => setLoading(false));
  }, []);

  const approve = async (id) => {
    await api.put(`/products/${id}`, { status: 'listed' });
    setProducts(prev => prev.map(p => p._id === id ? { ...p, status: 'listed' } : p));
    toast.success('Product approved!');
  };

  const reject = async (id) => {
    await api.put(`/products/${id}`, { status: 'rejected' });
    setProducts(prev => prev.map(p => p._id === id ? { ...p, status: 'rejected' } : p));
    toast.success('Product rejected');
  };

  return (
    <div className="flex min-h-screen bg-gray-50">
      <SideNav links={adminLinks} title="KrishiMart Admin" subtitle="Bangladesh Region" avatar={user?.avatar} />
      <div className="flex-1 md:ml-64 p-6">
        <div className="max-w-5xl mx-auto">
          <h1 className="text-2xl font-bold text-gray-900 font-manrope mb-1">Product Approvals</h1>
          <p className="text-gray-500 text-sm mb-6">Review and approve farmer product listings.</p>

          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {[...Array(3)].map((_, i) => <div key={i} className="h-72 bg-gray-200 rounded-2xl animate-pulse" />)}
            </div>
          ) : products.length === 0 ? (
            <div className="text-center py-20">
              <span className="material-symbols-outlined text-6xl text-gray-300">check_circle</span>
              <p className="text-gray-500 mt-3">No pending products to review.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {products.map(p => (
                <div key={p._id} className="bg-white rounded-2xl overflow-hidden card-shadow border border-gray-100">
                  <div className="relative h-44">
                    <img src={p.images?.[0] || 'https://images.unsplash.com/photo-1540420773420-3366772f4999?w=400'}
                      alt={p.name} className="w-full h-full object-cover" />
                    <span className={`absolute top-3 right-3 text-xs font-bold px-2 py-1 rounded-full ${statusStyle[p.status]}`}>{p.status}</span>
                  </div>
                  <div className="p-4">
                    <h3 className="font-bold text-gray-900 mb-1">{p.name}</h3>
                    <p className="text-xs text-gray-500 mb-1">By {p.farmerName} • {p.district}</p>
                    <p className="text-sm text-gray-600 mb-3 line-clamp-2">{p.description}</p>
                    <div className="flex justify-between items-center mb-3">
                      <span className="text-lg font-black text-green-700 font-manrope">৳{p.price}/{p.unit}</span>
                      <span className="text-xs text-gray-500">{p.stock} {p.unit} available</span>
                    </div>
                    {p.status === 'pending' && (
                      <div className="flex gap-2">
                        <button onClick={() => approve(p._id)} className="flex-1 bg-green-700 text-white py-2 rounded-xl text-sm font-semibold hover:bg-green-800 transition-colors">Approve</button>
                        <button onClick={() => reject(p._id)} className="flex-1 border border-red-200 text-red-600 py-2 rounded-xl text-sm font-semibold hover:bg-red-50 transition-colors">Reject</button>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
