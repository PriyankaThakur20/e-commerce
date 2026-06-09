import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { FiSearch, FiHeart, FiShoppingBag, FiUser, FiMenu, FiX, FiLogOut, FiLayout } from 'react-icons/fi';
import { logout } from '../redux/slices/authSlice.js';

const Header = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [searchOpen, setSearchOpen] = useState(false);
  const [keyword, setKeyword] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);

  const { userInfo, wishlist } = useSelector((state) => state.auth);
  const { cartItems } = useSelector((state) => state.cart);

  const handleSearch = (e) => {
    e.preventDefault();
    if (keyword.trim()) {
      navigate(`/shop?keyword=${encodeURIComponent(keyword.trim())}`);
      setSearchOpen(false);
      setKeyword('');
    }
  };

  const handleLogout = () => {
    dispatch(logout());
    setProfileDropdownOpen(false);
    navigate('/');
  };

  const categories = [
    { name: 'Men Clothing', link: '/shop?category=Men Clothing' },
    { name: 'Women Clothing', link: '/shop?category=Women Clothing' },
    { name: 'Kids Clothing', link: '/shop?category=Kids Clothing' },
    { name: 'Winter Wear', link: '/shop?category=Winter Wear' },
    { name: 'Summer Wear', link: '/shop?category=Summer Wear' },
    { name: 'Sports Wear', link: '/shop?category=Sports Wear' },
    { name: 'Ethnic Wear', link: '/shop?category=Ethnic Wear' }
  ];

  return (
    <header className="sticky top-0 z-50 w-full glass shadow-sm transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          
          {/* Mobile Menu Icon */}
          <div className="flex items-center lg:hidden">
            <button
              onClick={() => setMobileMenuOpen(true)}
              className="text-gray-800 hover:text-black focus:outline-none"
              aria-label="Open menu"
            >
              <FiMenu className="h-6 w-6" />
            </button>
          </div>

          {/* Logo */}
          <div className="flex-1 flex justify-center lg:justify-start">
            <Link to="/" className="font-display font-extrabold text-2xl tracking-widest text-black">
              AURA<span className="text-accent">.</span>CO
            </Link>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex space-x-8">
            <Link to="/" className="text-sm font-medium text-gray-800 hover:text-black transition-colors hover-underline">
              Home
            </Link>
            <div className="relative group">
              <Link to="/shop" className="text-sm font-medium text-gray-800 group-hover:text-black transition-colors hover-underline flex items-center">
                Shop
              </Link>
              {/* Dropdown */}
              <div className="absolute top-full -left-4 w-56 bg-white shadow-xl border border-gray-100 py-3 rounded-md hidden group-hover:block transition-all duration-300">
                {categories.map((cat) => (
                  <Link
                    key={cat.name}
                    to={cat.link}
                    className="block px-5 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-black"
                  >
                    {cat.name}
                  </Link>
                ))}
              </div>
            </div>
            <Link to="/about" className="text-sm font-medium text-gray-800 hover:text-black transition-colors hover-underline">
              Our Story
            </Link>
            <Link to="/contact" className="text-sm font-medium text-gray-800 hover:text-black transition-colors hover-underline">
              Contact
            </Link>
          </nav>

          {/* Desktop Icons */}
          <div className="flex items-center space-x-5 sm:space-x-6">
            
            {/* Search Bar Toggle */}
            <div className="relative">
              {searchOpen ? (
                <form onSubmit={handleSearch} className="absolute right-0 -top-4 bg-white flex items-center border border-gray-200 rounded-full px-3 py-1.5 shadow-md w-72">
                  <input
                    type="text"
                    placeholder="Search premium apparel..."
                    value={keyword}
                    onChange={(e) => setKeyword(e.target.value)}
                    className="w-full text-xs focus:outline-none px-1"
                    autoFocus
                  />
                  <button type="submit" className="text-gray-500 hover:text-black p-1">
                    <FiSearch className="h-4 w-4" />
                  </button>
                  <button type="button" onClick={() => setSearchOpen(false)} className="text-gray-400 hover:text-black p-1">
                    <FiX className="h-4 w-4" />
                  </button>
                </form>
              ) : (
                <button onClick={() => setSearchOpen(true)} className="text-gray-800 hover:text-black transition-colors p-1" aria-label="Search">
                  <FiSearch className="h-5 w-5" />
                </button>
              )}
            </div>

            {/* Wishlist */}
            <Link to="/dashboard?tab=wishlist" className="relative text-gray-800 hover:text-black transition-colors p-1" aria-label="Wishlist">
              <FiHeart className="h-5 w-5" />
              {wishlist.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-accent text-white text-[10px] w-4 h-4 flex items-center justify-center rounded-full font-bold">
                  {wishlist.length}
                </span>
              )}
            </Link>

            {/* Cart */}
            <Link to="/cart" className="relative text-gray-800 hover:text-black transition-colors p-1" aria-label="Shopping Cart">
              <FiShoppingBag className="h-5 w-5" />
              {cartItems.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-black text-white text-[10px] w-4 h-4 flex items-center justify-center rounded-full font-bold">
                  {cartItems.reduce((acc, item) => acc + item.quantity, 0)}
                </span>
              )}
            </Link>

            {/* User Profile */}
            <div className="relative">
              {userInfo ? (
                <>
                  <button
                    onClick={() => setProfileDropdownOpen(!profileDropdownOpen)}
                    className="flex items-center space-x-1.5 text-gray-800 hover:text-black focus:outline-none p-1"
                  >
                    <FiUser className="h-5 w-5" />
                    <span className="hidden md:inline text-xs font-semibold max-w-[80px] truncate">{userInfo.name.split(' ')[0]}</span>
                  </button>

                  {/* Profile Dropdown */}
                  {profileDropdownOpen && (
                    <div className="absolute right-0 mt-3 w-52 bg-white shadow-xl border border-gray-100 py-2 rounded-md transition-all duration-300">
                      <div className="px-4 py-2 border-b border-gray-100">
                        <p className="text-xs text-gray-500">Logged in as</p>
                        <p className="text-xs font-bold text-gray-800 truncate">{userInfo.email}</p>
                      </div>
                      <Link
                        to="/dashboard"
                        onClick={() => setProfileDropdownOpen(false)}
                        className="flex items-center px-4 py-2.5 text-xs text-gray-700 hover:bg-gray-50 hover:text-black"
                      >
                        <FiUser className="mr-2" /> My Profile
                      </Link>
                      <Link
                        to="/dashboard?tab=orders"
                        onClick={() => setProfileDropdownOpen(false)}
                        className="flex items-center px-4 py-2.5 text-xs text-gray-700 hover:bg-gray-50 hover:text-black"
                      >
                        <FiShoppingBag className="mr-2" /> My Orders
                      </Link>
                      {userInfo.role === 'admin' && (
                        <Link
                          to="/admin"
                          onClick={() => setProfileDropdownOpen(false)}
                          className="flex items-center px-4 py-2.5 text-xs text-accent hover:bg-gray-50 font-semibold"
                        >
                          <FiLayout className="mr-2 text-accent" /> Admin Dashboard
                        </Link>
                      )}
                      <button
                        onClick={handleLogout}
                        className="w-full flex items-center px-4 py-2.5 text-xs text-red-600 hover:bg-red-50 border-t border-gray-50"
                      >
                        <FiLogOut className="mr-2" /> Logout
                      </button>
                    </div>
                  )}
                </>
              ) : (
                <Link to="/auth" className="flex items-center space-x-1 text-gray-800 hover:text-black text-xs font-semibold p-1">
                  <FiUser className="h-5 w-5" />
                  <span className="hidden md:inline">Sign In</span>
                </Link>
              )}
            </div>

          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          {/* Overlay */}
          <div className="fixed inset-0 bg-black/50" onClick={() => setMobileMenuOpen(false)}></div>
          
          {/* Drawer Panel */}
          <div className="relative flex flex-col w-full max-w-xs bg-white h-full shadow-2xl py-5 px-6 z-10">
            <div className="flex items-center justify-between border-b border-gray-100 pb-4">
              <span className="font-display font-extrabold text-xl tracking-wider">AURA.CO</span>
              <button onClick={() => setMobileMenuOpen(false)} className="text-gray-500 hover:text-black">
                <FiX className="h-6 w-6" />
              </button>
            </div>

            {/* Mobile Search */}
            <form onSubmit={handleSearch} className="mt-5 flex items-center border border-gray-200 rounded-full px-3 py-1.5 shadow-sm">
              <input
                type="text"
                placeholder="Search..."
                value={keyword}
                onChange={(e) => setKeyword(e.target.value)}
                className="w-full text-xs focus:outline-none px-1"
              />
              <button type="submit" className="text-gray-500 hover:text-black p-1">
                <FiSearch className="h-4 w-4" />
              </button>
            </form>

            {/* Mobile Links */}
            <div className="mt-8 flex flex-col space-y-4 overflow-y-auto flex-1 pr-2">
              <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">Collections</p>
              {categories.map((cat) => (
                <Link
                  key={cat.name}
                  to={cat.link}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-sm font-medium text-gray-800 hover:text-black transition-colors"
                >
                  {cat.name}
                </Link>
              ))}
              
              <hr className="border-gray-100" />
              
              <Link to="/shop" onClick={() => setMobileMenuOpen(false)} className="text-sm font-medium text-gray-800 hover:text-black">
                All Products
              </Link>
              <Link to="/about" onClick={() => setMobileMenuOpen(false)} className="text-sm font-medium text-gray-800 hover:text-black">
                Our Story
              </Link>
              <Link to="/contact" onClick={() => setMobileMenuOpen(false)} className="text-sm font-medium text-gray-800 hover:text-black">
                Contact Us
              </Link>
            </div>
            
            {/* User Session Bottom Panel */}
            <div className="border-t border-gray-100 pt-4 mt-auto">
              {userInfo ? (
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs text-gray-400">Account</p>
                    <p className="text-sm font-bold truncate max-w-[180px]">{userInfo.name}</p>
                  </div>
                  <button onClick={handleLogout} className="text-red-500 hover:text-red-700">
                    <FiLogOut className="h-5 w-5" />
                  </button>
                </div>
              ) : (
                <Link
                  to="/auth"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full block text-center bg-black text-white text-sm py-2.5 rounded font-semibold hover:bg-neutral-800 transition-colors"
                >
                  Login / Register
                </Link>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
