import SideNav from '../../components/SideNav';
import DashboardMobileNav from '../../components/DashboardMobileNav';
import { useAuth } from '../../context/AuthContext';

const farmerLinks = [
  { to: '/farmer/dashboard', icon: 'dashboard', label: 'Dashboard' },
  { to: '/farmer/products', icon: 'inventory_2', label: 'Products' },
  { to: '/farmer/add-product', icon: 'add_circle', label: 'Add' },
  { to: '/farmer/pickups', icon: 'local_shipping', label: 'Pickups' },
];

const pickups = [
  { id: '#PK-8920', status: 'in_transit', route: 'Route 4A: Morning Fresh', driver: 'Ramesh Kumar', van: 'MH-12-AB-1234', items: '12 Crates (Tomatoes, Onions)', eta: '10:45 AM' },
  { id: '#PK-8921', status: 'assigned', route: 'Route 2B: Organic Greens', driver: 'Suresh Patil', van: 'MH-12-XY-9876', items: '8 Sacks (Potatoes)', eta: '12:30 PM' },
  { id: '#PK-8925', status: 'scheduled', route: 'Route 5C: Evening Sweep', driver: 'Pending Assignment', van: '-', items: '25 Crates (Mixed Fruits)', eta: '04:00 PM' },
];

const statusStyle = { in_transit: 'bg-orange-100 text-orange-700 border-orange-200', assigned: 'bg-blue-100 text-blue-700 border-blue-200', scheduled: 'bg-gray-100 text-gray-600 border-gray-200' };
const borderStyle = { in_transit: 'border-l-orange-500', assigned: 'border-l-green-600', scheduled: 'border-l-gray-300' };

export default function Pickups() {
  const { user } = useAuth();

  return (
    <div className="flex min-h-screen bg-gray-50">
      <SideNav links={farmerLinks} title={user?.name || 'Farmer'} subtitle="Verified Producer" avatar={user?.avatar} />
      <div className="flex-1 md:ml-64 p-6">
        <div className="max-w-4xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
            <div>
              <h1 className="text-2xl font-bold text-gray-900 font-manrope">Collection Schedule</h1>
              <p className="text-gray-500 text-sm mt-1 flex items-center gap-1">
                <span className="material-symbols-outlined text-green-700 text-sm">storefront</span>KrishiMart Hub: North District
              </p>
            </div>
            <div className="flex gap-3">
              <button className="btn-outline text-sm py-2 px-4">Filter Route</button>
              <button className="btn-primary text-sm py-2 px-4">Request Extra Pickup</button>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-4 mb-6">
            {[{ label: 'Vehicles En Route', value: '3', icon: 'local_shipping', color: 'text-green-700' },
              { label: 'Pending Collections', value: '12', icon: 'pending_actions', color: 'text-orange-600' },
              { label: 'Est. Total Volume', value: '450 kg', icon: 'scale', color: 'text-blue-700' }].map(s => (
              <div key={s.label} className="bg-white rounded-2xl p-4 card-shadow border border-gray-100">
                <p className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">{s.label}</p>
                <div className="flex items-end gap-2">
                  <span className="text-3xl font-black text-gray-900 font-manrope">{s.value}</span>
                  <span className={`material-symbols-outlined mb-1 ${s.color}`}>{s.icon}</span>
                </div>
              </div>
            ))}
          </div>

          <h3 className="font-bold text-gray-900 mb-4">Today's Pickups</h3>
          <div className="space-y-4">
            {pickups.map(p => (
              <div key={p.id} className={`bg-white rounded-2xl p-5 card-shadow border-l-4 ${borderStyle[p.status]} flex flex-col md:flex-row gap-5`}>
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <span className={`text-xs font-bold px-3 py-1 rounded-full border ${statusStyle[p.status]}`}>
                      {p.status.replace(/_/g, ' ')}
                    </span>
                    <span className="text-xs text-gray-500">{p.id}</span>
                  </div>
                  <h4 className="font-bold text-gray-900 mb-1">{p.route}</h4>
                  <p className="text-sm text-gray-500 mb-3">Driver: {p.driver} • Van: {p.van}</p>
                  <div className="flex gap-6 border-t border-gray-100 pt-3">
                    <div>
                      <p className="text-xs font-bold text-gray-500 uppercase tracking-wider">Items</p>
                      <p className="text-sm text-gray-900 mt-0.5">{p.items}</p>
                    </div>
                    <div>
                      <p className="text-xs font-bold text-gray-500 uppercase tracking-wider">ETA</p>
                      <p className="text-sm font-bold text-gray-900 mt-0.5">{p.eta}</p>
                    </div>
                  </div>
                </div>
                <div className="flex flex-col gap-2 md:w-40 justify-center">
                  {p.status === 'in_transit' && (
                    <>
                      <button className="w-full py-2 border border-gray-200 text-gray-700 rounded-xl text-sm font-semibold hover:bg-gray-50">Track Location</button>
                      <button className="w-full py-2 bg-green-700 text-white rounded-xl text-sm font-semibold hover:bg-green-800">Confirm Receipt</button>
                    </>
                  )}
                  {p.status === 'assigned' && <button className="w-full py-2 text-green-700 border border-green-200 rounded-xl text-sm font-semibold hover:bg-green-50">View Details</button>}
                  {p.status === 'scheduled' && <button className="w-full py-2 text-red-500 border border-red-200 rounded-xl text-sm font-semibold hover:bg-red-50">Cancel Request</button>}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
