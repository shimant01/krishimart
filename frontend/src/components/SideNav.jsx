import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function SideNav({ links, title = 'KrishiMart Seller', subtitle = 'Verified Producer', avatar }) {
  const location = useLocation();
  const { logout } = useAuth();

  return (
    <aside className="hidden md:flex flex-col bg-white border-r border-gray-200 h-screen w-64 fixed left-0 top-0 z-40 py-6">
      <div className="px-6 mb-6 flex items-center gap-3">
        {avatar
          ? <img src={avatar} alt="" className="w-12 h-12 rounded-full object-cover border-2 border-green-100" />
          : <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center text-green-700 font-bold text-lg">{title[0]}</div>}
        <div>
          <h2 className="text-base font-bold text-green-800 font-manrope">{title}</h2>
          <p className="text-xs text-gray-500">{subtitle}</p>
        </div>
      </div>

      <nav className="flex-1 px-4 space-y-1">
        {links.map(link => {
          const active = location.pathname === link.to;
          return (
            <Link key={link.to} to={link.to}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-semibold transition-all ${active
                ? 'bg-green-50 text-green-700 border-r-4 border-green-700'
                : 'text-gray-600 hover:text-green-600 hover:bg-gray-50'}`}>
              <span className="material-symbols-outlined text-xl">{link.icon}</span>
              {link.label}
            </Link>
          );
        })}
      </nav>

      <div className="px-4 mt-auto pt-4 border-t border-gray-100 space-y-1">
        <a href="#" className="flex items-center gap-3 px-3 py-2 text-sm text-gray-600 hover:text-green-600 hover:bg-gray-50 rounded-lg">
          <span className="material-symbols-outlined text-xl">help</span>Help Center
        </a>
        <button onClick={logout} className="w-full flex items-center gap-3 px-3 py-2 text-sm text-red-600 hover:bg-red-50 rounded-lg">
          <span className="material-symbols-outlined text-xl">logout</span>Logout
        </button>
      </div>
    </aside>
  );
}
