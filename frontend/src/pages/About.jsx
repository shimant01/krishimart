import Footer from '../components/Footer';

const steps = [
  { icon: 'agriculture', title: '1. Farm Collection', desc: 'Farmers drop off daily harvests at local village collection hubs. Quality is checked immediately.' },
  { icon: 'local_shipping', title: '2. Regional Sorting', desc: 'Produce is consolidated, cleaned, and sorted at regional hubs before boarding climate-controlled vans.' },
  { icon: 'storefront', title: '3. Urban Delivery', desc: 'Vans arrive directly at urban micro-fulfillment centers, ready for last-mile delivery to customers.' },
];

export default function About() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero */}
      <section className="relative bg-green-50 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 py-16 md:py-24 grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
          <div>
            <h1 className="text-4xl md:text-5xl font-black text-gray-900 font-manrope leading-tight mb-4">Connecting Fields to Families</h1>
            <p className="text-gray-600 text-lg mb-6 leading-relaxed">KrishiMart is revolutionizing Bangladesh's agricultural supply chain. We eliminate the middlemen, ensuring farmers get fair prices while delivering the freshest produce to urban consumers.</p>
            <button className="btn-primary">Join the Movement</button>
          </div>
          <div className="rounded-2xl overflow-hidden h-72 md:h-96 card-shadow">
            <img src="https://images.unsplash.com/photo-1464226184884-fa280b87c399?w=800&q=80" alt="Bangladesh farmland" className="w-full h-full object-cover" />
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="md:col-span-2 bg-green-50 p-8 rounded-2xl relative overflow-hidden">
            <div className="absolute -right-8 -top-8 opacity-10">
              <span className="material-symbols-outlined text-[180px] text-green-700">spa</span>
            </div>
            <h2 className="text-3xl font-bold text-gray-900 font-manrope mb-4 relative z-10">Our Mission</h2>
            <p className="text-gray-600 leading-relaxed relative z-10">To build a transparent, resilient, and equitable food system. We empower local farmers with technology and direct market access, drastically reducing post-harvest losses and ensuring fair compensation for their hard work.</p>
          </div>
          <div className="bg-green-700 p-8 rounded-2xl flex flex-col justify-center">
            <span className="material-symbols-outlined text-white text-4xl mb-3">groups</span>
            <h3 className="text-xl font-bold text-white mb-2">Community First</h3>
            <p className="text-green-100 text-sm">Supporting over 10,000+ rural farmers across Bangladesh with fair trade practices.</p>
          </div>
        </div>
      </section>

      {/* Hub & Spoke */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 font-manrope mb-3">The Hub & Spoke Model</h2>
            <p className="text-gray-500 max-w-xl mx-auto">How we deliver freshness from rural farms to urban centers in under 24 hours.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative">
            <div className="hidden md:block absolute top-10 left-0 right-0 h-0.5 bg-green-100 z-0" />
            {steps.map((s, i) => (
              <div key={s.title} className={`bg-white rounded-2xl p-6 card-shadow border border-gray-100 flex flex-col items-center text-center relative z-10 ${i === 1 ? 'md:-translate-y-4' : ''}`}>
                <div className="w-16 h-16 rounded-full bg-green-50 flex items-center justify-center mb-4 shadow-md">
                  <span className="material-symbols-outlined text-green-700 text-3xl">{s.icon}</span>
                </div>
                <h3 className="font-bold text-gray-900 mb-2">{s.title}</h3>
                <p className="text-gray-500 text-sm">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Impact */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 font-manrope mb-6">Dual Impact</h2>
              <div className="space-y-4">
                <div className="bg-gray-50 p-5 rounded-xl border-l-4 border-green-700">
                  <h4 className="font-bold text-gray-900 flex items-center gap-2 mb-2">
                    <span className="material-symbols-outlined text-green-700">payments</span>For Farmers
                  </h4>
                  <p className="text-gray-600 text-sm">By removing up to 4 layers of middlemen, farmers receive 20-30% higher margins for their produce, paid directly to their mobile wallets.</p>
                </div>
                <div className="bg-gray-50 p-5 rounded-xl border-l-4 border-orange-500">
                  <h4 className="font-bold text-gray-900 flex items-center gap-2 mb-2">
                    <span className="material-symbols-outlined text-orange-500">local_dining</span>For Customers
                  </h4>
                  <p className="text-gray-600 text-sm">Consumers get access to fresher, safer food that hasn't spent days wilting in wholesale markets, often at lower retail prices.</p>
                </div>
              </div>
            </div>
            <div className="rounded-2xl overflow-hidden h-80 card-shadow">
              <img src="https://images.unsplash.com/photo-1488459716781-31db52582fe9?w=800&q=80" alt="Fresh vegetables" className="w-full h-full object-cover" />
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
}
