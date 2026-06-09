import React, { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { FiStar, FiShoppingBag, FiHeart, FiShare2, FiShield, FiTruck, FiRotateCcw, FiPlus, FiMinus } from 'react-icons/fi';
import { fetchProductDetails, fetchProducts, addReview, clearProductDetails } from '../redux/slices/productSlice.js';
import { toggleWishlist } from '../redux/slices/authSlice.js';
import { addToCart } from '../redux/slices/cartSlice.js';
import { toast } from 'react-toastify';

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  // Redux states
  const { product, reviews, detailsLoading, products } = useSelector((state) => state.products);
  const { userInfo, wishlist } = useSelector((state) => state.auth);

  // Local UI States
  const [selectedImage, setSelectedImage] = useState('');
  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColor, setSelectedColor] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');

  // Zoom Effect Position State
  const [zoomStyle, setZoomStyle] = useState({ display: 'none' });

  useEffect(() => {
    dispatch(fetchProductDetails(id));
    return () => {
      dispatch(clearProductDetails());
    };
  }, [dispatch, id]);

  useEffect(() => {
    if (product) {
      setSelectedImage(product.images[0]);
      setSelectedSize(product.sizes[0] || '');
      setSelectedColor(product.colors[0] || '');
      setQuantity(1);

      // Fetch related products (same category)
      dispatch(fetchProducts({ category: product.category, limit: 4 }));
    }
  }, [product, dispatch]);

  const handleZoom = (e) => {
    const { left, top, width, height } = e.target.getBoundingClientRect();
    const x = ((e.pageX - left - window.scrollX) / width) * 100;
    const y = ((e.pageY - top - window.scrollY) / height) * 100;
    setZoomStyle({
      display: 'block',
      backgroundImage: `url(${selectedImage})`,
      backgroundPosition: `${x}% ${y}%`,
      backgroundSize: '200%'
    });
  };

  const handleMouseLeave = () => {
    setZoomStyle({ display: 'none' });
  };

  const handleAddToCart = (redirect = false) => {
    if (!product) return;
    dispatch(addToCart({
      product: product._id,
      title: product.title,
      price: product.price,
      discountPrice: product.discountPrice,
      image: product.images[0],
      quantity,
      size: selectedSize,
      color: selectedColor,
      stock: product.stock
    }));

    toast.success(`${product.title} added to cart!`);
    if (redirect) {
      navigate('/cart');
    }
  };

  const handleWishlistToggle = () => {
    if (!userInfo) {
      toast.warning('Please login to add to wishlist');
      navigate('/auth');
      return;
    }
    dispatch(toggleWishlist(product._id));
    const isWishlisted = wishlist.some(item => item._id === product._id);
    if (isWishlisted) {
      toast.success('Removed from wishlist');
    } else {
      toast.success('Added to wishlist');
    }
  };

  const handleReviewSubmit = (e) => {
    e.preventDefault();
    if (!userInfo) {
      toast.warning('Please login to write a review');
      navigate('/auth');
      return;
    }
    if (!comment.trim()) {
      toast.warning('Please write a comment');
      return;
    }

    dispatch(addReview({
      productId: id,
      reviewData: { rating, comment }
    })).then((result) => {
      if (!result.error) {
        toast.success('Review submitted successfully!');
        setComment('');
        // Reload details to get new average and list
        dispatch(fetchProductDetails(id));
      } else {
        toast.error(result.payload || 'Failed to submit review');
      }
    });
  };

  if (detailsLoading || !product) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 flex justify-center items-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-black"></div>
      </div>
    );
  }

  // Filter out current product from related products
  const relatedProducts = products.filter(p => p._id !== product._id).slice(0, 4);
  const isWishlisted = wishlist.some(item => item._id === product._id);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16">
      
      {/* Product Top Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 sm:gap-16 mb-20">
        
        {/* Left Column: Image Galleries */}
        <div className="flex flex-col-reverse md:flex-row gap-4">
          {/* Thumbnails list */}
          <div className="flex flex-row md:flex-col gap-3 md:w-20 overflow-x-auto md:overflow-x-visible">
            {product.images.map((img, i) => (
              <button
                key={i}
                onClick={() => setSelectedImage(img)}
                className={`w-16 h-20 md:w-full border shrink-0 bg-neutral-50 overflow-hidden ${
                  selectedImage === img ? 'border-black' : 'border-gray-200'
                }`}
              >
                <img src={img} alt="" className="w-full h-full object-cover" />
              </button>
            ))}
          </div>

          {/* Main Display Image (with Magnifier Zoom) */}
          <div className="relative flex-1 bg-neutral-50 border border-gray-100 overflow-hidden cursor-crosshair">
            <img
              src={selectedImage}
              alt={product.title}
              onMouseMove={handleZoom}
              onMouseLeave={handleMouseLeave}
              className="w-full h-[450px] object-cover"
            />
            {/* Zoom window */}
            <div
              className="absolute inset-0 pointer-events-none bg-no-repeat bg-white hidden border shadow-inner"
              style={zoomStyle}
            ></div>
          </div>
        </div>

        {/* Right Column: Product Info & Selectors */}
        <div className="flex flex-col space-y-6">
          <div className="space-y-2">
            <p className="text-xs text-gray-400 font-bold uppercase tracking-widest">{product.brand}</p>
            <h1 className="font-display font-extrabold text-2xl sm:text-3xl text-gray-900 tracking-wide uppercase leading-tight">
              {product.title}
            </h1>
            
            {/* Ratings Summary */}
            <div className="flex items-center space-x-2 pt-1">
              <div className="flex text-accent">
                {[...Array(5)].map((_, i) => (
                  <FiStar
                    key={i}
                    className={`w-4 h-4 ${i < Math.round(product.ratings) ? 'fill-current' : ''}`}
                  />
                ))}
              </div>
              <span className="text-xs text-gray-500 font-semibold">({product.numOfReviews} user reviews)</span>
            </div>
          </div>

          {/* Price */}
          <div className="flex items-center space-x-3 text-lg sm:text-xl border-b border-gray-100 pb-4">
            {product.discountPrice > 0 ? (
              <>
                <span className="font-extrabold text-black">${product.discountPrice}</span>
                <span className="text-sm text-gray-400 line-through">${product.price}</span>
                <span className="bg-accent/25 text-accent text-[10px] font-bold px-2 py-0.5 rounded">
                  Save ${(product.price - product.discountPrice).toFixed(0)}
                </span>
              </>
            ) : (
              <span className="font-extrabold text-black">${product.price}</span>
            )}
          </div>

          {/* Description */}
          <p className="text-xs text-gray-500 leading-relaxed">
            {product.description}
          </p>

          {/* Color Selector */}
          {product.colors && product.colors.length > 0 && (
            <div className="space-y-2.5">
              <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">Color: <span className="text-black">{selectedColor}</span></span>
              <div className="flex space-x-2">
                {product.colors.map((c) => (
                  <button
                    key={c}
                    onClick={() => setSelectedColor(c)}
                    className={`text-xs px-4 py-2 border rounded transition-colors ${
                      selectedColor === c ? 'bg-black border-black text-white font-semibold' : 'border-gray-200 hover:bg-gray-50'
                    }`}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Size Selector */}
          {product.sizes && product.sizes.length > 0 && (
            <div className="space-y-2.5">
              <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">Size: <span className="text-black">{selectedSize}</span></span>
              <div className="flex space-x-2">
                {product.sizes.map((s) => (
                  <button
                    key={s}
                    onClick={() => setSelectedSize(s)}
                    className={`w-11 h-11 border text-xs font-bold transition-all rounded ${
                      selectedSize === s ? 'bg-black border-black text-white' : 'border-gray-200 hover:bg-gray-50'
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Quantity and Actions */}
          <div className="flex items-center space-x-4 pt-4 border-t border-gray-100">
            {/* Quantity Selector */}
            <div className="flex items-center border border-gray-200 rounded">
              <button
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                disabled={product.stock === 0}
                className="p-3 text-gray-600 hover:text-black disabled:opacity-40"
              >
                <FiMinus className="w-3.5 h-3.5" />
              </button>
              <span className="text-xs font-bold px-2">{quantity}</span>
              <button
                onClick={() => setQuantity((q) => Math.min(product.stock, q + 1))}
                disabled={product.stock === 0 || quantity >= product.stock}
                className="p-3 text-gray-600 hover:text-black disabled:opacity-40"
              >
                <FiPlus className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Availability Stock Display */}
            <div className="text-xs">
              {product.stock > 0 ? (
                <span className="text-green-600 font-semibold">{product.stock} items available in stock</span>
              ) : (
                <span className="text-red-500 font-semibold">Out of Stock</span>
              )}
            </div>
          </div>

          {/* Buttons */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
            <button
              onClick={() => handleAddToCart(false)}
              disabled={product.stock === 0}
              className="bg-black text-white py-3.5 text-xs font-bold uppercase tracking-widest hover:bg-neutral-800 disabled:bg-gray-200 disabled:text-gray-400 transition-colors flex items-center justify-center space-x-2 rounded cursor-pointer"
            >
              <FiShoppingBag />
              <span>Add to Cart</span>
            </button>
            <button
              onClick={() => handleAddToCart(true)}
              disabled={product.stock === 0}
              className="bg-accent text-white py-3.5 text-xs font-bold uppercase tracking-widest hover:bg-accent-hover disabled:bg-gray-200 disabled:text-gray-400 transition-colors rounded cursor-pointer"
            >
              Buy Now
            </button>
          </div>

          {/* Wishlist and Share */}
          <div className="flex items-center space-x-6 pt-4 text-xs font-semibold text-gray-600">
            <button onClick={handleWishlistToggle} className="flex items-center space-x-1.5 hover:text-black transition-colors">
              <FiHeart className={`${isWishlisted ? 'fill-accent text-accent' : ''}`} />
              <span>{isWishlisted ? 'Wishlisted' : 'Add to Wishlist'}</span>
            </button>
            <button className="flex items-center space-x-1.5 hover:text-black transition-colors">
              <FiShare2 />
              <span>Share Product</span>
            </button>
          </div>

          {/* Extra Info Icons */}
          <div className="grid grid-cols-3 gap-4 pt-6 border-t border-gray-100 text-[10px] sm:text-xs text-gray-500">
            <div className="flex items-center space-x-2">
              <FiTruck className="text-accent w-4 h-4" />
              <span>Fast Shipping</span>
            </div>
            <div className="flex items-center space-x-2">
              <FiRotateCcw className="text-accent w-4 h-4" />
              <span>30-Day Returns</span>
            </div>
            <div className="flex items-center space-x-2">
              <FiShield className="text-accent w-4 h-4" />
              <span>Genuine Brand</span>
            </div>
          </div>

        </div>
      </div>

      {/* Reviews Section */}
      <section className="border-t border-gray-100 pt-16 grid grid-cols-1 lg:grid-cols-3 gap-12 sm:gap-16">
        
        {/* Left Side: Summary & Form */}
        <div className="space-y-8">
          <div className="space-y-2">
            <h2 className="font-display font-extrabold text-lg uppercase tracking-wider">Ratings Summary</h2>
            <div className="flex items-baseline space-x-2">
              <span className="text-4xl font-extrabold">{product.ratings.toFixed(1)}</span>
              <span className="text-sm text-gray-400">/ 5.0</span>
            </div>
            <div className="flex text-accent">
              {[...Array(5)].map((_, i) => (
                <FiStar
                  key={i}
                  className={`w-4 h-4 ${i < Math.round(product.ratings) ? 'fill-current' : ''}`}
                />
              ))}
            </div>
            <p className="text-xs text-gray-400">Based on {reviews.length} customer reviews</p>
          </div>

          {/* Write Review Form */}
          <div className="bg-neutral-50 p-6 rounded-lg border border-gray-100 space-y-4">
            <h3 className="font-display font-bold text-sm text-gray-800">Write a Review</h3>
            {userInfo ? (
              <form onSubmit={handleReviewSubmit} className="space-y-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-gray-500 uppercase">Rating</label>
                  <select
                    value={rating}
                    onChange={(e) => setRating(Number(e.target.value))}
                    className="w-full text-xs border border-gray-200 bg-white rounded p-2 focus:outline-none"
                  >
                    <option value="5">5 Stars - Excellent</option>
                    <option value="4">4 Stars - Good</option>
                    <option value="3">3 Stars - Average</option>
                    <option value="2">2 Stars - Poor</option>
                    <option value="1">1 Star - Terrible</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-gray-500 uppercase">Comment</label>
                  <textarea
                    rows="4"
                    placeholder="Share your thoughts on the product fit, quality, or shipment..."
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    className="w-full text-xs border border-gray-200 bg-white rounded p-3 focus:outline-none resize-none"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full bg-black text-white text-xs font-bold py-2.5 uppercase tracking-wider hover:bg-neutral-800 transition-colors cursor-pointer"
                >
                  Submit Review
                </button>
              </form>
            ) : (
              <div className="text-center py-4 space-y-2">
                <p className="text-xs text-gray-500">You must be signed in to submit a review.</p>
                <Link to="/auth" className="inline-block border border-black px-5 py-2 text-[10px] font-bold uppercase tracking-wider hover:bg-black hover:text-white transition-all">
                  Sign In
                </Link>
              </div>
            )}
          </div>
        </div>

        {/* Right Side: Reviews List */}
        <div className="lg:col-span-2 space-y-6">
          <h2 className="font-display font-extrabold text-lg uppercase tracking-wider border-b border-gray-100 pb-3">
            Customer Reviews ({reviews.length})
          </h2>
          {reviews.length === 0 ? (
            <p className="text-xs text-gray-400 italic">No reviews yet. Be the first to review this product!</p>
          ) : (
            <div className="space-y-6 max-h-[500px] overflow-y-auto pr-2">
              {reviews.map((rev) => (
                <div key={rev._id} className="border-b border-gray-100 pb-6 space-y-2">
                  <div className="flex justify-between items-center">
                    <p className="font-display font-bold text-xs">{rev.userName}</p>
                    <span className="text-[10px] text-gray-400">
                      {new Date(rev.createdAt).toLocaleDateString(undefined, {
                        year: 'numeric',
                        month: 'short',
                        day: 'numeric'
                      })}
                    </span>
                  </div>

                  <div className="flex text-accent">
                    {[...Array(5)].map((_, i) => (
                      <FiStar
                        key={i}
                        className={`w-3 h-3 ${i < rev.rating ? 'fill-current' : ''}`}
                      />
                    ))}
                  </div>

                  <p className="text-xs text-gray-600 leading-relaxed">
                    {rev.comment}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Related Products Grid */}
      {relatedProducts.length > 0 && (
        <section className="border-t border-gray-100 pt-20">
          <h2 className="font-display font-extrabold text-lg sm:text-xl uppercase tracking-wider mb-10">Related Products</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
            {relatedProducts.map((prod) => (
              <div key={prod._id} className="group relative bg-white border border-gray-100 overflow-hidden flex flex-col h-full shadow-sm hover:shadow-md transition-shadow">
                <Link to={`/products/${prod._id}`} className="zoom-container block h-56 sm:h-64 bg-neutral-100">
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
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

    </div>
  );
};

export default ProductDetails;
