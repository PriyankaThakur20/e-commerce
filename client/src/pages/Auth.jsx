import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { login, register, clearAuthError } from '../redux/slices/authSlice.js';
import { toast } from 'react-toastify';

const Auth = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const dispatch = useDispatch();

  const { userInfo, error, loading } = useSelector((state) => state.auth);

  // Tab State: 'login' or 'register'
  const [activeTab, setActiveTab] = useState('login');

  // Form states
  const [loginData, setLoginData] = useState({ email: '', password: '' });
  const [registerData, setRegisterData] = useState({ name: '', email: '', password: '', confirmPassword: '' });

  // Get redirect path
  const searchParams = new URLSearchParams(location.search);
  const redirect = searchParams.get('redirect') || '';

  useEffect(() => {
    // If user is already logged in, redirect them
    if (userInfo) {
      navigate(redirect ? `/${redirect}` : '/dashboard');
    }
  }, [userInfo, navigate, redirect]);

  useEffect(() => {
    // Clear auth errors when swapping tabs
    dispatch(clearAuthError());
  }, [activeTab, dispatch]);

  useEffect(() => {
    if (error) {
      toast.error(error);
      dispatch(clearAuthError());
    }
  }, [error, dispatch]);

  const handleLoginChange = (e) => {
    setLoginData({ ...loginData, [e.target.name]: e.target.value });
  };

  const handleRegisterChange = (e) => {
    setRegisterData({ ...registerData, [e.target.name]: e.target.value });
  };

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    if (!loginData.email || !loginData.password) {
      toast.warning('Please enter all fields');
      return;
    }
    dispatch(login(loginData)).then((result) => {
      if (!result.error) {
        toast.success('Successfully logged in!');
      }
    });
  };

  const handleRegisterSubmit = (e) => {
    e.preventDefault();
    const { name, email, password, confirmPassword } = registerData;
    if (!name || !email || !password || !confirmPassword) {
      toast.warning('Please enter all fields');
      return;
    }
    if (password !== confirmPassword) {
      toast.error('Passwords do not match');
      return;
    }
    dispatch(register({ name, email, password })).then((result) => {
      if (!result.error) {
        toast.success('Successfully registered!');
      }
    });
  };

  return (
    <div className="max-w-md mx-auto px-4 py-20 sm:py-28">
      <div className="bg-white border border-gray-100 p-8 shadow-md rounded-lg space-y-6">
        
        {/* Tabs header */}
        <div className="flex border-b border-gray-100">
          <button
            onClick={() => setActiveTab('login')}
            className={`flex-1 text-center pb-3 text-xs font-bold uppercase tracking-wider transition-colors border-b-2 ${
              activeTab === 'login' ? 'border-black text-black' : 'border-transparent text-gray-400 hover:text-black'
            }`}
          >
            Login
          </button>
          <button
            onClick={() => setActiveTab('register')}
            className={`flex-1 text-center pb-3 text-xs font-bold uppercase tracking-wider transition-colors border-b-2 ${
              activeTab === 'register' ? 'border-black text-black' : 'border-transparent text-gray-400 hover:text-black'
            }`}
          >
            Register
          </button>
        </div>

        {/* Tab 1: Login Form */}
        {activeTab === 'login' ? (
          <form onSubmit={handleLoginSubmit} className="space-y-4">
            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Email Address</label>
              <input
                type="email"
                name="email"
                placeholder="john@example.com"
                value={loginData.email}
                onChange={handleLoginChange}
                required
                className="w-full text-xs border border-gray-200 rounded px-3 py-2 bg-white focus:outline-none"
              />
            </div>
            
            <div className="space-y-1.5">
              <div className="flex justify-between items-center">
                <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Password</label>
                <a href="#" className="text-[10px] text-gray-400 hover:text-black underline font-semibold">Forgot Password?</a>
              </div>
              <input
                type="password"
                name="password"
                placeholder="••••••••"
                value={loginData.password}
                onChange={handleLoginChange}
                required
                className="w-full text-xs border border-gray-200 rounded px-3 py-2 bg-white focus:outline-none"
              />
            </div>

            <div className="flex items-center space-x-2 pt-1">
              <input type="checkbox" id="remember" className="accent-black rounded" />
              <label htmlFor="remember" className="text-xs text-gray-500 cursor-pointer">Remember Me</label>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-black text-white text-xs font-bold py-3 uppercase tracking-widest hover:bg-neutral-800 transition-colors cursor-pointer disabled:bg-gray-200 disabled:text-gray-400 rounded"
            >
              {loading ? 'Logging In...' : 'Log In'}
            </button>
          </form>
        ) : (
          /* Tab 2: Register Form */
          <form onSubmit={handleRegisterSubmit} className="space-y-4">
            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Full Name</label>
              <input
                type="text"
                name="name"
                placeholder="John Doe"
                value={registerData.name}
                onChange={handleRegisterChange}
                required
                className="w-full text-xs border border-gray-200 rounded px-3 py-2 bg-white focus:outline-none"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Email Address</label>
              <input
                type="email"
                name="email"
                placeholder="john@example.com"
                value={registerData.email}
                onChange={handleRegisterChange}
                required
                className="w-full text-xs border border-gray-200 rounded px-3 py-2 bg-white focus:outline-none"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Password</label>
              <input
                type="password"
                name="password"
                placeholder="Min 6 characters"
                value={registerData.password}
                onChange={handleRegisterChange}
                required
                className="w-full text-xs border border-gray-200 rounded px-3 py-2 bg-white focus:outline-none"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Confirm Password</label>
              <input
                type="password"
                name="confirmPassword"
                placeholder="Confirm password"
                value={registerData.confirmPassword}
                onChange={handleRegisterChange}
                required
                className="w-full text-xs border border-gray-200 rounded px-3 py-2 bg-white focus:outline-none"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-black text-white text-xs font-bold py-3 uppercase tracking-widest hover:bg-neutral-800 transition-colors cursor-pointer disabled:bg-gray-200 disabled:text-gray-400 rounded"
            >
              {loading ? 'Creating Account...' : 'Register'}
            </button>
          </form>
        )}

        {/* Demo Credentials Alert box */}
        <div className="bg-neutral-50 p-4 border border-gray-200 rounded space-y-1 text-[11px] text-gray-500">
          <p className="font-bold text-black text-xs mb-1">Demo accounts available:</p>
          <p><strong>Customer:</strong> john@example.com / password123</p>
          <p><strong>Admin:</strong> admin@example.com / password123</p>
        </div>

      </div>
    </div>
  );
};

export default Auth;
