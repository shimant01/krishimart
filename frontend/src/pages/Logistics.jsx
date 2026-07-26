import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/axios';

import Footer from '../components/Footer';

const hubStatusStyle = {
  operational: { dot: 'bg-green-500', badge: 'bg-green-100 text-green-700', bar: 'bg-green-600' },
  at_capacity: { dot: 'bg-red-500', badge: 'bg-red-100 text-red-700', bar: 'bg-red-500' },
  maintenance: { dot: 'bg-gray-400', badge: 'bg-gray-100 text-gray-600', bar: 'bg-gray-400' },
  inactive: { dot: 'bg-gray-300', badge: 'bg-gray-100 text-gray-400', bar: 'bg-gray-300' },
};

const batchStatusStyle = {
  en_route: 'bg-orange-100 text-orange-700',
  sorting: 'bg-blue-100 text-blue-700',
  completed: 'bg-green-100 text-green-700',
  building: 'bg-gray-100 text-gray-600',
  assigned: 'bg-purple-100 text-purple-700',
};

const pipelineSteps = [
  { icon: 'agriculture', label: 'Farm Collection', desc: 'Farmers drop off daily harvests at local village collection hubs. Quality is checked immediately on arrival.' },
  { icon: 'warehouse', label: 'Regional Hub', desc: 'Produce is consolidated, cleaned, graded and sorted at regional hubs before loading onto climate-controlled vans.' },
  { icon: 'local_shipping', label: 'Van Transport', desc: 'Refrigerated vans carry batched produce along optimized routes to urban micro-fulfillment centers.' },
  { icon: 'storefront', label: 'Urban Delivery', desc: 'Last-mile delivery to customers within hours of arrival at the city hub, ensuring maximum freshness.' },
];

const metrics = [
  { label: 'Active Vans', value: '42', icon: 'airport_shuttle', color: 'text-blue-600', bg: 'bg-blue-50' },
  { label: 'Collection Hubs', value: '50+', icon: 'warehouse', color: 'text-green-700', bg: 'bg-green-50' },
  { label: 'Avg. Delivery Time', value: '18 hrs', icon: 'schedule', color: 'text-orange-600', bg: 'bg-orange-50' },
  { label: 'Districts Covered', value: '32', icon: 'map', color: 'text-purple-600', bg: 'bg-purple-50' },
];

