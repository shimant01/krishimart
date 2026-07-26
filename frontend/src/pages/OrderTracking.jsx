import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../api/axios';

const STEPS = [
  { key: 'placed', icon: 'list_alt', label: 'Order Placed' },
  { key: 'collected', icon: 'agriculture', label: 'Collected' },
  { key: 'at_hub', icon: 'warehouse', label: 'At Hub' },
  { key: 'out_for_delivery', icon: 'local_shipping', label: 'Out for Delivery' },
  { key: 'delivered', icon: 'home', label: 'Delivered' },
];

const stepIndex = (status) => STEPS.findIndex(s => s.key === status);

export default function OrderTracking() {
  const { id } = useParams();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get(`/orders/${id}`).then(r => setOrder(r.data)).finally(() => setLoading(false));
  }, [id]);

  if (loading) return <div className="min-h-screen flex items-center justify-center"><div className="w-8 h-8 border-4 border-green-700 border-t-transparent rounded-full animate-spin" /></div>;
  if (!order) return <div className="min-h-screen flex items-center justify-center text-gray-500">Order not found</div>;

  const currentStep = stepIndex(order.status);

  return (
    <div className="min-h-screen bg-gray-50 py-10">
      <div className="max-w-3xl mx-auto px-6">
        <Link to="/orders" className="flex items-center gap-1 text-green-700 text-sm font-semibold mb-6 hover:underline">
          <span className="material-symbols-outlined text-sm">arrow_back</span> Back to Orders
        </Link>

        <h1 className="text-2xl font-bold text-gray-900 font-manrope mb-2">Track Your Order</h1>
        <p className="text-gray-500 text-sm mb-6">Follow your fresh produce from the farm to your table.</p>

        {/* Order summary */}
        <div className="bg-white rounded-2xl p-5 card-shadow mb-6 grid grid-cols-2 md:grid-cols-4 gap-4">
          <div>
            <p className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Order ID</p>
            <p className="font-bold text-gray-900">{order.orderId}</p>
          </div>
          <div>
            <p className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Date Placed</p>
            <p className="text-gray-700 text-sm">{new Date(order.createdAt).toLocaleDateString('en-BD', { year: 'numeric', month: 'short', day: 'numeric' })}</p>
          </div>
          <div>
            <p className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Est. Delivery</p>
            <p className="font-semibold text-gray-900 text-sm">{new Date(order.estimatedDelivery).toLocaleDateString('en-BD', { year: 'numeric', month: 'short', day: 'numeric' })}</p>
          </div>
          <div className="bg-green-50 rounded-xl p-3">
            <p className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Total</p>
            <p className="text-xl font-black text-green-700 font-manrope">৳{order.totalAmount.toLocaleString()}</p>
          </div>
        </div>

        {/* Pipeline tracker */}
        <div className="bg-white rounded-2xl p-6 card-shadow mb-6">
          <h2 className="font-bold text-gray-900 mb-6">Live Logistics Tracker</h2>
          <div className="relative flex justify-between items-center">
            <div className="absolute top-6 left-0 right-0 h-1 bg-gray-200 z-0" />
            <div className="absolute top-6 left-0 h-1 bg-green-700 z-0 transition-all duration-700"
              style={{ width: `${(currentStep / (STEPS.length - 1)) * 100}%` }} />
            {STEPS.map((step, i) => {
              const done = i <= currentStep;
              const active = i === currentStep;
              return (
                <div key={step.key} className="flex flex-col items-center gap-2 relative z-10">
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center shadow-md transition-all ${active ? 'bg-orange-500 text-white ring-4 ring-orange-200' : done ? 'bg-green-700 text-white' : 'bg-gray-100 text-gray-400 border-2 border-gray-200'}`}>
                    <span className="material-symbols-outlined text-xl">{step.icon}</span>
                  </div>
                  <p className={`text-xs font-bold text-center max-w-[70px] ${active ? 'text-orange-600' : done ? 'text-green-700' : 'text-gray-400'}`}>{step.label}</p>
                  {active && <span className="text-xs bg-orange-100 text-orange-600 px-2 py-0.5 rounded-full font-bold">Current</span>}
                  {done && !active && <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full font-bold">Done</span>}
                </div>
              );
            })}
          </div>
        </div>

        {/* Status history */}
        <div className="bg-white rounded-2xl p-6 card-shadow">
          <h3 className="font-bold text-gray-900 mb-5">Status Updates</h3>
          <div className="space-y-4">
            {[...order.statusHistory].reverse().map((h, i) => (
              <div key={i} className={`flex gap-4 ${i === 0 ? 'opacity-100' : 'opacity-70'}`}>
                <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${i === 0 ? 'bg-orange-500 text-white' : 'bg-green-100 text-green-700'}`}>
                  <span className="material-symbols-outlined text-sm">{i === 0 ? 'radio_button_checked' : 'check_circle'}</span>
                </div>
                <div className={`flex-1 p-4 rounded-xl ${i === 0 ? 'bg-orange-50 border border-orange-100' : 'bg-gray-50'}`}>
                  <div className="flex justify-between items-center mb-1">
                    <h4 className="font-semibold text-gray-900 text-sm capitalize">{h.status.replace(/_/g, ' ')}</h4>
                    <span className="text-xs text-gray-400">{new Date(h.timestamp).toLocaleString('en-BD', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}</span>
                  </div>
                  <p className="text-gray-500 text-sm">{h.note}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
