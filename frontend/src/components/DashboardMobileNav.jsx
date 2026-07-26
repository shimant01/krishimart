import { Link, useLocation } from 'react-router-dom';

export default function DashboardMobileNav({ links }) {
  const { pathname } = useLocation();
  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 z-50 flex justify-around items-center px-2 py-2 pb-safe shadow-[0_-4px_10px_rgba(0,0,0,0.05)]">
      {links.map(l => {
        const active = pathname === l.to;
        return (
          <Link key={l.to} to={l.to}
            className={`flex flex-col items-center gap-0.5 px-3 py-1.5 rounded-xl transition-all ${active ? 'bg-green-50 text-green-700' : 'text-gray-400'}`}>
            <span className={`material-symbols-outlined text-xl ${active ? 'text-green-700' : ''}`}
              style={active ? { fontVariationSettings: "'FILL' 1" } : {}}>
              {l.icon}
            </span>
            <span className="text-[10px] font-bold">{l.label}</span>
          </Link>
        );
      })}
    </nav>
  );
}
