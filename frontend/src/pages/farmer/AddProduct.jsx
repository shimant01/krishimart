import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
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

const categories = ['Rice & Grains', 'Vegetables', 'Fruits', 'Fish', 'Spices', 'Pulses', 'Dairy'];

export default function AddProduct() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: '', description: '', price: '', unit: 'kg', category: 'Vegetables',
    stock: '', district: user?.district || '', location: user?.farmLocation || '',
    harvestDate: '', isOrganic: false,
    images: ['https://images.unsplash.com/photo-1540420773420-3366772f4999?w=400'],
  });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await api.post('/products', { ...form, farmerName: user.name, price: Number(form.price), stock: Number(form.stock) });
      toast.success('Product submitted for approval!');
      navigate('/farmer/products');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to add product');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen bg-gray-50">
      <SideNav links={farmerLinks} title={user?.name || 'Farmer'} subtitle="Verified Producer" avatar={user?.avatar} />
      <div className="flex-1 md:ml-64 pt-6 pb-24 md:pb-12 px-4 md:px-6">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-2xl font-bold text-gray-900 font-manrope mb-1">Add New Product</h1>
          <p className="text-gray-500 text-sm mb-6">Fill in the details to list your fresh harvest on KrishiMart.</p>

          <form onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
              {/* Main info */}
              <div className="lg:col-span-2 space-y-5">
                <div className="bg-white rounded-2xl p-6 card-shadow">
                  <h2 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
                    <span className="material-symbols-outlined text-green-700">inventory_2</span>Product Information
                  </h2>
                  <div className="space-y-4">
                    <div>
                      <label className="text-xs font-bold text-gray-500 uppercase tracking-wider block mb-1">Product Name</label>
                      <input type="text" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })}
                        placeholder="e.g., Miniket Rice" className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm bg-gray-50 focus:bg-white" required />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="text-xs font-bold text-gray-500 uppercase tracking-wider block mb-1">Category</label>
                        <select value={form.category} onChange={e => setForm({ ...form, category: e.target.value })}
                          className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm bg-gray-50 focus:bg-white">
                          {categories.map(c => <option key={c}>{c}</option>)}
                        </select>
                      </div>
                      <div>
                        <label className="text-xs font-bold text-gray-500 uppercase tracking-wider block mb-1">Harvest Date</label>
                        <input type="date" value={form.harvestDate} onChange={e => setForm({ ...form, harvestDate: e.target.value })}
                          className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm bg-gray-50 focus:bg-white" />
                      </div>
                    </div>
                    <div>
                      <label className="text-xs font-bold text-gray-500 uppercase tracking-wider block mb-1">Description</label>
                      <textarea value={form.description} onChange={e => setForm({ ...form, description: e.target.value })}
                        placeholder="Describe the quality, aroma, and processing methods..." rows={3}
                        className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm bg-gray-50 focus:bg-white resize-none" required />
                    </div>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input type="checkbox" checked={form.isOrganic} onChange={e => setForm({ ...form, isOrganic: e.target.checked })} className="accent-green-700 w-4 h-4" />
                      <span className="text-sm text-gray-700 font-medium">This product is organically grown</span>
                    </label>
                  </div>
                </div>

                <div className="bg-white rounded-2xl p-6 card-shadow">
                  <h2 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
                    <span className="material-symbols-outlined text-green-700">payments</span>Pricing & Stock
                  </h2>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs font-bold text-gray-500 uppercase tracking-wider block mb-1">Price per Unit (৳)</label>
                      <div className="flex items-center">
                        <span className="px-3 py-3 bg-green-50 text-green-700 font-bold rounded-l-xl border border-r-0 border-gray-200">৳</span>
                        <input type="number" value={form.price} onChange={e => setForm({ ...form, price: e.target.value })}
                          placeholder="60" className="flex-1 px-4 py-3 border border-gray-200 rounded-r-xl text-sm bg-gray-50 focus:bg-white" required min={1} />
                      </div>
                    </div>
                    <div>
                      <label className="text-xs font-bold text-gray-500 uppercase tracking-wider block mb-1">Available Quantity</label>
                      <div className="flex items-center">
                        <input type="number" value={form.stock} onChange={e => setForm({ ...form, stock: e.target.value })}
                          placeholder="500" className="flex-1 px-4 py-3 border border-gray-200 rounded-l-xl text-sm bg-gray-50 focus:bg-white" required min={1} />
                        <span className="px-3 py-3 bg-green-50 text-green-700 font-bold rounded-r-xl border border-l-0 border-gray-200">kg</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right column */}
              <div className="space-y-5">
                <div className="bg-white rounded-2xl p-6 card-shadow">
                  <h2 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
                    <span className="material-symbols-outlined text-green-700">image</span>Product Image URL
                  </h2>
                  <input type="url" value={form.images[0]} onChange={e => setForm({ ...form, images: [e.target.value] })}
                    placeholder="https://..." className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm bg-gray-50 focus:bg-white mb-3" />
                  {form.images[0] && <img src={form.images[0]} alt="preview" className="w-full h-32 object-cover rounded-xl" onError={e => e.target.style.display = 'none'} />}
                </div>

                <div className="bg-white rounded-2xl p-6 card-shadow">
                  <h2 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
                    <span className="material-symbols-outlined text-green-700">location_on</span>Farm Location
                  </h2>
                  <div className="space-y-3">
                    <div>
                      <label className="text-xs font-bold text-gray-500 uppercase tracking-wider block mb-1">Location</label>
                      <input type="text" value={form.location} onChange={e => setForm({ ...form, location: e.target.value })}
                        placeholder="Village, Upazila" className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm bg-gray-50 focus:bg-white" />
                    </div>
                    <div>
                      <label className="text-xs font-bold text-gray-500 uppercase tracking-wider block mb-1">District</label>
                      <select value={form.district} onChange={e => setForm({ ...form, district: e.target.value })}
                        className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm bg-gray-50 focus:bg-white">
                        {['Bogura', 'Rajshahi', 'Dinajpur', 'Rangpur', 'Dhaka', 'Gazipur', 'Sylhet', 'Chittagong', 'Faridpur'].map(d => <option key={d}>{d}</option>)}
                      </select>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-6 bg-white rounded-2xl p-5 card-shadow flex flex-col md:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-orange-50 flex items-center justify-center text-orange-600">
                  <span className="material-symbols-outlined">visibility</span>
                </div>
                <div>
                  <p className="font-bold text-gray-900 text-sm">Listing Status</p>
                  <p className="text-xs text-gray-500">Ready to be published after admin approval</p>
                </div>
              </div>
              <div className="flex gap-3">
                <button type="button" onClick={() => navigate('/farmer/products')} className="btn-outline text-sm py-2.5 px-6">Cancel</button>
                <button type="submit" disabled={loading} className="btn-primary flex items-center gap-2 disabled:opacity-60">
                  {loading ? <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" /> : <>Submit for Approval <span className="material-symbols-outlined text-sm">send</span></>}
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>
      <DashboardMobileNav links={farmerLinks} />
    </div>
  );
}
