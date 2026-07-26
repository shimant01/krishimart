import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/axios';

const statusLabel = { placed: 'Order Placed', collected: 'Collected', at_hub: 'At Hub', out_for_delivery: 'Out for Delivery', delivered: 'Delivered', cancelled: 'Cancelled' };

export default function Orders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/orders/my').then(r => setOrders(r.data)).finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="min-h-screen flex items-center justify-center"><div className="w-8 h-8 border-4 border-green-700 border-t-transparent rounded-full animate-spin" /></div>;

  return (
    <div className="min-h-screen bg-gray-50 py-10">
      <div className="max-w-4xl mx-auto px-6">
        <h1 className="text-2xl font-bold text-gray-900 font-manrope mb-6">My Orders</h1>
        {orders.length === 0 ? (
          <div className="text-center py-20">
            <span className="material-symbols-outlined text-6xl text-gray-300">receipt_long</span>
            <p className="text-gray-500 mt-3">No orders yet.</p>
            <Link to="/marketplace" className="btn-primary mt-4 inline-block">Start Shopping</Link>
          </div>
        ) : (
          <div className="space-y-4">
            {orders.map(order => (
              <Link key={order._id} to={`/orders/${order._id}`}
                className="bg-white rounded-2xl p-5 card-shadow card-shadow-hover border border-gray-100 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 block">
                <div>
                  <div className="flex items-center gap-3 mb-1">
                    <span className="font-bold text-gray-900">{order.orderId}</span>
                    <span className={`status-badge status-${order.status}`}>{statusLabel[order.status]}</span>
                  </div>
                  <p className="text-sm text-gray-500">{order.items.map(i => `${i.name} × ${i.quantity}`).join(', ')}</p>
                  <p className="text-xs text-gray-400 mt-1">{new Date(order.createdAt).toLocaleDateString('en-BD', { year: 'numeric', month: 'short', day: 'numeric' })}</p>
                </div>
                <div className="text-right">
                  <p className="text-xl font-black text-green-700 font-manrope">৳{order.totalAmount.toLocaleString()}</p>
                  <p className="text-xs text-gray-400">Est. {new Date(order.estimatedDelivery).toLocaleDateString('en-BD', { month: 'short', day: 'numeric' })}</p>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
