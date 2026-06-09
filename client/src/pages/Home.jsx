import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { motion, AnimatePresence } from 'framer-motion';
import { FiChevronLeft, FiChevronRight, FiStar, FiPercent, FiTrendingUp, FiShoppingBag, FiTruck, FiRotateCcw, FiShield } from 'react-icons/fi';
import { fetchProducts, fetchBanners } from '../redux/slices/productSlice.js';
import { addToCart } from '../redux/slices/cartSlice.js';
import { toast } from 'react-toastify';

const Home = () => {
  const dispatch = useDispatch();
  
  const { products, banners } = useSelector((state) => state.products);

  const [activeSlide, setActiveSlide] = useState(0);
  const [timeLeft, setTimeLeft] = useState({ hours: 12, minutes: 59, seconds: 59 });

  useEffect(() => {
    dispatch(fetchBanners());
    dispatch(fetchProducts({ limit: 8 }));
  }, [dispatch]);

  // Flash Sale Countdown Timer
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        } else if (prev.hours > 0) {
          return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        } else {
          clearInterval(timer);
          return prev;
        }
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Banner Slideshow Auto Play
  useEffect(() => {
    if (banners && banners.length > 1) {
      const bannerInterval = setInterval(() => {
        setActiveSlide((prev) => (prev + 1) % banners.length);
      }, 5000);
      return () => clearInterval(bannerInterval);
    }
  }, [banners]);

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

  const nextSlide = () => {
    setActiveSlide((prev) => (prev + 1) % banners.length);
  };

  const prevSlide = () => {
    setActiveSlide((prev) => (prev - 1 + banners.length) % banners.length);
  };

  const featuredItems = products.filter(p => p.featured).slice(0, 4);
  const bestSellers = products.filter(p => p.bestSeller).slice(0, 4);

  // Default banners if API returns empty
  const defaultBanners = [
    {
      title: 'SUMMER VIBES',
      subtitle: 'Get up to 50% off on all summer wear collections.',
      image: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=1600&auto=format&fit=crop',
      link: '/shop?category=Summer Wear'
    }
  ];
  const slides = banners && banners.length > 0 ? banners : defaultBanners;

  return (
    <div className="bg-white min-h-screen">
      
      {/* 1. Hero Banner Slider */}
      <section className="relative h-[60vh] sm:h-[80vh] overflow-hidden bg-neutral-900">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeSlide}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.7 }}
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${slides[activeSlide]?.image})` }}
          >
            {/* Dark Overlay */}
            <div className="absolute inset-0 bg-black/40"></div>
            
            {/* Text Overlay Content */}
            <div className="absolute inset-0 flex items-center px-4 sm:px-12 lg:px-24">
              <div className="max-w-xl text-white space-y-4">
                <motion.p
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.2 }}
                  className="text-xs sm:text-sm font-bold tracking-widest text-accent uppercase"
                >
                  New Collection
                </motion.p>
                <motion.h1
                  initial={{ y: 30, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.3 }}
                  className="text-4xl sm:text-6xl font-display font-extrabold leading-tight tracking-wide"
                >
                  {slides[activeSlide]?.title}
                </motion.h1>
                <motion.p
                  initial={{ y: 30, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.4 }}
                  className="text-xs sm:text-base text-neutral-200"
                >
                  {slides[activeSlide]?.subtitle}
                </motion.p>
                <motion.div
                  initial={{ y: 40, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.5 }}
                  className="pt-4"
                >
                  <Link
                    to={slides[activeSlide]?.link || '/shop'}
                    className="inline-block bg-white text-black text-xs font-bold uppercase tracking-widest px-8 py-3.5 hover:bg-black hover:text-white transition-all duration-300"
                  >
                    Explore Shop
                  </Link>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Slide Controls */}
        {slides.length > 1 && (
          <>
            <button onClick={prevSlide} className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 border border-white/20 rounded-full flex items-center justify-center text-white hover:bg-white hover:text-black transition-all">
              <FiChevronLeft className="h-5 w-5" />
            </button>
            <button onClick={nextSlide} className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 border border-white/20 rounded-full flex items-center justify-center text-white hover:bg-white hover:text-black transition-all">
              <FiChevronRight className="h-5 w-5" />
            </button>
          </>
        )}
      </section>

      {/* 2. Value Proposition Grid */}
      <section className="py-12 bg-neutral-50 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="flex items-center space-x-4">
            <div className="p-3 bg-white shadow-sm rounded-full text-accent"><FiTruck className="w-5 h-5" /></div>
            <div>
              <h4 className="font-display text-sm font-bold text-gray-800">Free Shipping</h4>
              <p className="text-[11px] text-gray-500">On all orders above $100</p>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <div className="p-3 bg-white shadow-sm rounded-full text-accent"><FiRotateCcw className="w-5 h-5" /></div>
            <div>
              <h4 className="font-display text-sm font-bold text-gray-800">30-Day Returns</h4>
              <p className="text-[11px] text-gray-500">Money back guarantee policy</p>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <div className="p-3 bg-white shadow-sm rounded-full text-accent"><FiShield className="w-5 h-5" /></div>
            <div>
              <h4 className="font-display text-sm font-bold text-gray-800">Secure Checkout</h4>
              <p className="text-[11px] text-gray-500">Stripe encrypted transaction</p>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <div className="p-3 bg-white shadow-sm rounded-full text-accent"><FiStar className="w-5 h-5" /></div>
            <div>
              <h4 className="font-display text-sm font-bold text-gray-800">Premium Quality</h4>
              <p className="text-[11px] text-gray-500">Zara, Nike, H&M select cuts</p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Curator/Collection Boxes */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-center font-display font-extrabold text-2xl sm:text-3xl tracking-wide uppercase mb-12">
            Curated Collections
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            {/* Men */}
            <div className="zoom-container group relative h-96 bg-gray-100">
              <img
                src="https://images.unsplash.com/photo-1490578474895-699cd4e2cf59?q=80&w=600&auto=format&fit=crop"
                alt="Men Collection"
                className="zoom-image w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-black/25 flex flex-col justify-end p-8 text-white">
                <h3 className="font-display text-2xl font-extrabold mb-1">MEN</h3>
                <p className="text-xs text-neutral-200 mb-4">Timeless fits and sharp jackets</p>
                <Link to="/shop?gender=Men" className="self-start text-[10px] font-bold tracking-widest uppercase bg-white text-black px-5 py-2.5 hover:bg-black hover:text-white transition-colors">
                  Shop Men
                </Link>
              </div>
            </div>

            {/* Women */}
            <div className="zoom-container group relative h-96 bg-gray-100">
              <img
                src="https://images.unsplash.com/photo-1496747611176-843222e1e57c?q=80&w=600&auto=format&fit=crop"
                alt="Women Collection"
                className="zoom-image w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-black/25 flex flex-col justify-end p-8 text-white">
                <h3 className="font-display text-2xl font-extrabold mb-1">WOMEN</h3>
                <p className="text-xs text-neutral-200 mb-4">Elegant dresses and cozy cardigans</p>
                <Link to="/shop?gender=Women" className="self-start text-[10px] font-bold tracking-widest uppercase bg-white text-black px-5 py-2.5 hover:bg-black hover:text-white transition-colors">
                  Shop Women
                </Link>
              </div>
            </div>

            {/* Kids */}
            <div className="zoom-container group relative h-96 bg-gray-100">
              <img
                src="https://images.unsplash.com/photo-1503919545889-aef636e10ad4?q=80&w=600&auto=format&fit=crop"
                alt="Kids Collection"
                className="zoom-image w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-black/25 flex flex-col justify-end p-8 text-white">
                <h3 className="font-display text-2xl font-extrabold mb-1">KIDS</h3>
                <p className="text-xs text-neutral-200 mb-4">Cozy knits and vibrant ethnics</p>
                <Link to="/shop?gender=Kids" className="self-start text-[10px] font-bold tracking-widest uppercase bg-white text-black px-5 py-2.5 hover:bg-black hover:text-white transition-colors">
                  Shop Kids
                </Link>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 4. Featured Products Grid */}
      {featuredItems.length > 0 && (
        <section className="py-16 bg-neutral-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center mb-10">
              <h2 className="font-display font-extrabold text-xl sm:text-2xl uppercase tracking-wider">Featured Products</h2>
              <Link to="/shop" className="text-xs font-bold uppercase tracking-widest hover:text-accent flex items-center transition-colors">
                View All <FiChevronRight className="ml-1" />
              </Link>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
              {featuredItems.map((prod) => (
                <div key={prod._id} className="group relative bg-white border border-gray-100 overflow-hidden flex flex-col h-full shadow-sm hover:shadow-md transition-shadow">
                  {/* Badges */}
                  <div className="absolute top-2 left-2 z-10 space-y-1">
                    <span className="bg-black text-white text-[8px] font-bold tracking-widest px-2 py-0.5 uppercase">Featured</span>
                    {prod.discountPrice > 0 && (
                      <span className="bg-accent text-white text-[8px] font-bold tracking-widest px-2 py-0.5 uppercase flex items-center">
                        <FiPercent className="mr-0.5" /> Save ${(prod.price - prod.discountPrice).toFixed(0)}
                      </span>
                    )}
                  </div>

                  <Link to={`/products/${prod._id}`} className="zoom-container block h-56 sm:h-72 bg-neutral-100">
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
                    
                    {/* Add to Cart button */}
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
          </div>
        </section>
      )}

      {/* 5. Flash Sale Section */}
      <section className="py-20 bg-neutral-900 text-white relative overflow-hidden">
        <div className="absolute right-0 top-0 h-full w-1/2 bg-[url('https://images.unsplash.com/photo-1483985988355-763728e1935b?w=800')] bg-cover bg-center opacity-30 md:opacity-100 hidden md:block"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-lg space-y-6">
            <div className="inline-flex items-center space-x-2 bg-accent/25 text-accent border border-accent/20 px-3 py-1 rounded-full text-xs font-bold">
              <FiPercent className="w-4 h-4" />
              <span>LIMITED PERIOD FLASH SALE</span>
            </div>
            
            <h2 className="font-display font-extrabold text-4xl sm:text-5xl leading-tight">
              Summer Mid-Season Sale is Live!
            </h2>
            
            <p className="text-sm text-neutral-400 leading-relaxed">
              Take an extra <strong>20% off</strong> on all summer tees, linen shirts, and floral dresses. Apply coupon code <span className="text-accent font-mono font-bold bg-neutral-800 px-2 py-0.5 rounded">SUMMER20</span> at the cart summary.
            </p>

            {/* Countdown timer */}
            <div className="flex space-x-4 pt-2">
              <div className="flex flex-col items-center">
                <div className="bg-neutral-800 border border-neutral-700 w-16 h-16 flex items-center justify-center text-2xl font-bold rounded-lg">{String(timeLeft.hours).padStart(2, '0')}</div>
                <span className="text-[10px] text-neutral-500 uppercase mt-1 tracking-widest">Hrs</span>
              </div>
              <div className="text-2xl font-bold pt-3">:</div>
              <div className="flex flex-col items-center">
                <div className="bg-neutral-800 border border-neutral-700 w-16 h-16 flex items-center justify-center text-2xl font-bold rounded-lg">{String(timeLeft.minutes).padStart(2, '0')}</div>
                <span className="text-[10px] text-neutral-500 uppercase mt-1 tracking-widest">Mins</span>
              </div>
              <div className="text-2xl font-bold pt-3">:</div>
              <div className="flex flex-col items-center">
                <div className="bg-neutral-800 border border-neutral-700 w-16 h-16 flex items-center justify-center text-2xl font-bold rounded-lg">{String(timeLeft.seconds).padStart(2, '0')}</div>
                <span className="text-[10px] text-neutral-500 uppercase mt-1 tracking-widest">Secs</span>
              </div>
            </div>

            <div className="pt-4">
              <Link to="/shop?category=Summer Wear" className="inline-flex items-center bg-accent text-white text-xs font-bold uppercase tracking-widest px-8 py-3.5 hover:bg-accent-hover transition-colors rounded">
                Shop Flash Sale <FiTrendingUp className="ml-2" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Best Sellers Section */}
      {bestSellers.length > 0 && (
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-center font-display font-extrabold text-2xl sm:text-3xl uppercase tracking-wider mb-12">Best Sellers</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
              {bestSellers.map((prod) => (
                <div key={prod._id} className="group relative bg-white border border-gray-100 overflow-hidden flex flex-col h-full shadow-sm hover:shadow-md transition-shadow">
                  {/* Discount Badge */}
                  {prod.discountPrice > 0 && (
                    <div className="absolute top-2 left-2 z-10">
                      <span className="bg-accent text-white text-[8px] font-bold tracking-widest px-2 py-0.5 uppercase">Sale</span>
                    </div>
                  )}
                  
                  <Link to={`/products/${prod._id}`} className="zoom-container block h-56 sm:h-72 bg-neutral-100">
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
          </div>
        </section>
      )}

      {/* 7. Brand Logos Carousel */}
      <section className="py-16 bg-neutral-50 border-t border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-8 items-center justify-items-center opacity-40">
            <span className="font-display font-bold text-lg tracking-widest uppercase">ZARA</span>
            <span className="font-display font-bold text-lg tracking-widest uppercase">H&M</span>
            <span className="font-display font-bold text-lg tracking-widest uppercase">NIKE</span>
            <span className="font-display font-bold text-lg tracking-widest uppercase">MYNTRA</span>
            <span className="font-display font-bold text-lg tracking-widest uppercase">AJIO</span>
          </div>
        </div>
      </section>

      {/* 8. Customer Testimonials */}
      <section className="py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8">
          <h2 className="font-display font-extrabold text-2xl uppercase tracking-wider">What Our Customers Say</h2>
          
          <div className="bg-neutral-50 border border-gray-100 p-8 sm:p-12 rounded-2xl relative shadow-sm">
            <div className="flex justify-center text-accent mb-4">
              <FiStar className="fill-current w-5 h-5" />
              <FiStar className="fill-current w-5 h-5" />
              <FiStar className="fill-current w-5 h-5" />
              <FiStar className="fill-current w-5 h-5" />
              <FiStar className="fill-current w-5 h-5" />
            </div>
            
            <blockquote className="text-sm sm:text-base text-gray-700 italic leading-relaxed">
              "Absolutely love the premium linen shirt I bought! The fit is perfect, it breathes beautifully in the summer heat, and it arrived in gorgeous cardboard packaging. Customer support helped me with my size questions immediately."
            </blockquote>
            
            <cite className="block font-display font-bold text-xs uppercase tracking-wider text-black mt-6 not-italic">
              Sarah K., New York
            </cite>
          </div>
        </div>
      </section>

      {/* 9. Instagram Gallery */}
      <section className="py-6 border-t border-gray-100">
        <div className="max-w-full px-4 grid grid-cols-2 md:grid-cols-6 gap-3">
          <div className="h-48 bg-gray-100 overflow-hidden relative group">
            <img src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=400" alt="Instagram 1" className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
          </div>
          <div className="h-48 bg-gray-100 overflow-hidden relative group">
            <img src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=400" alt="Instagram 2" className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
          </div>
          <div className="h-48 bg-gray-100 overflow-hidden relative group">
            <img src="https://images.unsplash.com/photo-1544022613-e87ca75a784a?w=400" alt="Instagram 3" className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
          </div>
          <div className="h-48 bg-gray-100 overflow-hidden relative group">
            <img src="https://images.unsplash.com/photo-1479064555552-3ef4979f8908?w=400" alt="Instagram 4" className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
          </div>
          <div className="h-48 bg-gray-100 overflow-hidden relative group">
            <img src="https://images.unsplash.com/photo-1576995853123-5a10305d93c0?w=400" alt="Instagram 5" className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
          </div>
          <div className="h-48 bg-gray-100 overflow-hidden relative group">
            <img src="https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=400" alt="Instagram 6" className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
          </div>
        </div>
      </section>

    </div>
  );
};

export default Home;
