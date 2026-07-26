import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../api/axios';
import { useCart } from '../context/CartContext';
import toast from 'react-hot-toast';

export default function ProductDetail() {
  const { id } = useParams();
  const { addToCart } = useCart();
  const [product, setProduct] = useState(null);
  const [qty, setQty] = useState(1);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get(`/products/${id}`).then(r => setProduct(r.data)).finally(() => setLoading(false));
  }, [id]);

  if (loading) return <div className="min-h-screen flex items-center justify-center"><div className="w-8 h-8 border-4 border-green-700 border-t-transparent rounded-full animate-spin" /></div>;
  if (!product) return <div className="min-h-screen flex items-center justify-center text-gray-500">Product not found</div>;

  const handleAdd = () => {
    addToCart(product, qty);
    toast.success(`${product.name} added to cart`);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-10">
      <div className="max-w-5xl mx-auto px-6">
        <Link to="/marketplace" className="flex items-center gap-1 text-green-700 text-sm font-semibold mb-6 hover:underline">
          <span className="material-symbols-outlined text-sm">arrow_back</span> Back to Marketplace
        </Link>

        <div className="bg-white rounded-2xl overflow-hidden card-shadow grid grid-cols-1 md:grid-cols-2">
          <div className="h-80 md:h-auto">
            <img src={product.images?.[0] || 'https://images.unsplash.com/photo-1540420773420-3366772f4999?w=600'}
              alt={product.name} className="w-full h-full object-cover" />
          </div>
          <div className="p-8 flex flex-col">
            <div className="flex items-start justify-between mb-2">
              <div>
                <span className="text-xs font-bold text-green-700 bg-green-50 px-2 py-1 rounded-full">{product.category}</span>
                {product.isOrganic && <span className="ml-2 text-xs font-bold text-emerald-700 bg-emerald-50 px-2 py-1 rounded-full">Organic</span>}
              </div>
              <span className={`status-badge status-${product.status}`}>{product.status}</span>
            </div>

            <h1 className="text-2xl font-bold text-gray-900 font-manrope mt-2 mb-1">{product.name}</h1>
            <p className="text-gray-500 text-sm mb-4">{product.description}</p>

            <div className="flex items-center gap-2 text-gray-500 text-sm mb-1">
              <span className="material-symbols-outlined text-sm">person</span>
              <span>{product.farmerName || product.farmer?.name}</span>
            </div>
            <div className="flex items-center gap-2 text-gray-500 text-sm mb-4">
              <span className="material-symbols-outlined text-sm">location_on</span>
              <span>{product.location}, {product.district}</span>
            </div>

            <div className="bg-green-50 rounded-xl p-4 mb-6">
              <span className="text-3xl font-black text-green-800 font-manrope">৳{product.price}</span>
              <span className="text-gray-500 text-sm ml-1">/ {product.unit}</span>
              <p className="text-xs text-gray-500 mt-1">{product.stock} {product.unit} available</p>
            </div>

            <div className="flex items-center gap-4 mb-6">
              <div className="flex items-center border border-gray-200 rounded-xl overflow-hidden">
                <button onClick={() => setQty(q => Math.max(1, q - 1))} className="px-4 py-2 text-gray-600 hover:bg-gray-50 font-bold">−</button>
                <span className="px-4 py-2 font-semibold text-gray-900 min-w-[3rem] text-center">{qty}</span>
                <button onClick={() => setQty(q => Math.min(product.stock, q + 1))} className="px-4 py-2 text-gray-600 hover:bg-gray-50 font-bold">+</button>
              </div>
              <span className="text-sm text-gray-500">Total: <strong className="text-gray-900">৳{(product.price * qty).toLocaleString()}</strong></span>
            </div>

            <button onClick={handleAdd} className="btn-primary flex items-center justify-center gap-2 w-full">
              <span className="material-symbols-outlined">add_shopping_cart</span>
              Add to Cart
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
