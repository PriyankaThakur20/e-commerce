import React, { useEffect, useState } from 'react';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { FiSearch, FiSliders, FiX, FiCheck, FiShoppingBag, FiPercent } from 'react-icons/fi';
import { fetchProducts } from '../redux/slices/productSlice.js';
import { addToCart } from '../redux/slices/cartSlice.js';
import { toast } from 'react-toastify';

const Shop = () => {
  const dispatch = useDispatch();
  const location = useLocation();
  const navigate = useNavigate();

  // Redux States
  const { products, brands, colors, page, pages, total, loading } = useSelector((state) => state.products);

  // Filter States
  const [keyword, setKeyword] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [selectedGender, setSelectedGender] = useState('');
  const [selectedBrand, setSelectedBrand] = useState('All');
  const [maxPrice, setMaxPrice] = useState(250);
  const [selectedSizes, setSelectedSizes] = useState([]);
  const [selectedColors, setSelectedColors] = useState([]);
  const [selectedRating, setSelectedRating] = useState('');
  const [inStock, setInStock] = useState('');
  const [sort, setSort] = useState('newest');
  const [currentPage, setCurrentPage] = useState(1);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const categoriesList = [
    'Men Clothing', 'Women Clothing', 'Boys Clothing', 'Girls Clothing',
    'Kids Clothing', 'Winter Wear', 'Summer Wear', 'Casual Wear',
    'Formal Wear', 'Sports Wear', 'Ethnic Wear'
  ];

  const sizesList = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];

  // Parse Query Parameters on Mount
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const cat = params.get('category');
    const gend = params.get('gender');
    const key = params.get('keyword');

    if (cat) setSelectedCategory(cat);
    if (gend) setSelectedGender(gend);
    if (key) setKeyword(key);
  }, [location.search]);

  // Fetch Products whenever filters change
  useEffect(() => {
    const queryParams = {
      page: currentPage,
      limit: 9,
      sort
    };

    if (keyword) queryParams.keyword = keyword;
    if (selectedCategory) queryParams.category = selectedCategory;
    if (selectedGender) queryParams.gender = selectedGender;
    if (selectedBrand && selectedBrand !== 'All') queryParams.brand = selectedBrand;
    if (maxPrice) queryParams.maxPrice = maxPrice;
    if (selectedRating) queryParams.rating = selectedRating;
    if (inStock) queryParams.inStock = inStock;

    if (selectedSizes.length > 0) {
      queryParams.size = selectedSizes;
    }
    if (selectedColors.length > 0) {
      queryParams.color = selectedColors;
    }

    dispatch(fetchProducts(queryParams));
  }, [
    dispatch,
    currentPage,
    keyword,
    selectedCategory,
    selectedGender,
    selectedBrand,
    maxPrice,
    selectedSizes,
    selectedColors,
    selectedRating,
    inStock,
    sort
  ]);

  const handleSizeToggle = (size) => {
    setSelectedSizes((prev) =>
      prev.includes(size) ? prev.filter((s) => s !== size) : [...prev, size]
    );
    setCurrentPage(1);
  };

  const handleColorToggle = (colorName) => {
    setSelectedColors((prev) =>
      prev.includes(colorName) ? prev.filter((c) => c !== colorName) : [...prev, colorName]
    );
    setCurrentPage(1);
  };

  const handleClearFilters = () => {
    setKeyword('');
    setSelectedCategory('');
    setSelectedGender('');
    setSelectedBrand('All');
    setMaxPrice(250);
    setSelectedSizes([]);
    setSelectedColors([]);
    setSelectedRating('');
    setInStock('');
    setSort('newest');
    setCurrentPage(1);
    navigate('/shop');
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
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      
      {/* Page Title & Search */}
      <div className="flex flex-col md:flex-row md:items-center justify-between pb-8 border-b border-gray-100 mb-8 space-y-4 md:space-y-0">
        <div>
          <h1 className="font-display font-extrabold text-2xl uppercase tracking-wider">Store Catalog</h1>
          <p className="text-xs text-gray-500 mt-1">{total} high-quality items found</p>
        </div>
        
        {/* Search Bar */}
        <div className="flex items-center bg-gray-50 border border-gray-200 rounded-full px-4 py-2 w-full md:w-80 shadow-sm">
          <FiSearch className="text-gray-400 mr-2" />
          <input
            type="text"
            placeholder="Search catalog..."
            value={keyword}
            onChange={(e) => { setKeyword(e.target.value); setCurrentPage(1); }}
            className="w-full bg-transparent text-xs focus:outline-none placeholder-gray-400"
          />
          {keyword && (
            <button onClick={() => setKeyword('')} className="text-gray-400 hover:text-black">
              <FiX className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>

      <div className="flex gap-8">
        
        {/* Desktop Sidebar Filters */}
        <aside className="w-64 shrink-0 hidden lg:block space-y-8 pr-4 border-r border-gray-100">
          
          <div className="flex items-center justify-between">
            <h3 className="font-display font-bold text-sm uppercase tracking-wider">Filters</h3>
            <button onClick={handleClearFilters} className="text-[10px] text-gray-400 hover:text-black uppercase tracking-wider font-bold underline">
              Clear All
            </button>
          </div>

          {/* Gender */}
          <div className="space-y-3">
            <h4 className="font-display font-bold text-xs uppercase tracking-widest text-gray-400">Gender</h4>
            <div className="flex flex-wrap gap-2">
              {['Men', 'Women', 'Kids'].map((g) => (
                <button
                  key={g}
                  onClick={() => { setSelectedGender(selectedGender === g ? '' : g); setCurrentPage(1); }}
                  className={`text-xs px-3.5 py-1.5 rounded border transition-colors ${
                    selectedGender === g
                      ? 'bg-black border-black text-white font-semibold'
                      : 'border-gray-200 text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  {g}
                </button>
              ))}
            </div>
          </div>

          {/* Category */}
          <div className="space-y-3">
            <h4 className="font-display font-bold text-xs uppercase tracking-widest text-gray-400">Category</h4>
            <select
              value={selectedCategory}
              onChange={(e) => { setSelectedCategory(e.target.value); setCurrentPage(1); }}
              className="w-full text-xs border border-gray-200 rounded px-3 py-2 bg-white focus:outline-none"
            >
              <option value="">All Categories</option>
              {categoriesList.map((cat) => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>

          {/* Brand */}
          <div className="space-y-3">
            <h4 className="font-display font-bold text-xs uppercase tracking-widest text-gray-400">Brand</h4>
            <select
              value={selectedBrand}
              onChange={(e) => { setSelectedBrand(e.target.value); setCurrentPage(1); }}
              className="w-full text-xs border border-gray-200 rounded px-3 py-2 bg-white focus:outline-none"
            >
              <option value="All">All Brands</option>
              {brands.map((b) => (
                <option key={b} value={b}>{b}</option>
              ))}
            </select>
          </div>

          {/* Price Range Slider */}
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <h4 className="font-display font-bold text-xs uppercase tracking-widest text-gray-400">Max Price</h4>
              <span className="text-xs font-bold text-black">${maxPrice}</span>
            </div>
            <input
              type="range"
              min="10"
              max="300"
              step="10"
              value={maxPrice}
              onChange={(e) => { setMaxPrice(Number(e.target.value)); setCurrentPage(1); }}
              className="w-full accent-black cursor-pointer"
            />
          </div>

          {/* Sizes */}
          <div className="space-y-3">
            <h4 className="font-display font-bold text-xs uppercase tracking-widest text-gray-400">Sizes</h4>
            <div className="grid grid-cols-3 gap-2">
              {sizesList.map((sz) => {
                const isSelected = selectedSizes.includes(sz);
                return (
                  <button
                    key={sz}
                    onClick={() => handleSizeToggle(sz)}
                    className={`border text-[10px] font-bold py-2 rounded transition-colors ${
                      isSelected ? 'bg-black border-black text-white' : 'border-gray-200 hover:bg-gray-50'
                    }`}
                  >
                    {sz}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Colors */}
          <div className="space-y-3">
            <h4 className="font-display font-bold text-xs uppercase tracking-widest text-gray-400">Colors</h4>
            <div className="flex flex-wrap gap-2">
              {colors.map((c) => {
                const isSelected = selectedColors.includes(c);
                return (
                  <button
                    key={c}
                    onClick={() => handleColorToggle(c)}
                    className={`text-[10px] px-3 py-1.5 rounded border transition-colors flex items-center space-x-1 ${
                      isSelected ? 'bg-black border-black text-white font-semibold' : 'border-gray-200 text-gray-700 hover:bg-gray-50'
                    }`}
                  >
                    {isSelected && <FiCheck className="w-3 h-3" />}
                    <span>{c}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Availability */}
          <div className="space-y-3">
            <h4 className="font-display font-bold text-xs uppercase tracking-widest text-gray-400">Availability</h4>
            <div className="flex flex-col space-y-2 text-xs">
              <label className="flex items-center space-x-2 cursor-pointer">
                <input
                  type="radio"
                  name="availability"
                  checked={inStock === ''}
                  onChange={() => setInStock('')}
                  className="accent-black"
                />
                <span>All Items</span>
              </label>
              <label className="flex items-center space-x-2 cursor-pointer">
                <input
                  type="radio"
                  name="availability"
                  checked={inStock === 'true'}
                  onChange={() => setInStock('true')}
                  className="accent-black"
                />
                <span>In Stock Only</span>
              </label>
              <label className="flex items-center space-x-2 cursor-pointer">
                <input
                  type="radio"
                  name="availability"
                  checked={inStock === 'false'}
                  onChange={() => setInStock('false')}
                  className="accent-black"
                />
                <span>Out of Stock Only</span>
              </label>
            </div>
          </div>

        </aside>

        {/* Catalog Section */}
        <main className="flex-1">
          
          {/* Sorting & Filter Toggle */}
          <div className="flex items-center justify-between pb-6 mb-6 border-b border-gray-100 text-xs">
            {/* Mobile filter toggle */}
            <button
              onClick={() => setMobileFiltersOpen(true)}
              className="lg:hidden flex items-center border border-gray-200 px-4 py-2 hover:bg-gray-50 font-semibold"
            >
              <FiSliders className="mr-2" /> Filters
            </button>
            <div className="hidden lg:block"></div>

            {/* Sort Dropdown */}
            <div className="flex items-center space-x-2">
              <span className="text-gray-400">Sort By:</span>
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value)}
                className="font-semibold text-black focus:outline-none border-none py-1 bg-white cursor-pointer"
              >
                <option value="newest">Newest</option>
                <option value="priceAsc">Price: Low to High</option>
                <option value="priceDesc">Price: High to Low</option>
                <option value="popularity">Popularity</option>
                <option value="rating">Highest Rated</option>
              </select>
            </div>
          </div>

          {/* Grid Layout / Loader / Empty */}
          {loading ? (
            // Skeleton Loader Grid
            <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="animate-pulse space-y-4 border border-gray-100 p-4">
                  <div className="bg-gray-100 h-64 w-full"></div>
                  <div className="h-4 bg-gray-100 w-1/3"></div>
                  <div className="h-4 bg-gray-100 w-3/4"></div>
                  <div className="h-4 bg-gray-100 w-1/4"></div>
                </div>
              ))}
            </div>
          ) : products.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-gray-500 font-semibold text-sm">No products found matching these filters.</p>
              <button onClick={handleClearFilters} className="mt-4 bg-black text-white text-xs font-bold uppercase tracking-wider px-6 py-2.5 hover:bg-neutral-800 transition-colors">
                Reset All Filters
              </button>
            </div>
          ) : (
            // Actual Product Grid
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">
              {products.map((prod) => (
                <div key={prod._id} className="group relative bg-white border border-gray-100 overflow-hidden flex flex-col h-full shadow-sm hover:shadow-md transition-shadow">
                  {/* Badges */}
                  <div className="absolute top-2 left-2 z-10 space-y-1">
                    {prod.featured && <span className="bg-black text-white text-[8px] font-bold tracking-widest px-2 py-0.5 uppercase">Featured</span>}
                    {prod.discountPrice > 0 && (
                      <span className="bg-accent text-white text-[8px] font-bold tracking-widest px-2 py-0.5 uppercase flex items-center">
                        <FiPercent className="mr-0.5" /> Save ${(prod.price - prod.discountPrice).toFixed(0)}
                      </span>
                    )}
                  </div>

                  <Link to={`/products/${prod._id}`} className="zoom-container block h-52 sm:h-64 bg-neutral-100">
                    <img
                      src={prod.images[0]}
                      alt={prod.title}
                      className="zoom-image w-full h-full object-cover"
                    />
                  </Link>

                  <div className="p-4 flex flex-col flex-1 space-y-1">
                    <p className="text-[10px] text-gray-400 uppercase tracking-widest font-semibold">{prod.brand}</p>
                    <Link to={`/products/${prod._id}`} className="font-display font-bold text-xs text-gray-800 hover:text-black line-clamp-1">
                      {prod.title}
                    </Link>
                    <div className="flex items-center space-x-2 pt-1">
                      {prod.discountPrice > 0 ? (
                        <>
                          <span className="text-xs font-extrabold text-black">${prod.discountPrice}</span>
                          <span className="text-[10px] text-gray-400 line-through">${prod.price}</span>
                        </>
                      ) : (
                        <span className="text-xs font-extrabold text-black">${prod.price}</span>
                      )}
                    </div>
                    
                    <button
                      onClick={() => handleAddToCart(prod)}
                      disabled={prod.stock === 0}
                      className="mt-3 w-full border border-black py-2 text-[10px] font-bold uppercase tracking-wider flex items-center justify-center space-x-1.5 hover:bg-black hover:text-white disabled:bg-gray-200 disabled:border-gray-200 disabled:text-gray-400 transition-colors cursor-pointer"
                    >
                      <FiShoppingBag />
                      <span>{prod.stock > 0 ? 'Add to Cart' : 'Out of Stock'}</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Pagination Controls */}
          {pages > 1 && (
            <div className="flex justify-center items-center space-x-2 pt-12">
              <button
                onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                disabled={currentPage === 1}
                className="border border-gray-200 text-xs px-4 py-2 hover:bg-gray-50 disabled:opacity-40 font-bold uppercase tracking-wider"
              >
                Prev
              </button>
              {[...Array(pages)].map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentPage(i + 1)}
                  className={`text-xs w-9 h-9 rounded font-bold transition-colors ${
                    currentPage === i + 1
                      ? 'bg-black text-white'
                      : 'border border-gray-100 hover:bg-gray-50'
                  }`}
                >
                  {i + 1}
                </button>
              ))}
              <button
                onClick={() => setCurrentPage((p) => Math.min(pages, p + 1))}
                disabled={currentPage === pages}
                className="border border-gray-200 text-xs px-4 py-2 hover:bg-gray-50 disabled:opacity-40 font-bold uppercase tracking-wider"
              >
                Next
              </button>
            </div>
          )}

        </main>
      </div>

      {/* Mobile Drawer Filter Slide-out */}
      {mobileFiltersOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div className="fixed inset-0 bg-black/50" onClick={() => setMobileFiltersOpen(false)}></div>
          <div className="relative flex flex-col w-full max-w-xs bg-white h-full shadow-2xl py-6 px-6 z-10 overflow-y-auto">
            <div className="flex items-center justify-between border-b border-gray-100 pb-4 mb-4">
              <span className="font-display font-extrabold text-lg uppercase tracking-wide">Filters</span>
              <button onClick={() => setMobileFiltersOpen(false)} className="text-gray-500 hover:text-black">
                <FiX className="h-6 w-6" />
              </button>
            </div>

            {/* Filter Content */}
            <div className="space-y-6 flex-1 pr-1">
              
              {/* Gender */}
              <div className="space-y-3">
                <h4 className="font-display font-bold text-xs uppercase tracking-widest text-gray-400">Gender</h4>
                <div className="flex flex-wrap gap-2">
                  {['Men', 'Women', 'Kids'].map((g) => (
                    <button
                      key={g}
                      onClick={() => { setSelectedGender(selectedGender === g ? '' : g); setCurrentPage(1); }}
                      className={`text-xs px-3.5 py-1.5 rounded border transition-colors ${
                        selectedGender === g ? 'bg-black border-black text-white font-semibold' : 'border-gray-200 text-gray-700'
                      }`}
                    >
                      {g}
                    </button>
                  ))}
                </div>
              </div>

              {/* Category */}
              <div className="space-y-3">
                <h4 className="font-display font-bold text-xs uppercase tracking-widest text-gray-400">Category</h4>
                <select
                  value={selectedCategory}
                  onChange={(e) => { setSelectedCategory(e.target.value); setCurrentPage(1); }}
                  className="w-full text-xs border border-gray-200 rounded px-3 py-2 bg-white focus:outline-none"
                >
                  <option value="">All Categories</option>
                  {categoriesList.map((cat) => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>

              {/* Brand */}
              <div className="space-y-3">
                <h4 className="font-display font-bold text-xs uppercase tracking-widest text-gray-400">Brand</h4>
                <select
                  value={selectedBrand}
                  onChange={(e) => { setSelectedBrand(e.target.value); setCurrentPage(1); }}
                  className="w-full text-xs border border-gray-200 rounded px-3 py-2 bg-white focus:outline-none"
                >
                  <option value="All">All Brands</option>
                  {brands.map((b) => (
                    <option key={b} value={b}>{b}</option>
                  ))}
                </select>
              </div>

              {/* Price Range Slider */}
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <h4 className="font-display font-bold text-xs uppercase tracking-widest text-gray-400">Max Price</h4>
                  <span className="text-xs font-bold text-black">${maxPrice}</span>
                </div>
                <input
                  type="range"
                  min="10"
                  max="300"
                  step="10"
                  value={maxPrice}
                  onChange={(e) => { setMaxPrice(Number(e.target.value)); setCurrentPage(1); }}
                  className="w-full accent-black cursor-pointer"
                />
              </div>

              {/* Sizes */}
              <div className="space-y-3">
                <h4 className="font-display font-bold text-xs uppercase tracking-widest text-gray-400">Sizes</h4>
                <div className="grid grid-cols-3 gap-2">
                  {sizesList.map((sz) => {
                    const isSelected = selectedSizes.includes(sz);
                    return (
                      <button
                        key={sz}
                        onClick={() => handleSizeToggle(sz)}
                        className={`border text-[10px] font-bold py-2 rounded transition-colors ${
                          isSelected ? 'bg-black border-black text-white' : 'border-gray-200'
                        }`}
                      >
                        {sz}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Availability */}
              <div className="space-y-3">
                <h4 className="font-display font-bold text-xs uppercase tracking-widest text-gray-400">Availability</h4>
                <div className="flex flex-col space-y-2 text-xs">
                  <label className="flex items-center space-x-2">
                    <input type="radio" checked={inStock === ''} onChange={() => setInStock('')} className="accent-black" />
                    <span>All Items</span>
                  </label>
                  <label className="flex items-center space-x-2">
                    <input type="radio" checked={inStock === 'true'} onChange={() => setInStock('true')} className="accent-black" />
                    <span>In Stock Only</span>
                  </label>
                  <label className="flex items-center space-x-2">
                    <input type="radio" checked={inStock === 'false'} onChange={() => setInStock('false')} className="accent-black" />
                    <span>Out of Stock Only</span>
                  </label>
                </div>
              </div>

              <button
                onClick={() => { handleClearFilters(); setMobileFiltersOpen(false); }}
                className="w-full border border-black text-black py-2.5 text-xs font-bold uppercase tracking-wider mt-4"
              >
                Clear All
              </button>

            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default Shop;
