import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../../api/axios';
import SideNav from '../../components/SideNav';
import DashboardMobileNav from '../../components/DashboardMobileNav';
import { useAuth } from '../../context/AuthContext';
import toast from 'react-hot-toast';

const farmerLinks = [
  { to: '/farmer/dashboard', icon: 'dashboard', label: 'Dashboard' },
  { to: '/farmer/products', icon: 'inventory_2', label: 'Products' },
  { to: '/farmer/add-product', icon: 'add_circle', label: 'Add' },
  { to: '/farmer/pickups', icon: 'local_shipping', label: 'Pickups' },
];

export default function MyProducts() {
  const { user } = useAuth();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/products/farmer/mine').then(r => setProducts(r.data)).finally(() => setLoading(false));
  }, []);

  const handleDelete = async (id) => {
    if (!confirm('Delete this product?')) return;
    await api.delete(`/products/${id}`);
    setProducts(p => p.filter(x => x._id !== id));
    toast.success('Product deleted');
  };

  const statusStyle = { listed: 'bg-green-100 text-green-700', pending: 'bg-orange-100 text-orange-700', rejected: 'bg-red-100 text-red-700', sold_out: 'bg-gray-100 text-gray-600' };

  return (
    <div className="flex min-h-screen bg-gray-50">
      <SideNav links={farmerLinks} title={user?.name || 'Farmer'} subtitle="Verified Producer" avatar={user?.avatar} />
      <div className="flex-1 md:ml-64 p-6 pb-24 md:pb-6">
        <div className="max-w-5xl mx-auto">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h1 className="text-2xl font-bold text-gray-900 font-manrope">Manage Products</h1>
              <p className="text-gray-500 text-sm mt-1">View and update your active marketplace listings.</p>
            </div>
            <Link to="/farmer/add-product" className="btn-primary flex items-center gap-2 text-sm">
              <span className="material-symbols-outlined text-sm">add_circle</span>Add New
            </Link>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {[...Array(3)].map((_, i) => <div key={i} className="h-72 bg-gray-200 rounded-2xl animate-pulse" />)}
            </div>
          ) : products.length === 0 ? (
            <div className="text-center py-20">
              <span className="material-symbols-outlined text-6xl text-gray-300">inventory_2</span>
              <p className="text-gray-500 mt-3">No products yet.</p>
              <Link to="/farmer/add-product" className="btn-primary mt-4 inline-block">Add Your First Product</Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {products.map(p => (
                <div key={p._id} className="bg-white rounded-2xl overflow-hidden card-shadow border border-gray-100">
                  <div className="relative h-44">
                    <img src={p.images?.[0] || 'https://images.unsplash.com/photo-1540420773420-3366772f4999?w=400'}
                      alt={p.name} className="w-full h-full object-cover" />
                    <span className={`absolute top-3 right-3 text-xs font-bold px-2 py-1 rounded-full ${statusStyle[p.status] || 'bg-gray-100 text-gray-600'}`}>
                      {p.status}
                    </span>
                    {p.stock <= 20 && <div className="absolute bottom-0 left-0 right-0 bg-red-600 text-white text-xs text-center py-1 font-semibold">Low Stock Alert</div>}
                  </div>
                  <div className="p-4">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="font-bold text-gray-900 text-sm">{p.name}</h3>
                      <button onClick={() => handleDelete(p._id)} className="text-red-400 hover:text-red-600 p-1">
                        <span className="material-symbols-outlined text-sm">delete</span>
                      </button>
                    </div>
                    <div className="bg-green-50 inline-block px-3 py-1 rounded-lg mb-3">
                      <span className="text-lg font-black text-green-800 font-manrope">৳{p.price}</span>
                      <span className="text-xs text-gray-500 ml-1">/{p.unit}</span>
                    </div>
                    <div className="space-y-1 text-xs text-gray-500 border-t border-gray-100 pt-3">
                      <div className="flex justify-between">
                        <span className="flex items-center gap-1"><span className="material-symbols-outlined text-xs">inventory_2</span>Stock</span>
                        <span className={`font-semibold ${p.stock <= 20 ? 'text-red-600' : 'text-gray-900'}`}>{p.stock} {p.unit}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="flex items-center gap-1"><span className="material-symbols-outlined text-xs">location_on</span>Location</span>
                        <span className="font-semibold text-gray-900">{p.district}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
      <DashboardMobileNav links={farmerLinks} />
    </div>
  );
}
