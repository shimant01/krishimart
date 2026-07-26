import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center px-6 text-center">
      <div className="text-8xl font-black text-green-100 font-manrope select-none">404</div>
      <span className="material-symbols-outlined text-6xl text-green-200 -mt-4 mb-4">agriculture</span>
      <h1 className="text-2xl font-black text-gray-900 font-manrope mb-2">Page not found</h1>
      <p className="text-gray-500 mb-8 max-w-sm">Looks like this field hasn't been planted yet. Let's get you back to the harvest.</p>
      <div className="flex gap-3">
        <Link to="/" className="btn-primary flex items-center gap-2">
          <span className="material-symbols-outlined text-sm">home</span>Go Home
        </Link>
        <Link to="/marketplace" className="btn-outline flex items-center gap-2">
          <span className="material-symbols-outlined text-sm">storefront</span>Browse Market
        </Link>
      </div>
    </div>
  );
}
