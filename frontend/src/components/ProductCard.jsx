import { useCart } from '../context/CartContext';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';

export default function ProductCard({ product }) {
  const { addToCart } = useCart();

  const handleAdd = (e) => {
    e.preventDefault();
    addToCart(product, 1);
    toast.success(`${product.name} added to cart`);
  };

  return (
    <Link to={`/product/${product._id}`}
      className="bg-white rounded-2xl overflow-hidden card-shadow card-shadow-hover border border-gray-100 flex flex-col group transition-all duration-300">
      <div className="h-48 relative overflow-hidden bg-gray-100">
        <img
          src={product.images?.[0] || 'https://images.unsplash.com/photo-1540420773420-3366772f4999?w=400'}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        {product.isOrganic && (
          <span className="absolute top-3 left-3 bg-green-100 text-green-800 text-xs font-bold px-2 py-1 rounded-full">Organic</span>
        )}
        {product.stock <= 20 && product.stock > 0 && (
          <span className="absolute bottom-0 left-0 right-0 bg-red-600 text-white text-xs font-semibold text-center py-1">Low Stock</span>
        )}
      </div>
      <div className="p-4 flex flex-col flex-1">
        <h3 className="font-semibold text-gray-900 mb-1 text-base leading-tight">{product.name}</h3>
        <div className="flex items-center gap-1 text-gray-500 text-xs mb-1">
          <span className="material-symbols-outlined text-sm">person</span>
          <span>{product.farmerName}</span>
        </div>
        <div className="flex items-center gap-1 text-gray-500 text-xs mb-3">
          <span className="material-symbols-outlined text-sm">location_on</span>
          <span>{product.district}</span>
        </div>
        <div className="mt-auto flex items-center justify-between pt-3 border-t border-gray-100">
          <div className="bg-green-50 px-3 py-1.5 rounded-lg">
            <span className="text-xl font-bold text-green-800">৳{product.price}</span>
            <span className="text-xs text-gray-500 ml-1">/{product.unit}</span>
          </div>
          <button
            onClick={handleAdd}
            className="bg-green-700 text-white w-10 h-10 rounded-full flex items-center justify-center hover:bg-green-800 transition-colors shadow-sm active:scale-95">
            <span className="material-symbols-outlined text-sm">add_shopping_cart</span>
          </button>
        </div>
      </div>
    </Link>
  );
}
