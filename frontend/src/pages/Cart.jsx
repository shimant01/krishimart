import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import api from '../api/axios';
import toast from 'react-hot-toast';

export default function Cart() {
  const { cart, removeFromCart, updateQty, clearCart, total } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [address, setAddress] = useState(user?.address || '');
  const [district, setDistrict] = useState(user?.district || '');
  const [placing, setPlacing] = useState(false);

  const handleCheckout = async () => {
    if (!user) { navigate('/login'); return; }
    if (!address) { toast.error('Please enter delivery address'); return; }
    setPlacing(true);
    try {
      const items = cart.map(i => ({ product: i._id, name: i.name, price: i.price, quantity: i.qty, unit: i.unit, image: i.images?.[0] }));
      const { data } = await api.post('/orders', { items, totalAmount: total, deliveryAddress: address, district, customerName: user.name });
      clearCart();
      toast.success('Order placed successfully!');
      navigate(`/orders/${data._id}`);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to place order');
    } finally {
      setPlacing(false);
    }
  };

  if (cart.length === 0) return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-4 bg-gray-50">
      <span className="material-symbols-outlined text-7xl text-gray-300">shopping_cart</span>
      <h2 className="text-xl font-bold text-gray-700">Your cart is empty</h2>
      <Link to="/marketplace" className="btn-primary">Browse Marketplace</Link>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50 py-10">
      <div className="max-w-5xl mx-auto px-6">
        <h1 className="text-2xl font-bold text-gray-900 font-manrope mb-6">Your Cart</h1>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Items */}
          <div className="lg:col-span-2 space-y-3">
            {cart.map(item => (
              <div key={item._id} className="bg-white rounded-2xl p-4 card-shadow flex items-center gap-4">
                <img src={item.images?.[0] || 'https://images.unsplash.com/photo-1540420773420-3366772f4999?w=100'}
                  alt={item.name} className="w-16 h-16 rounded-xl object-cover flex-shrink-0" />
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-gray-900 truncate">{item.name}</h3>
                  <p className="text-green-700 font-bold">৳{item.price}/{item.unit}</p>
                </div>
                <div className="flex items-center border border-gray-200 rounded-xl overflow-hidden">
                  <button onClick={() => updateQty(item._id, item.qty - 1)} className="px-3 py-1.5 text-gray-600 hover:bg-gray-50 font-bold">−</button>
                  <span className="px-3 py-1.5 font-semibold text-sm">{item.qty}</span>
                  <button onClick={() => updateQty(item._id, item.qty + 1)} className="px-3 py-1.5 text-gray-600 hover:bg-gray-50 font-bold">+</button>
                </div>
                <div className="text-right min-w-[80px]">
                  <p className="font-bold text-gray-900">৳{(item.price * item.qty).toLocaleString()}</p>
                </div>
                <button onClick={() => removeFromCart(item._id)} className="text-red-400 hover:text-red-600 p-1">
                  <span className="material-symbols-outlined text-sm">delete</span>
                </button>
              </div>
            ))}
          </div>

          {/* Summary */}
          <div className="bg-white rounded-2xl p-6 card-shadow h-fit">
            <h3 className="font-bold text-gray-900 mb-4">Order Summary</h3>
            <div className="space-y-2 mb-4 text-sm">
              {cart.map(i => (
                <div key={i._id} className="flex justify-between text-gray-600">
                  <span>{i.name} × {i.qty}</span>
                  <span>৳{(i.price * i.qty).toLocaleString()}</span>
                </div>
              ))}
            </div>
            <div className="border-t border-gray-100 pt-3 mb-4">
              <div className="flex justify-between font-bold text-gray-900">
                <span>Total</span>
                <span className="text-green-700 text-lg">৳{total.toLocaleString()}</span>
              </div>
            </div>

            <div className="space-y-3 mb-4">
              <div>
                <label className="text-xs font-bold text-gray-500 uppercase tracking-wider block mb-1">Delivery Address</label>
                <textarea value={address} onChange={e => setAddress(e.target.value)}
                  placeholder="Enter full delivery address" rows={2}
                  className="w-full px-3 py-2 border border-gray-200 rounded-xl text-sm bg-gray-50 focus:bg-white resize-none" />
              </div>
              <div>
                <label className="text-xs font-bold text-gray-500 uppercase tracking-wider block mb-1">District</label>
                <select value={district} onChange={e => setDistrict(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-200 rounded-xl text-sm bg-gray-50 focus:bg-white">
                  <option value="">Select District</option>
                  {['Dhaka', 'Bogura', 'Rajshahi', 'Dinajpur', 'Rangpur', 'Sylhet', 'Chittagong', 'Gazipur'].map(d => <option key={d}>{d}</option>)}
                </select>
              </div>
            </div>

            <button onClick={handleCheckout} disabled={placing}
              className="w-full btn-primary flex items-center justify-center gap-2 disabled:opacity-60">
              {placing ? <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" /> : <>Place Order <span className="material-symbols-outlined text-sm">arrow_forward</span></>}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
