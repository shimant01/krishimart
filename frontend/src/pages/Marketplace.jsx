import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import api from '../api/axios';
import ProductCard from '../components/ProductCard';

import Footer from '../components/Footer';

const districts = ['All Districts', 'Bogura', 'Rajshahi', 'Dinajpur', 'Sylhet', 'Dhaka', 'Gazipur', 'Rangpur'];

export default function Marketplace() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [filters, setFilters] = useState({
    category: searchParams.get('category') || '',
    district: '',
    maxPrice: 500,
  });

  useEffect(() => {
    api.get('/categories').then(r => setCategories(r.data));
  }, []);

  useEffect(() => {
    setLoading(true);
    const params = new URLSearchParams();
    if (filters.category) params.set('category', filters.category);
    if (filters.district && filters.district !== 'All Districts') params.set('district', filters.district);
    if (search) params.set('search', search);
    params.set('maxPrice', filters.maxPrice);

    api.get(`/products?${params}`).then(r => {
      setProducts(r.data.products);
    }).finally(() => setLoading(false));
  }, [filters, search]);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-100 py-6 px-6">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-2xl font-bold text-gray-900 font-manrope">Fresh Market</h1>
          <p className="text-gray-500 text-sm mt-1">Discover direct-from-farm produce near you.</p>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 md:px-6 py-8 flex gap-8">
        {/* Filters sidebar */}
        <aside className="hidden lg:block w-64 flex-shrink-0">
          <div className="bg-white rounded-2xl p-6 card-shadow border border-gray-100 sticky top-24">
            <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
              <span className="material-symbols-outlined text-green-700">filter_list</span>Filters
            </h3>

            {/* Search */}
            <div className="mb-5">
              <label className="text-xs font-bold text-gray-500 uppercase tracking-wider block mb-2">Search</label>
              <div className="relative">
                <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm">search</span>
                <input type="text" value={search} onChange={e => setSearch(e.target.value)}
                  placeholder="Search produce..." className="w-full pl-9 pr-3 py-2 border border-gray-200 rounded-xl text-sm bg-gray-50 focus:bg-white" />
              </div>
            </div>

            {/* Category */}
            <div className="mb-5">
              <label className="text-xs font-bold text-gray-500 uppercase tracking-wider block mb-2">Category</label>
              <div className="space-y-2">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="radio" name="cat" checked={!filters.category} onChange={() => setFilters(f => ({ ...f, category: '' }))} className="accent-green-700" />
                  <span className="text-sm text-gray-700">All Categories</span>
                </label>
                {categories.map(c => (
                  <label key={c._id} className="flex items-center gap-2 cursor-pointer">
                    <input type="radio" name="cat" checked={filters.category === c.name} onChange={() => setFilters(f => ({ ...f, category: c.name }))} className="accent-green-700" />
                    <span className="text-sm text-gray-700">{c.name}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* District */}
            <div className="mb-5">
              <label className="text-xs font-bold text-gray-500 uppercase tracking-wider block mb-2">Location</label>
              <select value={filters.district} onChange={e => setFilters(f => ({ ...f, district: e.target.value }))}
                className="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm bg-gray-50 focus:bg-white">
                {districts.map(d => <option key={d}>{d}</option>)}
              </select>
            </div>

            {/* Price */}
            <div>
              <label className="text-xs font-bold text-gray-500 uppercase tracking-wider block mb-2">Max Price (৳/kg)</label>
              <input type="range" min={10} max={2000} value={filters.maxPrice}
                onChange={e => setFilters(f => ({ ...f, maxPrice: e.target.value }))}
                className="w-full accent-green-700" />
              <div className="flex justify-between text-xs text-gray-500 mt-1">
                <span>৳10</span><span>৳{filters.maxPrice}</span>
              </div>
            </div>
          </div>
        </aside>

        {/* Products grid */}
        <main className="flex-1">
          <div className="flex items-center justify-between mb-4">
            <p className="text-sm text-gray-500">{products.length} products found</p>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {[...Array(6)].map((_, i) => <div key={i} className="h-72 bg-gray-200 rounded-2xl animate-pulse" />)}
            </div>
          ) : products.length === 0 ? (
            <div className="text-center py-20">
              <span className="material-symbols-outlined text-6xl text-gray-300">search_off</span>
              <p className="text-gray-500 mt-3">No products found. Try adjusting your filters.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {products.map(p => <ProductCard key={p._id} product={p} />)}
            </div>
          )}
        </main>
      </div>
      <Footer />
    </div>
  );
}
