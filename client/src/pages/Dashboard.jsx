import React, { useEffect, useState } from 'react';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { FiUser, FiShoppingBag, FiHeart, FiMapPin, FiLogOut, FiPlus, FiTrash2, FiEdit2, FiCheck } from 'react-icons/fi';
import { logout, fetchAddresses, addAddress, deleteAddress, toggleWishlist, fetchWishlist, updateProfile } from '../redux/slices/authSlice.js';
import { fetchMyOrders } from '../redux/slices/orderSlice.js';
import { addToCart } from '../redux/slices/cartSlice.js';
import { toast } from 'react-toastify';

const Dashboard = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const dispatch = useDispatch();

  const { userInfo, addresses, wishlist } = useSelector((state) => state.auth);
  const { orders, loading: ordersLoading } = useSelector((state) => state.orders);

  // Tab State
  const [activeTab, setActiveTab] = useState('profile');

  // Form States
  const [profileData, setProfileData] = useState({ name: userInfo?.name || '', email: userInfo?.email || '', password: '' });
  const [addressForm, setAddressForm] = useState({ street: '', city: '', state: '', zipCode: '', phone: '', isDefault: false });
  const [showAddressForm, setShowAddressForm] = useState(false);
  const [selectedOrderDetails, setSelectedOrderDetails] = useState(null);

  // Read tab parameter from URL
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const tab = params.get('tab');
    if (tab) setActiveTab(tab);
  }, [location.search]);

  // Load Data
  useEffect(() => {
    if (!userInfo) {
      navigate('/auth');
      return;
    }
    dispatch(fetchAddresses());
    dispatch(fetchWishlist());
    dispatch(fetchMyOrders());
  }, [dispatch, userInfo, navigate]);

  const handleLogout = () => {
    dispatch(logout());
    navigate('/');
  };

  const handleProfileUpdate = (e) => {
    e.preventDefault();
    dispatch(updateProfile(profileData)).then((res) => {
      if (!res.error) {
        toast.success('Profile updated successfully!');
      } else {
        toast.error(res.payload || 'Failed to update profile');
      }
    });
  };

  const handleAddressSubmit = (e) => {
    e.preventDefault();
    const { street, city, state, zipCode, phone } = addressForm;
    if (!street || !city || !state || !zipCode || !phone) {
      toast.warning('Please fill in all address fields');
      return;
    }
    dispatch(addAddress({ ...addressForm, country: 'USA' })).then((res) => {
      if (!res.error) {
        toast.success('Address added successfully!');
        setAddressForm({ street: '', city: '', state: '', zipCode: '', phone: '', isDefault: false });
        setShowAddressForm(false);
      }
    });
  };

  const handleAddressDelete = (id) => {
    dispatch(deleteAddress(id)).then(() => {
      toast.success('Address removed');
    });
  };

  const handleWishlistRemove = (id) => {
    dispatch(toggleWishlist(id)).then(() => {
      toast.success('Removed from wishlist');
    });
  };

  const handleAddToCart = (product) => {
    dispatch(addToCart({
      product: product._id,
      title: product.title,
      price: product.price,
      discountPrice: product.discountPrice,
      image: product.images[0],
      quantity: 1,
      size: product.sizes[0] || 'M',
      color: product.colors[0] || 'Black',
      stock: product.stock
    }));
    toast.success(`${product.title} added to cart!`);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16">
      
      <div className="flex flex-col lg:flex-row gap-8">
        
        {/* Left Side: Sidebar Tabs Navigation */}
        <aside className="w-full lg:w-64 shrink-0 bg-neutral-50 border border-gray-100 p-6 rounded-lg h-fit space-y-2">
          <div className="pb-4 mb-4 border-b border-gray-200">
            <h3 className="font-display font-extrabold text-sm uppercase tracking-wider text-black">{userInfo?.name}</h3>
            <p className="text-[10px] text-gray-500 font-bold uppercase">{userInfo?.role} account</p>
          </div>

          <button
            onClick={() => setActiveTab('profile')}
            className={`w-full flex items-center px-4 py-2.5 text-xs font-bold uppercase tracking-wider rounded transition-colors ${
              activeTab === 'profile' ? 'bg-black text-white' : 'text-gray-600 hover:bg-gray-100'
            }`}
          >
            <FiUser className="mr-3 w-4 h-4" /> My Profile
          </button>
          
          <button
            onClick={() => setActiveTab('orders')}
            className={`w-full flex items-center px-4 py-2.5 text-xs font-bold uppercase tracking-wider rounded transition-colors ${
              activeTab === 'orders' ? 'bg-black text-white' : 'text-gray-600 hover:bg-gray-100'
            }`}
          >
            <FiShoppingBag className="mr-3 w-4 h-4" /> My Orders
          </button>

          <button
            onClick={() => setActiveTab('wishlist')}
            className={`w-full flex items-center px-4 py-2.5 text-xs font-bold uppercase tracking-wider rounded transition-colors ${
              activeTab === 'wishlist' ? 'bg-black text-white' : 'text-gray-600 hover:bg-gray-100'
            }`}
          >
            <FiHeart className="mr-3 w-4 h-4" /> Wishlist
          </button>

          <button
            onClick={() => setActiveTab('address')}
            className={`w-full flex items-center px-4 py-2.5 text-xs font-bold uppercase tracking-wider rounded transition-colors ${
              activeTab === 'address' ? 'bg-black text-white' : 'text-gray-600 hover:bg-gray-100'
            }`}
          >
            <FiMapPin className="mr-3 w-4 h-4" /> Address Book
          </button>

          <button
            onClick={handleLogout}
            className="w-full flex items-center px-4 py-2.5 text-xs font-bold uppercase tracking-wider rounded text-red-600 hover:bg-red-50 border-t border-gray-200 mt-4"
          >
            <FiLogOut className="mr-3 w-4 h-4" /> Logout
          </button>
        </aside>

        {/* Right Side: Tab Panel Content */}
        <main className="flex-1 bg-white border border-gray-100 p-6 sm:p-8 rounded-lg shadow-sm">
          
          {/* Tab 1: Profile */}
          {activeTab === 'profile' && (
            <div className="space-y-6">
              <h2 className="font-display font-extrabold text-lg uppercase tracking-wider border-b border-gray-100 pb-3">Account Details</h2>
              <form onSubmit={handleProfileUpdate} className="space-y-4 max-w-md">
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Full Name</label>
                  <input
                    type="text"
                    value={profileData.name}
                    onChange={(e) => setProfileData({ ...profileData, name: e.target.value })}
                    className="w-full text-xs border border-gray-200 rounded px-3 py-2 bg-white"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Email Address</label>
                  <input
                    type="email"
                    value={profileData.email}
                    onChange={(e) => setProfileData({ ...profileData, email: e.target.value })}
                    className="w-full text-xs border border-gray-200 rounded px-3 py-2 bg-white"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Update Password (Optional)</label>
                  <input
                    type="password"
                    placeholder="Leave blank to keep current password"
                    value={profileData.password}
                    onChange={(e) => setProfileData({ ...profileData, password: e.target.value })}
                    className="w-full text-xs border border-gray-200 rounded px-3 py-2 bg-white"
                  />
                </div>
                <button type="submit" className="bg-black text-white text-xs font-bold uppercase tracking-widest px-6 py-3 hover:bg-neutral-800 transition-colors cursor-pointer rounded">
                  Save Changes
                </button>
              </form>
            </div>
          )}

          {/* Tab 2: Orders */}
          {activeTab === 'orders' && (
            <div className="space-y-6">
              <h2 className="font-display font-extrabold text-lg uppercase tracking-wider border-b border-gray-100 pb-3">My Orders</h2>
              {ordersLoading ? (
                <div className="text-center py-10"><div className="animate-spin rounded-full h-8 w-8 border-b-2 border-black mx-auto"></div></div>
              ) : orders.length === 0 ? (
                <p className="text-xs text-gray-400 italic">You have not placed any orders yet.</p>
              ) : (
                <div className="space-y-4">
                  {orders.map((order) => (
                    <div key={order._id} className="border border-gray-200 rounded p-5 space-y-4">
                      
                      {/* Order info header */}
                      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center text-xs gap-2 border-b border-gray-100 pb-3">
                        <div>
                          <p className="text-gray-400">Order ID</p>
                          <p className="font-bold text-black font-mono">{order._id}</p>
                        </div>
                        <div>
                          <p className="text-gray-400">Placed on</p>
                          <p className="font-bold text-black">{new Date(order.createdAt).toLocaleDateString()}</p>
                        </div>
                        <div>
                          <p className="text-gray-400">Order Status</p>
                          <span className={`inline-block font-bold px-2.5 py-0.5 rounded text-[10px] tracking-wide uppercase ${
                            order.orderStatus === 'Delivered' ? 'bg-green-100 text-green-700' :
                            order.orderStatus === 'Shipped' ? 'bg-blue-100 text-blue-700' :
                            order.orderStatus === 'Cancelled' ? 'bg-red-100 text-red-700' :
                            'bg-yellow-100 text-yellow-700'
                          }`}>
                            {order.orderStatus}
                          </span>
                        </div>
                        <div>
                          <p className="text-gray-400">Total Price</p>
                          <p className="font-extrabold text-black">${order.totalAmount.toFixed(2)}</p>
                        </div>
                      </div>

                      {/* Items previews */}
                      <div className="flex flex-wrap gap-4 items-center justify-between">
                        <div className="flex flex-wrap gap-2">
                          {order.products.slice(0, 3).map((item, idx) => (
                            <div key={idx} className="w-12 h-16 border border-gray-100 rounded overflow-hidden">
                              <img src={item.product?.images?.[0] || 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=100'} alt="" className="w-full h-full object-cover" />
                            </div>
                          ))}
                          {order.products.length > 3 && (
                            <div className="w-12 h-16 bg-gray-50 flex items-center justify-center text-xs font-bold text-gray-500 border rounded">
                              +{order.products.length - 3}
                            </div>
                          )}
                        </div>
                        
                        <button
                          onClick={() => setSelectedOrderDetails(order)}
                          className="border border-black text-black px-4 py-2 text-[10px] font-bold uppercase tracking-wider hover:bg-black hover:text-white transition-colors"
                        >
                          View Details
                        </button>
                      </div>

                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Tab 3: Wishlist */}
          {activeTab === 'wishlist' && (
            <div className="space-y-6">
              <h2 className="font-display font-extrabold text-lg uppercase tracking-wider border-b border-gray-100 pb-3">My Wishlist</h2>
              {wishlist.length === 0 ? (
                <p className="text-xs text-gray-400 italic">No wishlisted products yet.</p>
              ) : (
                <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                  {wishlist.map((prod) => (
                    <div key={prod._id} className="border border-gray-100 overflow-hidden flex flex-col h-full shadow-sm hover:shadow-md transition-shadow relative">
                      
                      {/* Delete icon */}
                      <button
                        onClick={() => handleWishlistRemove(prod._id)}
                        className="absolute top-2 right-2 bg-white/80 p-2 rounded-full text-red-500 hover:text-red-700 z-10"
                        title="Remove"
                      >
                        <FiTrash2 className="w-3.5 h-3.5" />
                      </button>

                      <div className="h-48 bg-neutral-100 overflow-hidden">
                        <img src={prod.images[0]} alt="" className="w-full h-full object-cover" />
                      </div>
                      
                      <div className="p-4 flex flex-col flex-1 space-y-1">
                        <span className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">{prod.brand}</span>
                        <Link to={`/products/${prod._id}`} className="font-display font-bold text-xs hover:text-accent line-clamp-1">{prod.title}</Link>
                        <span className="text-xs font-extrabold">${prod.price}</span>
                        <button
                          onClick={() => handleAddToCart(prod)}
                          className="mt-3 w-full bg-black text-white text-[10px] py-2 font-bold uppercase tracking-wider hover:bg-neutral-800 transition-colors flex items-center justify-center space-x-1"
                        >
                          <FiShoppingBag /> <span>Add to Cart</span>
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Tab 4: Address Book */}
          {activeTab === 'address' && (
            <div className="space-y-6">
              <div className="flex justify-between items-center border-b border-gray-100 pb-3">
                <h2 className="font-display font-extrabold text-lg uppercase tracking-wider">Address Book</h2>
                <button
                  onClick={() => setShowAddressForm(!showAddressForm)}
                  className="bg-black text-white px-3 py-1.5 text-[10px] font-bold uppercase tracking-widest hover:bg-neutral-800 transition-colors flex items-center space-x-1"
                >
                  <FiPlus /> <span>Add Address</span>
                </button>
              </div>

              {/* Add Address Form drawer */}
              {showAddressForm && (
                <form onSubmit={handleAddressSubmit} className="bg-neutral-50 p-6 rounded border border-gray-200 space-y-4 max-w-md">
                  <h4 className="text-xs font-bold text-gray-700">New Address</h4>
                  <div className="space-y-1.5">
                    <label className="text-[9px] font-bold text-gray-400 uppercase">Street Address</label>
                    <input
                      type="text"
                      value={addressForm.street}
                      onChange={(e) => setAddressForm({ ...addressForm, street: e.target.value })}
                      required
                      className="w-full text-xs border border-gray-200 rounded px-3 py-2 bg-white focus:outline-none"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-[9px] font-bold text-gray-400 uppercase">City</label>
                      <input
                        type="text"
                        value={addressForm.city}
                        onChange={(e) => setAddressForm({ ...addressForm, city: e.target.value })}
                        required
                        className="w-full text-xs border border-gray-200 rounded px-3 py-2 bg-white"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-[9px] font-bold text-gray-400 uppercase">State</label>
                      <input
                        type="text"
                        value={addressForm.state}
                        onChange={(e) => setAddressForm({ ...addressForm, state: e.target.value })}
                        required
                        className="w-full text-xs border border-gray-200 rounded px-3 py-2 bg-white"
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-[9px] font-bold text-gray-400 uppercase">Zip Code</label>
                      <input
                        type="text"
                        value={addressForm.zipCode}
                        onChange={(e) => setAddressForm({ ...addressForm, zipCode: e.target.value })}
                        required
                        className="w-full text-xs border border-gray-200 rounded px-3 py-2 bg-white"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-[9px] font-bold text-gray-400 uppercase">Phone Number</label>
                      <input
                        type="text"
                        value={addressForm.phone}
                        onChange={(e) => setAddressForm({ ...addressForm, phone: e.target.value })}
                        required
                        className="w-full text-xs border border-gray-200 rounded px-3 py-2 bg-white"
                      />
                    </div>
                  </div>
                  <div className="flex items-center space-x-2 pt-2">
                    <input
                      type="checkbox"
                      id="isDefault"
                      checked={addressForm.isDefault}
                      onChange={(e) => setAddressForm({ ...addressForm, isDefault: e.target.checked })}
                      className="accent-black"
                    />
                    <label htmlFor="isDefault" className="text-xs text-gray-500 cursor-pointer">Set as default address</label>
                  </div>
                  
                  <div className="flex space-x-3 pt-2">
                    <button type="submit" className="bg-black text-white text-xs font-bold py-2 px-5 uppercase hover:bg-neutral-800 transition-colors">Save Address</button>
                    <button type="button" onClick={() => setShowAddressForm(false)} className="border border-gray-200 text-xs py-2 px-5 uppercase hover:bg-gray-100 transition-colors">Cancel</button>
                  </div>
                </form>
              )}

              {/* Addresses List */}
              {addresses.length === 0 ? (
                <p className="text-xs text-gray-400 italic">No addresses saved yet. Use the add address button above.</p>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {addresses.map((addr) => (
                    <div key={addr._id} className="border border-gray-200 rounded p-4 space-y-2 flex flex-col justify-between">
                      <div className="space-y-1">
                        <div className="flex items-center space-x-2">
                          <span className="font-bold text-xs text-gray-800">Address Details</span>
                          {addr.isDefault && (
                            <span className="bg-green-100 text-green-700 text-[8px] font-extrabold px-2 py-0.5 rounded tracking-wide uppercase flex items-center">
                              <FiCheck className="mr-0.5" /> Default
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-gray-600 leading-snug">{addr.street}</p>
                        <p className="text-xs text-gray-600 leading-snug">{addr.city}, {addr.state} {addr.zipCode}</p>
                        <p className="text-[10px] text-gray-400">Phone: {addr.phone}</p>
                      </div>

                      <button
                        onClick={() => handleAddressDelete(addr._id)}
                        className="self-end text-red-500 hover:text-red-700 text-xs flex items-center space-x-1 pt-2 font-bold uppercase tracking-wider text-[10px]"
                      >
                        <FiTrash2 className="w-3.5 h-3.5" />
                        <span>Delete</span>
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

        </main>
      </div>

      {/* Modal/Overlay Order Details */}
      {selectedOrderDetails && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
          <div className="bg-white border border-gray-200 rounded-lg max-w-2xl w-full max-h-[85vh] overflow-y-auto p-6 sm:p-8 space-y-6 relative">
            <button
              onClick={() => setSelectedOrderDetails(null)}
              className="absolute top-4 right-4 text-gray-400 hover:text-black"
            >
              Close (Esc)
            </button>

            <h2 className="font-display font-extrabold text-lg uppercase tracking-wider border-b border-gray-100 pb-3">Order Details</h2>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-xs text-gray-600">
              <div className="space-y-1">
                <p className="font-bold text-black uppercase tracking-wider text-[10px] text-gray-400">Order Information</p>
                <p><strong>ID:</strong> {selectedOrderDetails._id}</p>
                <p><strong>Date:</strong> {new Date(selectedOrderDetails.createdAt).toLocaleString()}</p>
                <p><strong>Payment Method:</strong> {selectedOrderDetails.paymentMethod}</p>
                <p><strong>Payment Status:</strong> {selectedOrderDetails.paymentStatus}</p>
              </div>
              <div className="space-y-1">
                <p className="font-bold text-black uppercase tracking-wider text-[10px] text-gray-400">Shipping Location</p>
                <p><strong>Recipient:</strong> {selectedOrderDetails.shippingAddress.name}</p>
                <p><strong>Street:</strong> {selectedOrderDetails.shippingAddress.street}</p>
                <p><strong>City:</strong> {selectedOrderDetails.shippingAddress.city}, {selectedOrderDetails.shippingAddress.state} {selectedOrderDetails.shippingAddress.zipCode}</p>
                <p><strong>Phone:</strong> {selectedOrderDetails.shippingAddress.phone}</p>
              </div>
            </div>

            {/* Products Table */}
            <div className="space-y-3 pt-4 border-t border-gray-100">
              <p className="font-bold text-black uppercase tracking-wider text-[10px] text-gray-400 mb-2">Items Purchased</p>
              <div className="divide-y divide-gray-100 border border-gray-100 rounded px-4">
                {selectedOrderDetails.products.map((item, idx) => (
                  <div key={idx} className="py-3 flex items-center justify-between text-xs">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-14 border border-gray-100 bg-neutral-50 overflow-hidden shrink-0">
                        <img src={item.product?.images?.[0] || 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=100'} alt="" className="w-full h-full object-cover" />
                      </div>
                      <div>
                        <p className="font-bold text-gray-800 line-clamp-1">{item.product?.title}</p>
                        <p className="text-[10px] text-gray-400">Size: {item.size} | Color: {item.color} | Qty: {item.quantity}</p>
                      </div>
                    </div>
                    <span className="font-extrabold">${(item.price * item.quantity).toFixed(2)}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Calculations breakdown */}
            <div className="flex justify-end pt-4 border-t border-gray-100">
              <div className="w-60 space-y-2 text-xs text-gray-500">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span className="font-semibold text-black">${(selectedOrderDetails.totalAmount - selectedOrderDetails.taxAmount - selectedOrderDetails.shippingAmount + selectedOrderDetails.discountAmount).toFixed(2)}</span>
                </div>
                {selectedOrderDetails.discountAmount > 0 && (
                  <div className="flex justify-between text-green-600">
                    <span>Discount</span>
                    <span>-${selectedOrderDetails.discountAmount.toFixed(2)}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span>Tax (8%)</span>
                  <span className="font-semibold text-black">${selectedOrderDetails.taxAmount.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Shipping</span>
                  <span className="font-semibold text-black">${selectedOrderDetails.shippingAmount.toFixed(2)}</span>
                </div>
                <hr className="border-gray-200" />
                <div className="flex justify-between font-extrabold text-sm text-black">
                  <span>Total Amount</span>
                  <span>${selectedOrderDetails.totalAmount.toFixed(2)}</span>
                </div>
              </div>
            </div>

          </div>
        </div>
      )}

    </div>
  );
};

export default Dashboard;
