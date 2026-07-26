import { useEffect, useState } from 'react';
import api from '../../api/axios';
import SideNav from '../../components/SideNav';
import { useAuth } from '../../context/AuthContext';

const adminLinks = [
  { to: '/admin/dashboard', icon: 'dashboard', label: 'Dashboard' },
  { to: '/admin/orders', icon: 'inventory_2', label: 'Orders' },
  { to: '/admin/hubs', icon: 'hub', label: 'Hubs' },
  { to: '/admin/batches', icon: 'local_shipping', label: 'Batches' },
  { to: '/admin/products', icon: 'grass', label: 'Products' },
];

const statusStyle = { operational: 'bg-green-100 text-green-700', at_capacity: 'bg-red-100 text-red-700', maintenance: 'bg-gray-100 text-gray-600', inactive: 'bg-gray-100 text-gray-400' };
const barColor = { operational: 'bg-green-600', at_capacity: 'bg-red-500', maintenance: 'bg-gray-400', inactive: 'bg-gray-300' };

export default function AdminHubs() {
  const { user } = useAuth();
  const [hubs, setHubs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/hubs').then(r => setHubs(r.data)).finally(() => setLoading(false));
  }, []);

  return (
    <div className="flex min-h-screen bg-gray-50">
      <SideNav links={adminLinks} title="KrishiMart Admin" subtitle="Bangladesh Region" avatar={user?.avatar} />
      <div className="flex-1 md:ml-64 p-6">
        <div className="max-w-5xl mx-auto">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h1 className="text-3xl font-black text-gray-900 font-manrope">Collection Hubs</h1>
              <p className="text-gray-500 text-sm mt-1">Manage and monitor regional Haat locations across Bangladesh.</p>
            </div>
            <button className="btn-primary flex items-center gap-2 text-sm">
              <span className="material-symbols-outlined text-sm">add</span>Add Hub
            </button>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {[...Array(4)].map((_, i) => <div key={i} className="h-56 bg-gray-200 rounded-2xl animate-pulse" />)}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {hubs.map(hub => (
                <div key={hub._id} className="bg-white rounded-2xl p-5 card-shadow border border-gray-100 relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-24 h-24 bg-green-50 rounded-bl-full -mr-6 -mt-6 z-0" />
                  <div className="flex justify-between items-start mb-4 relative z-10">
                    <div>
                      <h3 className="font-bold text-gray-900">{hub.name}</h3>
                      <p className="text-gray-500 text-sm flex items-center gap-1 mt-0.5">
                        <span className="material-symbols-outlined text-xs">location_on</span>{hub.location}, {hub.division}
                      </p>
                    </div>
                    <span className={`text-xs font-bold px-3 py-1 rounded-full ${statusStyle[hub.status]}`}>
                      {hub.status.replace(/_/g, ' ')}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-4 mb-4 relative z-10">
                    <div>
                      <p className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Manager</p>
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center text-green-700 font-bold text-xs">{hub.managerInitials}</div>
                        <span className="text-sm font-semibold text-gray-900">{hub.manager}</span>
                      </div>
                    </div>
                    <div>
                      <p className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Farmers Served</p>
                      <p className="text-xl font-black text-gray-900 font-manrope">{hub.farmersServed?.toLocaleString()}</p>
                    </div>
                  </div>

                  <div className="mb-4 relative z-10">
                    <div className="flex justify-between items-end mb-1">
                      <p className="text-xs font-bold text-gray-500 uppercase tracking-wider">Storage Capacity</p>
                      <p className={`font-bold text-sm ${hub.storageCapacity >= 90 ? 'text-red-600' : 'text-green-700'}`}>{hub.storageCapacity}%</p>
                    </div>
                    <div className="w-full bg-gray-100 rounded-full h-2">
                      <div className={`h-2 rounded-full transition-all ${barColor[hub.status]}`} style={{ width: `${hub.storageCapacity}%` }} />
                    </div>
                  </div>

                  <div className="flex justify-between items-center pt-3 border-t border-gray-100 relative z-10">
                    <div className="flex items-center gap-2 text-orange-600">
                      <span className="material-symbols-outlined text-sm">pending_actions</span>
                      <span className="text-sm font-semibold">{hub.pendingPickups} Pending Pickups</span>
                    </div>
                    <button className="text-green-700 text-sm font-semibold hover:underline flex items-center gap-1">
                      View Inventory <span className="material-symbols-outlined text-sm">arrow_forward</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
