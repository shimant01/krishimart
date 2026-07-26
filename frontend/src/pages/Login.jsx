import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';

const roles = [
  { value: 'farmer', icon: 'agriculture', label: 'Farmer' },
  { value: 'customer', icon: 'storefront', label: 'Customer' },
  { value: 'admin', icon: 'admin_panel_settings', label: 'Admin' },
];

export default function Login() {
  const { login, googleLogin } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: '', password: '' });
  const [role, setRole] = useState('customer');
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const user = await login(form.email, form.password);
      toast.success(`Welcome back, ${user.name}!`);
      redirectByRole(user.role);
    } catch (err) {
      const msg = err.response?.data?.message || err.message || 'Login failed. Check your credentials.';
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  const handleGoogle = async () => {
    setLoading(true);
    try {
      const user = await googleLogin(role);
      toast.success(`Welcome, ${user.name}!`);
      redirectByRole(user.role);
    } catch (err) {
      const msg = err.code === 'auth/popup-closed-by-user' ? 'Sign-in cancelled' : 'Google sign-in failed';
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  const redirectByRole = (r) => {
    if (r === 'farmer') navigate('/farmer/dashboard');
    else if (r === 'admin') navigate('/admin/dashboard');
    else navigate('/');
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-green-50 to-blue-50">
      <div className="w-full max-w-4xl bg-white rounded-2xl shadow-xl overflow-hidden flex flex-col md:flex-row">
        {/* Left branding panel */}
        <div className="hidden md:flex md:w-5/12 bg-green-700 flex-col justify-between p-10 relative overflow-hidden">
          <div className="absolute inset-0 opacity-10 bg-cover bg-center" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1500937386664-56d1dfef3854?w=800')" }} />
          <div className="absolute inset-0 bg-green-700/80" />
          <div className="relative z-10">
            <h1 className="text-4xl font-black text-white font-manrope mb-3">KrishiMart</h1>
            <p className="text-green-100 text-base leading-relaxed">Empowering rural production with urban consumption through seamless logistics.</p>
          </div>
          <div className="relative z-10 bg-white/10 backdrop-blur-sm p-4 rounded-xl border border-white/20">
            <div className="flex items-center gap-2 mb-2">
              <span className="material-symbols-outlined text-green-300">verified</span>
              <span className="text-white text-xs font-bold uppercase tracking-wider">Secure Platform</span>
            </div>
            <p className="text-green-100 text-sm">End-to-end encryption for all your marketplace transactions and data.</p>
          </div>
        </div>

        {/* Right form panel */}
        <div className="w-full md:w-7/12 p-8 md:p-10">
          <div className="md:hidden text-center mb-6">
            <h1 className="text-2xl font-black text-green-800 font-manrope">KrishiMart</h1>
            <p className="text-gray-500 text-sm">Seamless rural-urban marketplace</p>
          </div>

          <h2 className="text-2xl font-bold text-gray-900 mb-1">Welcome back</h2>
          <p className="text-gray-500 text-sm mb-6">Please enter your details to sign in.</p>

          {/* Role selector */}
          <div className="mb-5">
            <label className="text-xs font-bold text-gray-500 uppercase tracking-wider block mb-2">Login As</label>
            <div className="grid grid-cols-3 gap-2">
              {roles.map(r => (
                <label key={r.value} className="cursor-pointer">
                  <input type="radio" name="role" value={r.value} checked={role === r.value} onChange={() => setRole(r.value)} className="sr-only" />
                  <div className={`p-3 text-center border-2 rounded-xl transition-all ${role === r.value ? 'border-green-700 bg-green-50' : 'border-gray-200 hover:border-green-300'}`}>
                    <span className={`material-symbols-outlined block text-2xl mb-1 ${role === r.value ? 'text-green-700' : 'text-gray-400'}`}>{r.icon}</span>
                    <span className={`text-xs font-bold ${role === r.value ? 'text-green-700' : 'text-gray-500'}`}>{r.label}</span>
                  </div>
                </label>
              ))}
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="text-xs font-bold text-gray-500 uppercase tracking-wider block mb-1">Phone Number or Email</label>
              <div className="relative">
                <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">person</span>
                <input type="text" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })}
                  placeholder="Enter your registered details"
                  className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl text-sm bg-gray-50 focus:bg-white" required />
              </div>
            </div>

            <div>
              <div className="flex justify-between items-center mb-1">
                <label className="text-xs font-bold text-gray-500 uppercase tracking-wider">Password</label>
                <a href="#" className="text-xs text-green-700 hover:underline">Forgot password?</a>
              </div>
              <div className="relative">
                <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">lock</span>
                <input type={showPw ? 'text' : 'password'} value={form.password} onChange={e => setForm({ ...form, password: e.target.value })}
                  placeholder="••••••••"
                  className="w-full pl-10 pr-10 py-3 border border-gray-200 rounded-xl text-sm bg-gray-50 focus:bg-white" required />
                <button type="button" onClick={() => setShowPw(!showPw)} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
                  <span className="material-symbols-outlined text-sm">{showPw ? 'visibility' : 'visibility_off'}</span>
                </button>
              </div>
            </div>

            <button type="submit" disabled={loading}
              className="w-full bg-green-700 text-white py-3 rounded-xl font-bold hover:bg-green-800 transition-colors flex items-center justify-center gap-2 disabled:opacity-60">
              {loading ? <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" /> : <>Sign In <span className="material-symbols-outlined text-sm">arrow_forward</span></>}
            </button>
          </form>

          <div className="my-4 flex items-center gap-3">
            <div className="flex-1 h-px bg-gray-200" />
            <span className="text-xs text-gray-400">or continue with</span>
            <div className="flex-1 h-px bg-gray-200" />
          </div>

          <button onClick={handleGoogle} disabled={loading}
            className="w-full border-2 border-gray-200 text-gray-700 py-3 rounded-xl font-semibold hover:bg-gray-50 transition-colors flex items-center justify-center gap-2 text-sm">
            <svg className="w-5 h-5" viewBox="0 0 24 24"><path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/><path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/><path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/><path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/></svg>
            Sign in with Google
          </button>

          <p className="text-center text-sm text-gray-500 mt-5">
            Don't have an account? <Link to="/register" className="text-green-700 font-semibold hover:underline">Register now</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
