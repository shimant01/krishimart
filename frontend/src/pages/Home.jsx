import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/axios';
import ProductCard from '../components/ProductCard';
import Footer from '../components/Footer';

const steps = [
  { icon: 'agriculture', title: 'Farmer', desc: 'Locally grown with care in rural Bangladesh.' },
  { icon: 'warehouse', title: 'Hub', desc: 'Quality checked and sorted at regional centers.' },
  { icon: 'local_shipping', title: 'Van', desc: 'Efficient logistics delivering straight to cities.' },
  { icon: 'shopping_bag', title: 'Customer', desc: 'Fresh produce ready for your kitchen.' },
];

const stats = [
  { value: '10,000+', label: 'Farmers Supported' },
  { value: '50+', label: 'Collection Hubs' },
  { value: '24 hrs', label: 'Farm to Table' },
  { value: '30%', label: 'Better Farmer Income' },
];

const testimonials = [
  { name: 'Rahim Uddin', role: 'Farmer, Gazipur', text: 'KrishiMart changed my life. I now earn 30% more for my produce and get paid directly to my mobile wallet.', avatar: 'RU', color: 'bg-green-700' },
  { name: 'Fatema Begum', role: 'Customer, Dhaka', text: 'The vegetables are so fresh! I can see exactly which farm my food comes from. Truly transparent.', avatar: 'FB', color: 'bg-blue-600' },
  { name: 'Kamal Hossain', role: 'Hub Manager, Bogra', text: 'Managing collections has never been easier. The platform keeps everything organized and efficient.', avatar: 'KH', color: 'bg-orange-600' },
];

const whyUs = [
  { icon: 'verified', title: 'Verified Farmers', desc: 'Every farmer on our platform is verified and trained in quality standards.', color: 'text-green-700 bg-green-50' },
  { icon: 'payments', title: 'Fair Pricing', desc: 'Transparent pricing with no hidden fees. Farmers earn more, customers pay less.', color: 'text-blue-700 bg-blue-50' },
  { icon: 'local_shipping', title: 'Fast Delivery', desc: 'From farm to your door in under 24 hours via our hub-and-spoke network.', color: 'text-orange-700 bg-orange-50' },
  { icon: 'eco', title: '100% Fresh', desc: 'No cold storage delays. Produce goes directly from harvest to your kitchen.', color: 'text-emerald-700 bg-emerald-50' },
  { icon: 'support_agent', title: '24/7 Support', desc: 'Our team is always available to help farmers and customers alike.', color: 'text-purple-700 bg-purple-50' },
  { icon: 'phone_android', title: 'Mobile Payments', desc: 'Farmers receive instant payments via bKash, Nagad, and Rocket.', color: 'text-pink-700 bg-pink-50' },
];