export default function Logistics() {
  const [hubs, setHubs] = useState([]);
  const [batches, setBatches] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([api.get('/hubs'), api.get('/batches')]).then(([h, b]) => {
      setHubs(h.data);
      setBatches(b.data);
    }).catch(() => {
      // public access — batches may require auth, that's fine
      api.get('/hubs').then(r => setHubs(r.data));
    }).finally(() => setLoading(false));
  }, []);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero */}
      <section className="relative bg-green-800 overflow-hidden">
        <div className="absolute inset-0 opacity-20"
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1586201375761-83865001e31c?w=1400&q=80')", backgroundSize: 'cover', backgroundPosition: 'center' }} />
        <div className="absolute inset-0 bg-gradient-to-r from-green-900/90 to-green-800/60" />
        <div className="relative z-10 max-w-7xl mx-auto px-6 py-20 md:py-28">
          <span className="inline-block bg-green-400/20 text-green-200 text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full mb-4 border border-green-400/30">
            Farm-to-Table Logistics
          </span>
          <h1 className="text-4xl md:text-5xl font-black text-white font-manrope leading-tight mb-4 max-w-2xl">
            Bangladesh's Most Efficient Agricultural Supply Chain
          </h1>
          <p className="text-green-100 text-lg mb-8 max-w-xl leading-relaxed">
            Our hub-and-spoke model connects 10,000+ farmers to urban consumers through 50+ regional collection hubs and a fleet of 50 refrigerated vans.
          </p>
          <Link to="/register" className="bg-white text-green-800 px-6 py-3 rounded-lg font-bold hover:bg-green-50 transition-colors shadow-lg inline-block">
            Join as a Farmer
          </Link>
        </div>
      </section>

      {/* Metrics */}
      <section className="bg-white border-b border-gray-100 py-8">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-6">
          {metrics.map(m => (
            <div key={m.label} className="flex items-center gap-4">
              <div className={`w-12 h-12 rounded-xl ${m.bg} ${m.color} flex items-center justify-center flex-shrink-0`}>
                <span className="material-symbols-outlined">{m.icon}</span>
              </div>
              <div>
                <p className="text-2xl font-black text-gray-900 font-manrope">{m.value}</p>
                <p className="text-xs text-gray-500 font-medium">{m.label}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Pipeline */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 font-manrope mb-3">The Hub & Spoke Pipeline</h2>
            <p className="text-gray-500 max-w-xl mx-auto">How we move fresh produce from rural farms to urban tables in under 24 hours.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 relative">
            <div className="hidden md:block absolute top-10 left-[12.5%] right-[12.5%] h-0.5 bg-green-100 z-0" />
            {pipelineSteps.map((s, i) => (
              <div key={s.label} className={`bg-white rounded-2xl p-6 card-shadow border border-gray-100 flex flex-col items-center text-center relative z-10 ${i === 1 ? 'md:-translate-y-3' : ''}`}>
                <div className={`w-16 h-16 rounded-full flex items-center justify-center mb-4 shadow-md ${i === 0 ? 'bg-green-700 text-white' : i === 2 ? 'bg-orange-100 text-orange-600' : i === 3 ? 'bg-blue-100 text-blue-600' : 'bg-green-50 text-green-700'}`}>
                  <span className="material-symbols-outlined text-3xl">{s.icon}</span>
                </div>
                <div className="w-7 h-7 rounded-full bg-green-700 text-white text-xs font-bold flex items-center justify-center mb-3">{i + 1}</div>
                <h3 className="font-bold text-gray-900 mb-2">{s.label}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Collection Hubs */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex justify-between items-end mb-8">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 font-manrope">Collection Hubs</h2>
              <p className="text-gray-500 mt-1">Regional Haat locations across Bangladesh</p>
            </div>
            <Link to="/admin/hubs" className="text-green-700 font-semibold text-sm flex items-center gap-1 hover:underline">
              Manage Hubs <span className="material-symbols-outlined text-sm">arrow_forward</span>
            </Link>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {[...Array(3)].map((_, i) => <div key={i} className="h-52 bg-gray-200 rounded-2xl animate-pulse" />)}
            </div>
          ) : hubs.length === 0 ? (
            <div className="text-center py-16 bg-white rounded-2xl border border-gray-100">
              <span className="material-symbols-outlined text-6xl text-gray-300">warehouse</span>
              <p className="text-gray-500 mt-3">No hubs data available. Run the seed script to populate.</p>
              <code className="block mt-2 text-xs bg-gray-100 px-3 py-1 rounded-lg inline-block text-gray-600">node backend/seed.js</code>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {hubs.map(hub => {
                const style = hubStatusStyle[hub.status] || hubStatusStyle.operational;
                return (
                  <div key={hub._id} className="bg-white rounded-2xl p-5 card-shadow border border-gray-100 relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-20 h-20 bg-green-50 rounded-bl-full -mr-4 -mt-4 z-0" />
                    <div className="flex justify-between items-start mb-4 relative z-10">
                      <div>
                        <h3 className="font-bold text-gray-900">{hub.name}</h3>
                        <p className="text-gray-500 text-xs flex items-center gap-1 mt-0.5">
                          <span className="material-symbols-outlined text-xs">location_on</span>
                          {hub.location}, {hub.division}
                        </p>
                      </div>
                      <span className={`text-xs font-bold px-2 py-1 rounded-full flex items-center gap-1 ${style.badge}`}>
                        <span className={`w-1.5 h-1.5 rounded-full ${style.dot}`} />
                        {hub.status?.replace(/_/g, ' ')}
                      </span>
                    </div>

                    <div className="grid grid-cols-3 gap-3 mb-4 relative z-10">
                      <div className="text-center bg-gray-50 rounded-xl p-2">
                        <p className="text-lg font-black text-gray-900 font-manrope">{hub.farmersServed?.toLocaleString()}</p>
                        <p className="text-xs text-gray-500">Farmers</p>
                      </div>
                      <div className="text-center bg-gray-50 rounded-xl p-2">
                        <p className="text-lg font-black text-gray-900 font-manrope">{hub.staffCount}</p>
                        <p className="text-xs text-gray-500">Staff</p>
                      </div>
                      <div className="text-center bg-gray-50 rounded-xl p-2">
                        <p className="text-lg font-black text-orange-600 font-manrope">{hub.pendingPickups}</p>
                        <p className="text-xs text-gray-500">Pending</p>
                      </div>
                    </div>

                    <div className="relative z-10">
                      <div className="flex justify-between text-xs mb-1">
                        <span className="text-gray-500 font-medium">Storage Capacity</span>
                        <span className={`font-bold ${hub.storageCapacity >= 90 ? 'text-red-600' : 'text-green-700'}`}>{hub.storageCapacity}%</span>
                      </div>
                      <div className="w-full bg-gray-100 rounded-full h-2">
                        <div className={`h-2 rounded-full transition-all ${style.bar}`} style={{ width: `${hub.storageCapacity}%` }} />
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* Active Batches */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex justify-between items-end mb-8">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 font-manrope">Active Delivery Batches</h2>
              <p className="text-gray-500 mt-1">Live van loads currently in transit</p>
            </div>
          </div>

          {loading ? (
            <div className="space-y-3">
              {[...Array(3)].map((_, i) => <div key={i} className="h-20 bg-gray-100 rounded-2xl animate-pulse" />)}
            </div>
          ) : batches.length === 0 ? (
            <div className="text-center py-16 bg-gray-50 rounded-2xl border border-gray-100">
              <span className="material-symbols-outlined text-6xl text-gray-300">local_shipping</span>
              <p className="text-gray-500 mt-3">No batch data. Please log in as admin to view batches.</p>
            </div>
          ) : (
            <div className="bg-white rounded-2xl card-shadow border border-gray-100 overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead className="bg-gray-50 text-xs font-bold text-gray-500 uppercase tracking-wider">
                    <tr>
                      <th className="px-5 py-3">Batch ID</th>
                      <th className="px-5 py-3">Route</th>
                      <th className="px-5 py-3">Vehicle / Driver</th>
                      <th className="px-5 py-3">Weight</th>
                      <th className="px-5 py-3">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {batches.map(b => (
                      <tr key={b._id} className="hover:bg-gray-50 transition-colors">
                        <td className="px-5 py-4 font-bold text-green-700 text-sm">{b.batchId}</td>
                        <td className="px-5 py-4 text-gray-700 text-sm">{b.route}</td>
                        <td className="px-5 py-4 text-gray-600 text-sm">{b.vanId} {b.driver ? `(${b.driver})` : ''}</td>
                        <td className="px-5 py-4 text-gray-600 text-sm">{b.totalWeight?.toLocaleString()} kg</td>
                        <td className="px-5 py-4">
                          <span className={`text-xs font-bold px-2 py-1 rounded-full ${batchStatusStyle[b.status] || 'bg-gray-100 text-gray-600'}`}>
                            {b.status?.replace(/_/g, ' ')}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* CTA for farmers */}
      <section className="py-16 bg-green-700">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <span className="material-symbols-outlined text-green-300 text-5xl mb-4 block">agriculture</span>
          <h2 className="text-3xl font-black text-white font-manrope mb-4">Are you a farmer?</h2>
          <p className="text-green-100 mb-8">Join our network and get your produce collected directly from your farm. No middlemen, fair prices, fast payment.</p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Link to="/register" className="bg-white text-green-700 px-8 py-3 rounded-lg font-bold hover:bg-green-50 transition-colors shadow-lg">
              Register as Farmer
            </Link>
            <Link to="/about" className="border-2 border-white text-white px-8 py-3 rounded-lg font-bold hover:bg-white/10 transition-colors">
              Learn More
            </Link>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
}
