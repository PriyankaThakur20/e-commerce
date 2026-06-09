import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { FiLayout, FiBox, FiShoppingBag, FiUsers, FiTag, FiImage, FiPlus, FiTrash2, FiEdit2, FiCheck, FiX, FiUploadCloud } from 'react-icons/fi';
import { fetchAdminBanners, createBanner, deleteBanner, fetchAdminCoupons, createCoupon, deleteCoupon, fetchProducts, createProduct, updateProduct, deleteProduct } from '../redux/slices/productSlice.js';
import { fetchAdminOrders, updateOrderStatus, fetchAdminMetrics } from '../redux/slices/orderSlice.js';
import API from '../services/api.js';
import { toast } from 'react-toastify';

const AdminDashboard = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  // Selectors
  const { userInfo } = useSelector((state) => state.auth);
  const { products, banners, coupons } = useSelector((state) => state.products);
  const { orders, metrics } = useSelector((state) => state.orders);

  // Users list from authSlice (fetched inside component)
  const [usersList, setUsersList] = useState([]);
  const [activeTab, setActiveTab] = useState('analytics');

  // CRUD modal states
  const [showProductModal, setShowProductModal] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [productForm, setProductForm] = useState({
    title: '', description: '', price: '', discountPrice: '', category: 'Casual Wear', gender: 'Men', brand: '', sizes: ['M', 'L'], colors: ['Black'], stock: '', images: []
  });

  const [showCouponModal, setShowCouponModal] = useState(false);
  const [couponForm, setCouponForm] = useState({ code: '', discount: '', expiryDate: '' });

  const [showBannerModal, setShowBannerModal] = useState(false);
  const [bannerForm, setBannerForm] = useState({ title: '', subtitle: '', image: '', link: '/shop' });

  const [imageUploading, setImageUploading] = useState(false);

  useEffect(() => {
    // Role Authorization guard
    if (!userInfo || userInfo.role !== 'admin') {
      toast.error('Not authorized as an admin');
      navigate('/dashboard');
      return;
    }

    // Load initial data
    dispatch(fetchAdminMetrics());
    dispatch(fetchProducts({ limit: 100 }));
    dispatch(fetchAdminOrders());
    dispatch(fetchAdminBanners());
    dispatch(fetchAdminCoupons());

    // Fetch users list
    API.get('/auth/users').then(({ data }) => setUsersList(data)).catch((err) => console.error(err));
  }, [dispatch, userInfo, navigate]);

  const handleStatusChange = (orderId, newStatus) => {
    dispatch(updateOrderStatus({ id: orderId, status: newStatus })).then(() => {
      toast.success('Order status updated!');
      dispatch(fetchAdminMetrics()); // reload metrics
    });
  };

  const handleUserDelete = (userId) => {
    if (window.confirm('Are you sure you want to delete this user?')) {
      API.delete(`/auth/users/${userId}`).then(() => {
        toast.success('User deleted successfully');
        setUsersList(prev => prev.filter(u => u._id !== userId));
      }).catch(err => toast.error(err.response?.data?.message || err.message));
    }
  };

  const handleCouponCreate = (e) => {
    e.preventDefault();
    dispatch(createCoupon(couponForm)).then((res) => {
      if (!res.error) {
        toast.success('Coupon created successfully!');
        setCouponForm({ code: '', discount: '', expiryDate: '' });
        setShowCouponModal(false);
      } else {
        toast.error(res.payload || 'Failed to create coupon');
      }
    });
  };

  const handleCouponDelete = (id) => {
    dispatch(deleteCoupon(id)).then(() => toast.success('Coupon deleted'));
  };

  const handleBannerCreate = (e) => {
    e.preventDefault();
    dispatch(createBanner(bannerForm)).then((res) => {
      if (!res.error) {
        toast.success('Banner added successfully!');
        setBannerForm({ title: '', subtitle: '', image: '', link: '/shop' });
        setShowBannerModal(false);
      }
    });
  };

  const handleBannerDelete = (id) => {
    dispatch(deleteBanner(id)).then(() => toast.success('Banner deleted'));
  };

  // Image Upload helper using Multer endpoint
  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const formData = new FormData();
    formData.append('image', file);
    setImageUploading(true);

    try {
      const { data } = await API.post('/upload', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      setProductForm(prev => ({
        ...prev,
        images: [...prev.images, data.url]
      }));
      toast.success('Image uploaded successfully!');
    } catch (error) {
      toast.error('Image upload failed. Pasting manual URLs is supported.');
    } finally {
      setImageUploading(false);
    }
  };

  const handleProductSubmit = (e) => {
    e.preventDefault();
    const formattedForm = {
      ...productForm,
      price: Number(productForm.price),
      discountPrice: Number(productForm.discountPrice) || 0,
      stock: Number(productForm.stock),
      sizes: Array.isArray(productForm.sizes) ? productForm.sizes : productForm.sizes.split(',').map(s => s.trim()),
      colors: Array.isArray(productForm.colors) ? productForm.colors : productForm.colors.split(',').map(c => c.trim())
    };

    if (editingProduct) {
      dispatch(updateProduct({ id: editingProduct._id, productData: formattedForm })).then((res) => {
        if (!res.error) {
          toast.success('Product updated!');
          setShowProductModal(false);
          dispatch(fetchProducts({ limit: 100 }));
        }
      });
    } else {
      dispatch(createProduct(formattedForm)).then((res) => {
        if (!res.error) {
          toast.success('Product created!');
          setShowProductModal(false);
          dispatch(fetchProducts({ limit: 100 }));
        }
      });
    }
  };

  const handleProductEdit = (prod) => {
    setEditingProduct(prod);
    setProductForm({
      title: prod.title,
      description: prod.description,
      price: prod.price,
      discountPrice: prod.discountPrice,
      category: prod.category,
      gender: prod.gender,
      brand: prod.brand,
      sizes: prod.sizes,
      colors: prod.colors,
      stock: prod.stock,
      images: prod.images
    });
    setShowProductModal(true);
  };

  const handleProductDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      dispatch(deleteProduct(id)).then(() => {
        toast.success('Product deleted successfully');
      });
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      
      <div className="flex flex-col lg:flex-row gap-8">
        
        {/* Left Side: Sidebar Tabs Navigation */}
        <aside className="w-full lg:w-64 shrink-0 bg-neutral-900 text-white p-6 rounded-lg h-fit space-y-2">
          <div className="pb-4 mb-4 border-b border-neutral-800">
            <h3 className="font-display font-extrabold text-sm uppercase tracking-wider text-accent">Admin Portal</h3>
            <p className="text-[10px] text-neutral-400 font-bold uppercase">Store administrator</p>
          </div>

          <button
            onClick={() => setActiveTab('analytics')}
            className={`w-full flex items-center px-4 py-2.5 text-xs font-bold uppercase tracking-wider rounded transition-colors ${
              activeTab === 'analytics' ? 'bg-accent text-white' : 'text-neutral-400 hover:bg-neutral-800 hover:text-white'
            }`}
          >
            <FiLayout className="mr-3 w-4 h-4" /> Dashboard Stats
          </button>
          
          <button
            onClick={() => setActiveTab('products')}
            className={`w-full flex items-center px-4 py-2.5 text-xs font-bold uppercase tracking-wider rounded transition-colors ${
              activeTab === 'products' ? 'bg-accent text-white' : 'text-neutral-400 hover:bg-neutral-800 hover:text-white'
            }`}
          >
            <FiBox className="mr-3 w-4 h-4" /> Products
          </button>

          <button
            onClick={() => setActiveTab('orders')}
            className={`w-full flex items-center px-4 py-2.5 text-xs font-bold uppercase tracking-wider rounded transition-colors ${
              activeTab === 'orders' ? 'bg-accent text-white' : 'text-neutral-400 hover:bg-neutral-800 hover:text-white'
            }`}
          >
            <FiShoppingBag className="mr-3 w-4 h-4" /> Orders
          </button>

          <button
            onClick={() => setActiveTab('users')}
            className={`w-full flex items-center px-4 py-2.5 text-xs font-bold uppercase tracking-wider rounded transition-colors ${
              activeTab === 'users' ? 'bg-accent text-white' : 'text-neutral-400 hover:bg-neutral-800 hover:text-white'
            }`}
          >
            <FiUsers className="mr-3 w-4 h-4" /> User Directory
          </button>

          <button
            onClick={() => setActiveTab('coupons')}
            className={`w-full flex items-center px-4 py-2.5 text-xs font-bold uppercase tracking-wider rounded transition-colors ${
              activeTab === 'coupons' ? 'bg-accent text-white' : 'text-neutral-400 hover:bg-neutral-800 hover:text-white'
            }`}
          >
            <FiTag className="mr-3 w-4 h-4" /> Coupons
          </button>

          <button
            onClick={() => setActiveTab('banners')}
            className={`w-full flex items-center px-4 py-2.5 text-xs font-bold uppercase tracking-wider rounded transition-colors ${
              activeTab === 'banners' ? 'bg-accent text-white' : 'text-neutral-400 hover:bg-neutral-800 hover:text-white'
            }`}
          >
            <FiImage className="mr-3 w-4 h-4" /> Banners
          </button>
        </aside>

        {/* Right Side: Tab Panel Content */}
        <main className="flex-1 bg-white border border-gray-100 p-6 sm:p-8 rounded-lg shadow-sm overflow-x-auto">
          
          {/* Tab 1: Analytics Dashboard */}
          {activeTab === 'analytics' && (
            <div className="space-y-8">
              <h2 className="font-display font-extrabold text-lg uppercase tracking-wider border-b border-gray-100 pb-3">Dashboard Overview</h2>
              
              {/* Stats Card Grid */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="bg-neutral-50 p-5 border border-gray-100 rounded">
                  <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Total Sales</p>
                  <p className="text-xl sm:text-2xl font-extrabold text-black mt-1">${metrics?.totalSales?.toFixed(2) || '0.00'}</p>
                </div>
                <div className="bg-neutral-50 p-5 border border-gray-100 rounded">
                  <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Total Orders</p>
                  <p className="text-xl sm:text-2xl font-extrabold text-black mt-1">{metrics?.totalOrders || 0}</p>
                </div>
                <div className="bg-neutral-50 p-5 border border-gray-100 rounded">
                  <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Total Products</p>
                  <p className="text-xl sm:text-2xl font-extrabold text-black mt-1">{products.length}</p>
                </div>
                <div className="bg-neutral-50 p-5 border border-gray-100 rounded">
                  <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Customers</p>
                  <p className="text-xl sm:text-2xl font-extrabold text-black mt-1">{usersList.length}</p>
                </div>
              </div>

              {/* Status Breakdown Table */}
              <div className="bg-neutral-50 p-6 rounded border border-gray-100 space-y-4">
                <h3 className="font-display font-bold text-xs uppercase tracking-widest text-gray-500">Order Fulfillment Rates</h3>
                <div className="grid grid-cols-2 sm:grid-cols-5 gap-4 text-center">
                  {Object.entries(metrics?.statusCounts || {}).map(([status, count]) => (
                    <div key={status} className="bg-white p-3 border border-gray-200 rounded">
                      <p className="text-[9px] font-bold text-gray-400 uppercase tracking-wider">{status}</p>
                      <p className="text-lg font-bold text-black mt-0.5">{count}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Tab 2: Product Management */}
          {activeTab === 'products' && (
            <div className="space-y-6">
              <div className="flex justify-between items-center border-b border-gray-100 pb-3">
                <h2 className="font-display font-extrabold text-lg uppercase tracking-wider">Product Inventory</h2>
                <button
                  onClick={() => {
                    setEditingProduct(null);
                    setProductForm({ title: '', description: '', price: '', discountPrice: '', category: 'Casual Wear', gender: 'Men', brand: '', sizes: ['M', 'L'], colors: ['Black'], stock: '', images: [] });
                    setShowProductModal(true);
                  }}
                  className="bg-black text-white px-4 py-2 text-[10px] font-bold uppercase tracking-widest hover:bg-neutral-800 flex items-center space-x-1"
                >
                  <FiPlus /> <span>Add Product</span>
                </button>
              </div>

              {/* Products Table */}
              <table className="w-full text-xs text-left">
                <thead className="bg-neutral-50 uppercase text-[9px] text-gray-400 tracking-wider border-b border-gray-200">
                  <tr>
                    <th className="py-3 px-4">Item Details</th>
                    <th className="py-3 px-2">Brand</th>
                    <th className="py-3 px-2">Category</th>
                    <th className="py-3 px-2">Price</th>
                    <th className="py-3 px-2">Stock</th>
                    <th className="py-3 px-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {products.map((p) => (
                    <tr key={p._id} className="hover:bg-neutral-50/50">
                      <td className="py-3 px-4 flex items-center space-x-3">
                        <img src={p.images[0]} className="w-8 h-10 object-cover border border-gray-100" alt="" />
                        <span className="font-bold text-gray-800 line-clamp-1">{p.title}</span>
                      </td>
                      <td className="py-3 px-2 text-gray-500 font-semibold">{p.brand}</td>
                      <td className="py-3 px-2 text-gray-500">{p.category}</td>
                      <td className="py-3 px-2 font-extrabold text-black">${p.price}</td>
                      <td className={`py-3 px-2 font-bold ${p.stock < 5 ? 'text-red-500' : 'text-gray-600'}`}>{p.stock}</td>
                      <td className="py-3 px-4 text-right space-x-3">
                        <button onClick={() => handleProductEdit(p)} className="text-gray-500 hover:text-black" title="Edit"><FiEdit2 className="inline w-3.5 h-3.5" /></button>
                        <button onClick={() => handleProductDelete(p._id)} className="text-red-500 hover:text-red-700" title="Delete"><FiTrash2 className="inline w-3.5 h-3.5" /></button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* Tab 3: Order Management */}
          {activeTab === 'orders' && (
            <div className="space-y-6">
              <h2 className="font-display font-extrabold text-lg uppercase tracking-wider border-b border-gray-100 pb-3">Fulfillment Queue</h2>
              
              <table className="w-full text-xs text-left">
                <thead className="bg-neutral-50 uppercase text-[9px] text-gray-400 tracking-wider border-b border-gray-200">
                  <tr>
                    <th className="py-3 px-4">Order ID</th>
                    <th className="py-3 px-2">Customer</th>
                    <th className="py-3 px-2">Total Amount</th>
                    <th className="py-3 px-2">Payment</th>
                    <th className="py-3 px-4">Order Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {orders.map((o) => (
                    <tr key={o._id} className="hover:bg-neutral-50/50">
                      <td className="py-3 px-4 font-mono font-bold text-black">{o._id}</td>
                      <td className="py-3 px-2 text-gray-500">{o.user?.name || 'Guest User'}</td>
                      <td className="py-3 px-2 font-extrabold text-black">${o.totalAmount.toFixed(2)}</td>
                      <td className="py-3 px-2">
                        <span className={`inline-block px-2 py-0.5 rounded-[3px] text-[9px] font-bold uppercase tracking-wider ${
                          o.paymentStatus === 'Paid' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                        }`}>{o.paymentStatus}</span>
                      </td>
                      <td className="py-3 px-4">
                        <select
                          value={o.orderStatus}
                          onChange={(e) => handleStatusChange(o._id, e.target.value)}
                          className="border border-gray-200 rounded px-2.5 py-1 focus:outline-none bg-white text-xs font-semibold cursor-pointer"
                        >
                          <option value="Pending">Pending</option>
                          <option value="Processing">Processing</option>
                          <option value="Shipped">Shipped</option>
                          <option value="Delivered">Delivered</option>
                          <option value="Cancelled">Cancelled</option>
                        </select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* Tab 4: User Directory */}
          {activeTab === 'users' && (
            <div className="space-y-6">
              <h2 className="font-display font-extrabold text-lg uppercase tracking-wider border-b border-gray-100 pb-3">User Directory</h2>
              
              <table className="w-full text-xs text-left">
                <thead className="bg-neutral-50 uppercase text-[9px] text-gray-400 tracking-wider border-b border-gray-200">
                  <tr>
                    <th className="py-3 px-4">User Name</th>
                    <th className="py-3 px-2">Email Address</th>
                    <th className="py-3 px-2">Role</th>
                    <th className="py-3 px-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {usersList.map((u) => (
                    <tr key={u._id} className="hover:bg-neutral-50/50">
                      <td className="py-3 px-4 font-bold text-gray-800">{u.name}</td>
                      <td className="py-3 px-2 text-gray-500">{u.email}</td>
                      <td className="py-3 px-2">
                        <span className={`inline-block px-2 py-0.5 rounded-[3px] text-[9px] font-bold uppercase tracking-wider ${
                          u.role === 'admin' ? 'bg-accent/20 text-accent font-semibold' : 'bg-neutral-100 text-neutral-600'
                        }`}>{u.role}</span>
                      </td>
                      <td className="py-3 px-4 text-right">
                        {u._id !== userInfo._id && (
                          <button onClick={() => handleUserDelete(u._id)} className="text-red-500 hover:text-red-700" title="Delete"><FiTrash2 className="inline w-3.5 h-3.5" /></button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* Tab 5: Coupons */}
          {activeTab === 'coupons' && (
            <div className="space-y-6">
              <div className="flex justify-between items-center border-b border-gray-100 pb-3">
                <h2 className="font-display font-extrabold text-lg uppercase tracking-wider">Coupon Code Registry</h2>
                <button
                  onClick={() => setShowCouponModal(true)}
                  className="bg-black text-white px-4 py-2 text-[10px] font-bold uppercase tracking-widest hover:bg-neutral-800 flex items-center space-x-1"
                >
                  <FiPlus /> <span>Create Coupon</span>
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {coupons.map((c) => (
                  <div key={c._id} className="border border-gray-200 rounded p-4 flex items-center justify-between">
                    <div>
                      <p className="font-mono font-extrabold text-sm text-black flex items-center">
                        <FiTag className="mr-1.5 text-accent" /> {c.code}
                      </p>
                      <p className="text-[10px] text-gray-400 mt-1 uppercase tracking-wide">
                        {c.discount}% discount | Exp: {new Date(c.expiryDate).toLocaleDateString()}
                      </p>
                    </div>
                    <button onClick={() => handleCouponDelete(c._id)} className="text-red-500 hover:text-red-700 p-1" title="Delete">
                      <FiTrash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Tab 6: Banners */}
          {activeTab === 'banners' && (
            <div className="space-y-6">
              <div className="flex justify-between items-center border-b border-gray-100 pb-3">
                <h2 className="font-display font-extrabold text-lg uppercase tracking-wider">Banners slider</h2>
                <button
                  onClick={() => setShowBannerModal(true)}
                  className="bg-black text-white px-4 py-2 text-[10px] font-bold uppercase tracking-widest hover:bg-neutral-800 flex items-center space-x-1"
                >
                  <FiPlus /> <span>Add Banner</span>
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {banners.map((b) => (
                  <div key={b._id} className="border border-gray-200 rounded overflow-hidden flex flex-col justify-between">
                    <div className="h-32 bg-neutral-100 overflow-hidden relative">
                      <img src={b.image} className="w-full h-full object-cover" alt="" />
                      <div className="absolute inset-0 bg-black/45 p-4 flex flex-col justify-end text-white">
                        <h4 className="font-display font-bold text-sm uppercase">{b.title}</h4>
                        <p className="text-[10px] text-neutral-300">{b.subtitle}</p>
                      </div>
                    </div>
                    <div className="p-3 bg-neutral-50 flex justify-between items-center text-[10px] text-gray-400">
                      <span>Link: {b.link}</span>
                      <button onClick={() => handleBannerDelete(b._id)} className="text-red-500 hover:text-red-700 font-bold uppercase tracking-wide flex items-center space-x-0.5">
                        <FiTrash2 className="w-3.5 h-3.5" /> <span>Delete</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

        </main>
      </div>

      {/* Product CRUD Modal */}
      {showProductModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
          <form onSubmit={handleProductSubmit} className="bg-white border border-gray-200 rounded-lg max-w-xl w-full max-h-[85vh] overflow-y-auto p-6 sm:p-8 space-y-4 relative">
            <button type="button" onClick={() => setShowProductModal(false)} className="absolute top-4 right-4 text-gray-400 hover:text-black"><FiX className="w-5 h-5" /></button>
            <h2 className="font-display font-extrabold text-sm uppercase tracking-widest text-gray-800 border-b border-gray-100 pb-2 mb-4">
              {editingProduct ? 'Edit Product' : 'Add Product'}
            </h2>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div className="space-y-1 col-span-2">
                <label className="text-[9px] font-bold text-gray-400 uppercase">Product Title</label>
                <input type="text" value={productForm.title} onChange={(e) => setProductForm({...productForm, title: e.target.value})} required className="w-full border border-gray-200 rounded p-2" />
              </div>
              <div className="space-y-1 col-span-2">
                <label className="text-[9px] font-bold text-gray-400 uppercase">Description</label>
                <textarea rows="3" value={productForm.description} onChange={(e) => setProductForm({...productForm, description: e.target.value})} required className="w-full border border-gray-200 rounded p-2 focus:outline-none resize-none" />
              </div>
              <div className="space-y-1">
                <label className="text-[9px] font-bold text-gray-400 uppercase">Price ($)</label>
                <input type="number" step="0.01" value={productForm.price} onChange={(e) => setProductForm({...productForm, price: e.target.value})} required className="w-full border border-gray-200 rounded p-2" />
              </div>
              <div className="space-y-1">
                <label className="text-[9px] font-bold text-gray-400 uppercase">Discount Price ($)</label>
                <input type="number" step="0.01" value={productForm.discountPrice} onChange={(e) => setProductForm({...productForm, discountPrice: e.target.value})} className="w-full border border-gray-200 rounded p-2" />
              </div>
              <div className="space-y-1">
                <label className="text-[9px] font-bold text-gray-400 uppercase">Category</label>
                <select value={productForm.category} onChange={(e) => setProductForm({...productForm, category: e.target.value})} className="w-full border border-gray-200 rounded p-2 bg-white">
                  {['Men Clothing', 'Women Clothing', 'Boys Clothing', 'Girls Clothing', 'Kids Clothing', 'Winter Wear', 'Summer Wear', 'Casual Wear', 'Formal Wear', 'Sports Wear', 'Ethnic Wear'].map(c => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>
              <div className="space-y-1">
                <label className="text-[9px] font-bold text-gray-400 uppercase">Gender</label>
                <select value={productForm.gender} onChange={(e) => setProductForm({...productForm, gender: e.target.value})} className="w-full border border-gray-200 rounded p-2 bg-white">
                  {['Men', 'Women', 'Kids', 'Unisex'].map(g => <option key={g} value={g}>{g}</option>)}
                </select>
              </div>
              <div className="space-y-1">
                <label className="text-[9px] font-bold text-gray-400 uppercase">Brand</label>
                <input type="text" value={productForm.brand} onChange={(e) => setProductForm({...productForm, brand: e.target.value})} required className="w-full border border-gray-200 rounded p-2" />
              </div>
              <div className="space-y-1">
                <label className="text-[9px] font-bold text-gray-400 uppercase">Stock Inventory</label>
                <input type="number" value={productForm.stock} onChange={(e) => setProductForm({...productForm, stock: e.target.value})} required className="w-full border border-gray-200 rounded p-2" />
              </div>

              {/* Sizes and Colors (comma separated for editing ease) */}
              <div className="space-y-1">
                <label className="text-[9px] font-bold text-gray-400 uppercase">Sizes (comma separated)</label>
                <input type="text" placeholder="S, M, L, XL" value={productForm.sizes} onChange={(e) => setProductForm({...productForm, sizes: e.target.value})} className="w-full border border-gray-200 rounded p-2" />
              </div>
              <div className="space-y-1">
                <label className="text-[9px] font-bold text-gray-400 uppercase">Colors (comma separated)</label>
                <input type="text" placeholder="Red, Black, White" value={productForm.colors} onChange={(e) => setProductForm({...productForm, colors: e.target.value})} className="w-full border border-gray-200 rounded p-2" />
              </div>

              {/* Image Uploader input (using Multer and local uploads folder fallback) */}
              <div className="space-y-1 col-span-2">
                <label className="text-[9px] font-bold text-gray-400 uppercase">Upload Image File</label>
                <div className="flex items-center space-x-4 border border-dashed border-gray-300 bg-neutral-50 rounded p-3 justify-center">
                  <FiUploadCloud className="w-6 h-6 text-gray-400" />
                  <div>
                    <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" id="admin_image_file" />
                    <label htmlFor="admin_image_file" className="bg-black text-white text-[9px] font-bold uppercase tracking-wide px-3 py-1.5 rounded hover:bg-neutral-800 cursor-pointer">
                      {imageUploading ? 'Uploading...' : 'Choose File'}
                    </label>
                  </div>
                </div>
              </div>

              {/* Image URL fallback (comma separated list) */}
              <div className="space-y-1 col-span-2">
                <label className="text-[9px] font-bold text-gray-400 uppercase">Image URLs (comma separated)</label>
                <textarea rows="2" placeholder="https://unsplash..." value={productForm.images} onChange={(e) => setProductForm({...productForm, images: e.target.value.split(',')})} className="w-full border border-gray-200 rounded p-2 focus:outline-none resize-none" />
              </div>
            </div>

            <button type="submit" className="w-full bg-black text-white text-xs font-bold py-3 uppercase tracking-widest hover:bg-neutral-800 transition-colors mt-6 rounded cursor-pointer">
              {editingProduct ? 'Save Product Changes' : 'Create Product'}
            </button>
          </form>
        </div>
      )}

      {/* Coupon Modal */}
      {showCouponModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
          <form onSubmit={handleCouponCreate} className="bg-white border border-gray-200 rounded-lg max-w-sm w-full p-6 space-y-4 relative">
            <button type="button" onClick={() => setShowCouponModal(false)} className="absolute top-4 right-4 text-gray-400 hover:text-black"><FiX className="w-5 h-5" /></button>
            <h2 className="font-display font-bold text-xs uppercase tracking-widest text-gray-800 border-b border-gray-100 pb-2 mb-4">Create Promo Code</h2>
            
            <div className="space-y-3 text-xs">
              <div className="space-y-1">
                <label className="text-[9px] font-bold text-gray-400 uppercase">Coupon Code</label>
                <input type="text" placeholder="WELCOME10" value={couponForm.code} onChange={(e) => setCouponForm({...couponForm, code: e.target.value})} required className="w-full border border-gray-200 rounded p-2 uppercase" />
              </div>
              <div className="space-y-1">
                <label className="text-[9px] font-bold text-gray-400 uppercase">Discount Percentage (%)</label>
                <input type="number" min="1" max="99" value={couponForm.discount} onChange={(e) => setCouponForm({...couponForm, discount: e.target.value})} required className="w-full border border-gray-200 rounded p-2" />
              </div>
              <div className="space-y-1">
                <label className="text-[9px] font-bold text-gray-400 uppercase">Expiry Date</label>
                <input type="date" value={couponForm.expiryDate} onChange={(e) => setCouponForm({...couponForm, expiryDate: e.target.value})} required className="w-full border border-gray-200 rounded p-2" />
              </div>
            </div>

            <button type="submit" className="w-full bg-black text-white text-xs font-bold py-2.5 uppercase tracking-widest hover:bg-neutral-800 transition-colors mt-6 rounded">
              Create Coupon
            </button>
          </form>
        </div>
      )}

      {/* Banner Modal */}
      {showBannerModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
          <form onSubmit={handleBannerCreate} className="bg-white border border-gray-200 rounded-lg max-w-sm w-full p-6 space-y-4 relative">
            <button type="button" onClick={() => setShowBannerModal(false)} className="absolute top-4 right-4 text-gray-400 hover:text-black"><FiX className="w-5 h-5" /></button>
            <h2 className="font-display font-bold text-xs uppercase tracking-widest text-gray-800 border-b border-gray-100 pb-2 mb-4">Add Home Banner</h2>
            
            <div className="space-y-3 text-xs">
              <div className="space-y-1">
                <label className="text-[9px] font-bold text-gray-400 uppercase">Banner Title</label>
                <input type="text" value={bannerForm.title} onChange={(e) => setBannerForm({...bannerForm, title: e.target.value})} required className="w-full border border-gray-200 rounded p-2" />
              </div>
              <div className="space-y-1">
                <label className="text-[9px] font-bold text-gray-400 uppercase">Subtitle</label>
                <input type="text" value={bannerForm.subtitle} onChange={(e) => setBannerForm({...bannerForm, subtitle: e.target.value})} className="w-full border border-gray-200 rounded p-2" />
              </div>
              <div className="space-y-1">
                <label className="text-[9px] font-bold text-gray-400 uppercase">Banner Image URL</label>
                <input type="text" value={bannerForm.image} onChange={(e) => setBannerForm({...bannerForm, image: e.target.value})} required className="w-full border border-gray-200 rounded p-2" />
              </div>
              <div className="space-y-1">
                <label className="text-[9px] font-bold text-gray-400 uppercase">Shop Redirect Link</label>
                <input type="text" value={bannerForm.link} onChange={(e) => setBannerForm({...bannerForm, link: e.target.value})} className="w-full border border-gray-200 rounded p-2" />
              </div>
            </div>

            <button type="submit" className="w-full bg-black text-white text-xs font-bold py-2.5 uppercase tracking-widest hover:bg-neutral-800 transition-colors mt-6 rounded">
              Add Banner
            </button>
          </form>
        </div>
      )}

    </div>
  );
};

export default AdminDashboard;
