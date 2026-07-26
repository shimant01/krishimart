import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider } from './context/AuthContext';
import { CartProvider } from './context/CartContext';
import Navbar from './components/Navbar';
import ProtectedRoute from './components/ProtectedRoute';

import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Marketplace from './pages/Marketplace';
import ProductDetail from './pages/ProductDetail';
import Cart from './pages/Cart';
import Orders from './pages/Orders';
import OrderTracking from './pages/OrderTracking';
import About from './pages/About';
import Logistics from './pages/Logistics';
import Profile from './pages/Profile';
import NotFound from './pages/NotFound';

import FarmerDashboard from './pages/farmer/Dashboard';
import AddProduct from './pages/farmer/AddProduct';
import MyProducts from './pages/farmer/MyProducts';
import Pickups from './pages/farmer/Pickups';

import AdminDashboard from './pages/admin/Dashboard';
import AdminOrders from './pages/admin/Orders';
import AdminHubs from './pages/admin/Hubs';
import AdminBatches from './pages/admin/Batches';
import AdminProducts from './pages/admin/Products';

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <CartProvider>
          <Toaster
            position="top-right"
            toastOptions={{
              duration: 3000,
              style: { borderRadius: '12px', fontFamily: 'Inter, sans-serif', fontSize: '14px' },
              success: { iconTheme: { primary: '#0d631b', secondary: '#fff' } },
            }}
          />
          <Routes>
            {/* Public */}
            <Route path="/" element={<><Navbar /><Home /></>} />
            <Route path="/marketplace" element={<><Navbar /><Marketplace /></>} />
            <Route path="/product/:id" element={<><Navbar /><ProductDetail /></>} />
            <Route path="/about" element={<><Navbar /><About /></>} />
            <Route path="/logistics" element={<><Navbar /><Logistics /></>} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />

            {/* Customer protected */}
            <Route path="/cart" element={<><Navbar /><ProtectedRoute><Cart /></ProtectedRoute></>} />
            <Route path="/orders" element={<><Navbar /><ProtectedRoute><Orders /></ProtectedRoute></>} />
            <Route path="/orders/:id" element={<><Navbar /><ProtectedRoute><OrderTracking /></ProtectedRoute></>} />
            <Route path="/profile" element={<><Navbar /><ProtectedRoute><Profile /></ProtectedRoute></>} />

            {/* Farmer protected */}
            <Route path="/farmer/dashboard" element={<ProtectedRoute roles={['farmer']}><FarmerDashboard /></ProtectedRoute>} />
            <Route path="/farmer/products" element={<ProtectedRoute roles={['farmer']}><MyProducts /></ProtectedRoute>} />
            <Route path="/farmer/add-product" element={<ProtectedRoute roles={['farmer']}><AddProduct /></ProtectedRoute>} />
            <Route path="/farmer/pickups" element={<ProtectedRoute roles={['farmer']}><Pickups /></ProtectedRoute>} />

            {/* Admin protected */}
            <Route path="/admin/dashboard" element={<ProtectedRoute roles={['admin']}><AdminDashboard /></ProtectedRoute>} />
            <Route path="/admin/orders" element={<ProtectedRoute roles={['admin']}><AdminOrders /></ProtectedRoute>} />
            <Route path="/admin/hubs" element={<ProtectedRoute roles={['admin']}><AdminHubs /></ProtectedRoute>} />
            <Route path="/admin/batches" element={<ProtectedRoute roles={['admin']}><AdminBatches /></ProtectedRoute>} />
            <Route path="/admin/products" element={<ProtectedRoute roles={['admin']}><AdminProducts /></ProtectedRoute>} />

            {/* 404 */}
            <Route path="*" element={<><Navbar /><NotFound /></>} />
          </Routes>
        </CartProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}