const seasonalBanners = [
  { title: 'Mango Season', subtitle: 'Rajshahi Fazli & Langra', img: 'https://images.unsplash.com/photo-1619566636858-adf3ef46400b?w=600&q=80', color: 'from-yellow-600/80', category: 'Fruits' },
  { title: 'Rice Harvest', subtitle: 'Premium Miniket & BRRI', img: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?w=600&q=80', color: 'from-green-800/80', category: 'Rice & Grains' },
  { title: 'Fresh Hilsha', subtitle: 'Straight from Padma River', img: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=600&q=80', color: 'from-blue-800/80', category: 'Fish' },
];

export default function Home() {
  const [featured, setFeatured] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    Promise.all([
      api.get('/products/featured'),
      api.get('/categories'),
    ]).then(([p, c]) => {
      setFeatured(Array.isArray(p.data) ? p.data.slice(0, 8) : []);
      setCategories(Array.isArray(c.data) ? c.data : []);
    }).catch(() => setError(true))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="min-h-screen">

      {/* ── Hero ── */}
      <section className="relative w-full min-h-[560px] flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1500937386664-56d1dfef3854?w=1400&q=80"
            alt="Bangladesh farmland"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-green-900/90 via-green-900/60 to-transparent" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-6 py-24 md:py-32">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 bg-green-400/20 text-green-200 text-xs font-bold uppercase tracking-widest px-3 py-1.5 rounded-full mb-5 border border-green-400/30">
              <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
              Farm to Table — Bangladesh
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-white font-manrope leading-tight mb-5">
              Fresh crops from Bangladeshi farmers to your home
            </h1>
            <p className="text-green-100 text-lg mb-8 leading-relaxed max-w-xl">
              Direct access to premium agricultural products, bridging the gap between rural farms and urban tables with transparent pricing and efficient logistics.
            </p>
            <div className="flex gap-3 flex-wrap">
              <Link to="/marketplace" className="bg-green-500 text-white px-7 py-3.5 rounded-xl font-bold hover:bg-green-400 transition-colors shadow-lg shadow-green-900/30 flex items-center gap-2">
                <span className="material-symbols-outlined text-sm">storefront</span>Shop Marketplace
              </Link>
              <Link to="/about" className="bg-white/10 border border-white/40 text-white px-7 py-3.5 rounded-xl font-bold hover:bg-white/20 transition-colors backdrop-blur-sm">
                Learn More
              </Link>
            </div>
            <div className="flex items-center gap-6 mt-8">
              <div className="flex -space-x-2">
                {['RU','FB','KH','AM'].map((i,idx) => (
                  <div key={idx} className="w-8 h-8 rounded-full bg-green-600 border-2 border-white flex items-center justify-center text-white text-xs font-bold">{i}</div>
                ))}
              </div>
              <p className="text-green-200 text-sm"><span className="text-white font-bold">10,000+</span> farmers already joined</p>
            </div>
          </div>
        </div>
      </section>

      {/* ── Stats bar ── */}
      <section className="bg-green-700 py-8">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map(s => (
            <div key={s.label} className="text-center">
              <div className="text-3xl font-black text-white font-manrope">{s.value}</div>
              <div className="text-green-200 text-sm mt-1">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ── Seasonal Banners ── */}
      <section className="py-14 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex justify-between items-end mb-6">
            <h2 className="text-2xl font-bold text-gray-900 font-manrope">In Season Now</h2>
            <Link to="/marketplace" className="text-green-700 font-semibold text-sm flex items-center gap-1 hover:underline">
              View All <span className="material-symbols-outlined text-sm">arrow_forward</span>
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {seasonalBanners.map(b => (
              <Link key={b.title} to={`/marketplace?category=${b.category}`}
                className="relative rounded-2xl overflow-hidden h-44 group card-shadow">
                <img src={b.img} alt={b.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                <div className={`absolute inset-0 bg-gradient-to-r ${b.color} to-transparent`} />
                <div className="absolute bottom-4 left-4">
                  <p className="text-white font-black text-lg font-manrope">{b.title}</p>
                  <p className="text-white/80 text-sm">{b.subtitle}</p>
                </div>
                <div className="absolute top-3 right-3 bg-white/20 backdrop-blur-sm text-white text-xs font-bold px-2 py-1 rounded-full border border-white/30">
                  Shop Now →
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── Categories ── */}
      <section className="py-14 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex justify-between items-end mb-6">
            <h2 className="text-2xl font-bold text-gray-900 font-manrope">Explore Categories</h2>
          </div>
          {categories.length === 0 && !loading ? (
            <div className="text-center py-10 text-gray-400">
              <span className="material-symbols-outlined text-5xl">category</span>
              <p className="mt-2 text-sm">No categories found. Make sure the backend is running and seeded.</p>
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
              {(loading ? Array(5).fill(null) : categories).map((cat, i) =>
                loading ? (
                  <div key={i} className="h-36 bg-gray-200 rounded-2xl animate-pulse" />
                ) : (
                  <Link key={cat._id} to={`/marketplace?category=${encodeURIComponent(cat.name)}`}
                    className="relative rounded-2xl overflow-hidden group cursor-pointer h-36 card-shadow">
                    <img src={cat.image} alt={cat.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                    <div className="absolute bottom-3 left-3">
                      <h3 className="text-white font-bold text-sm">{cat.name}</h3>
                    </div>
                  </Link>
                )
              )}
            </div>
          )}
        </div>
      </section>

      {/* ── Featured Products ── */}
      <section className="py-14 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex justify-between items-end mb-6">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 font-manrope">Featured Harvests</h2>
              <p className="text-gray-500 text-sm mt-1">Freshly listed by verified farmers</p>
            </div>
            <Link to="/marketplace" className="text-green-700 font-semibold text-sm flex items-center gap-1 hover:underline">
              View All <span className="material-symbols-outlined text-sm">arrow_forward</span>
            </Link>
          </div>

          {error && (
            <div className="bg-red-50 border border-red-200 rounded-xl p-4 mb-4 text-sm text-red-700 flex items-center gap-2">
              <span className="material-symbols-outlined text-sm">error</span>
              Could not load products. Make sure the backend server is running on port 5000.
            </div>
          )}

          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-5">
              {[...Array(8)].map((_, i) => (
                <div key={i} className="h-72 bg-gray-100 rounded-2xl animate-pulse" />
              ))}
            </div>
          ) : featured.length === 0 ? (
            <div className="text-center py-16 bg-gray-50 rounded-2xl border border-gray-100">
              <span className="material-symbols-outlined text-6xl text-gray-300">grass</span>
              <p className="text-gray-500 mt-3">No products yet.</p>
              <p className="text-gray-400 text-sm mt-1">Run <code className="bg-gray-100 px-2 py-0.5 rounded text-xs">node backend/seed.js</code> to add sample data.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-5">
              {featured.map(p => <ProductCard key={p._id} product={p} />)}
            </div>
          )}
        </div>
      </section>

      {/* ── How It Works ── */}
      <section className="py-14 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-10">
            <h2 className="text-2xl font-bold text-gray-900 font-manrope mb-2">Transparent Farm-to-Table Flow</h2>
            <p className="text-gray-500 max-w-xl mx-auto text-sm">From harvest to your doorstep in under 24 hours, with full traceability at every step.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-5 relative">
            <div className="hidden md:block absolute top-10 left-[12.5%] right-[12.5%] h-0.5 bg-green-100 z-0" />
            {steps.map((s, i) => (
              <div key={s.title} className="bg-white rounded-2xl p-6 card-shadow border border-gray-100 flex flex-col items-center text-center relative z-10">
                <div className={`w-14 h-14 rounded-full flex items-center justify-center mb-3 shadow-md ${i === 0 ? 'bg-green-700 text-white' : i === 2 ? 'bg-orange-100 text-orange-600' : 'bg-green-50 text-green-700'}`}>
                  <span className="material-symbols-outlined text-2xl">{s.icon}</span>
                </div>
                <div className="w-6 h-6 rounded-full bg-green-700 text-white text-xs font-bold flex items-center justify-center mb-2">{i + 1}</div>
                <h3 className="font-bold text-gray-900 mb-1 text-sm">{s.title}</h3>
                <p className="text-gray-500 text-xs">{s.desc}</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-8">
            <Link to="/logistics" className="btn-outline text-sm py-2.5 px-6 inline-flex items-center gap-2">
              <span className="material-symbols-outlined text-sm">local_shipping</span>View Full Logistics
            </Link>
          </div>
        </div>
      </section>

      {/* ── Why KrishiMart ── */}
      <section className="py-14 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-10">
            <h2 className="text-2xl font-bold text-gray-900 font-manrope mb-2">Why Choose KrishiMart?</h2>
            <p className="text-gray-500 text-sm max-w-lg mx-auto">We're not just a marketplace — we're a complete farm-to-table ecosystem built for Bangladesh.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">
            {whyUs.map(w => (
              <div key={w.title} className="bg-gray-50 rounded-2xl p-5 border border-gray-100 card-shadow flex gap-4 items-start">
                <div className={`w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0 ${w.color}`}>
                  <span className="material-symbols-outlined">{w.icon}</span>
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 mb-1 text-sm">{w.title}</h3>
                  <p className="text-gray-500 text-xs leading-relaxed">{w.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Dual Impact ── */}
      <section className="py-14 bg-green-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
            <div>
              <span className="text-xs font-bold text-green-700 uppercase tracking-widest">Our Impact</span>
              <h2 className="text-2xl font-bold text-gray-900 font-manrope mt-2 mb-5">Dual Impact for Farmers & Customers</h2>
              <div className="space-y-4">
                <div className="bg-white p-5 rounded-xl card-shadow border-l-4 border-green-700">
                  <h4 className="font-bold text-gray-900 flex items-center gap-2 mb-2 text-sm">
                    <span className="material-symbols-outlined text-green-700 text-base">payments</span>For Farmers
                  </h4>
                  <p className="text-gray-600 text-sm">By removing up to 4 layers of middlemen, farmers receive 20–30% higher margins, paid directly to their mobile wallets within 24 hours.</p>
                </div>
                <div className="bg-white p-5 rounded-xl card-shadow border-l-4 border-orange-500">
                  <h4 className="font-bold text-gray-900 flex items-center gap-2 mb-2 text-sm">
                    <span className="material-symbols-outlined text-orange-500 text-base">local_dining</span>For Customers
                  </h4>
                  <p className="text-gray-600 text-sm">Consumers get access to fresher, safer food that hasn't spent days wilting in wholesale markets, often at lower retail prices.</p>
                </div>
              </div>
            </div>
            <div className="rounded-2xl overflow-hidden h-72 card-shadow">
              <img src="https://images.unsplash.com/photo-1464226184884-fa280b87c399?w=800&q=80" alt="Fresh vegetables" className="w-full h-full object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* ── Testimonials ── */}
      <section className="py-14 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-10">
            <h2 className="text-2xl font-bold text-gray-900 font-manrope mb-2">What People Say</h2>
            <p className="text-gray-500 text-sm">Real stories from our farmers and customers</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {testimonials.map(t => (
              <div key={t.name} className="bg-gray-50 rounded-2xl p-6 card-shadow border border-gray-100">
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => <span key={i} className="text-yellow-400 text-sm">★</span>)}
                </div>
                <p className="text-gray-600 text-sm leading-relaxed mb-5">"{t.text}"</p>
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-full ${t.color} text-white flex items-center justify-center font-bold text-sm`}>{t.avatar}</div>
                  <div>
                    <p className="font-semibold text-gray-900 text-sm">{t.name}</p>
                    <p className="text-gray-500 text-xs">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-16 bg-green-700 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10"
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1500937386664-56d1dfef3854?w=1400')", backgroundSize: 'cover' }} />
        <div className="relative z-10 max-w-3xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-black text-white font-manrope mb-4">Ready to join the movement?</h2>
          <p className="text-green-100 mb-8">Whether you're a farmer looking to sell or a customer seeking fresh produce, KrishiMart connects you directly.</p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Link to="/register" className="bg-white text-green-700 px-8 py-3 rounded-xl font-bold hover:bg-green-50 transition-colors shadow-lg">
              Get Started Free
            </Link>
            <Link to="/marketplace" className="border-2 border-white text-white px-8 py-3 rounded-xl font-bold hover:bg-white/10 transition-colors">
              Browse Market
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
