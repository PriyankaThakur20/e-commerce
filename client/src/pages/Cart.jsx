import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { FiTrash2, FiShoppingBag, FiArrowRight, FiPercent, FiX } from 'react-icons/fi';
import { updateCartQuantity, removeFromCart, applyCouponCode, removeCoupon } from '../redux/slices/cartSlice.js';
import { toast } from 'react-toastify';

const Cart = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const {
    cartItems,
    coupon,
    couponError,
    couponLoading,
    itemsPrice,
    discountAmount,
    shippingAmount,
    taxAmount,
    totalAmount
  } = useSelector((state) => state.cart);
  const { userInfo } = useSelector((state) => state.auth);

  const [couponCode, setCouponCode] = useState('');

  const handleQtyChange = (item, qty) => {
    dispatch(updateCartQuantity({
      product: item.product,
      size: item.size,
      color: item.color,
      quantity: Number(qty)
    }));
  };

  const handleRemoveItem = (item) => {
    dispatch(removeFromCart({
      product: item.product,
      size: item.size,
      color: item.color
    }));
    toast.success('Item removed from cart');
  };

  const handleApplyCoupon = (e) => {
    e.preventDefault();
    if (!userInfo) {
      toast.warning('Please login to apply coupons');
      navigate('/auth');
      return;
    }
    if (couponCode.trim()) {
      dispatch(applyCouponCode(couponCode.trim())).then((result) => {
        if (!result.error) {
          toast.success(`Coupon ${result.payload.code} applied!`);
          setCouponCode('');
        } else {
          toast.error(result.payload || 'Failed to apply coupon');
        }
      });
    }
  };

  const handleRemoveCoupon = () => {
    dispatch(removeCoupon());
    toast.success('Coupon removed');
  };

  const handleCheckoutRedirect = () => {
    if (!userInfo) {
      toast.warning('Please log in to checkout');
      navigate('/auth?redirect=checkout');
    } else {
      navigate('/checkout');
    }
  };

  if (cartItems.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-24 text-center space-y-6">
        <div className="flex justify-center"><FiShoppingBag className="w-16 h-16 text-gray-300" /></div>
        <h1 className="font-display font-extrabold text-2xl uppercase tracking-wider">Your Cart is Empty</h1>
        <p className="text-xs text-gray-500 max-w-sm mx-auto leading-relaxed">
          Looks like you haven't added any premium styles to your cart yet. Visit our shop catalog to find classic essentials.
        </p>
        <div className="pt-2">
          <Link to="/shop" className="inline-block bg-black text-white text-xs font-bold uppercase tracking-widest px-8 py-3.5 hover:bg-neutral-800 transition-colors">
            Start Shopping
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16">
      <h1 className="font-display font-extrabold text-2xl uppercase tracking-wider mb-10">Shopping Cart</h1>

      {/* Main Grid split */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 sm:gap-16">
        
        {/* Left Side: Items List */}
        <div className="lg:col-span-2 space-y-6">
          <div className="border-b border-gray-100 pb-4 hidden sm:grid sm:grid-cols-12 text-[10px] font-bold text-gray-400 uppercase tracking-widest">
            <span className="col-span-6">Product details</span>
            <span className="col-span-2 text-center">Price</span>
            <span className="col-span-2 text-center">Quantity</span>
            <span className="col-span-2 text-right">Total</span>
          </div>

          <div className="divide-y divide-gray-100">
            {cartItems.map((item, index) => {
              const itemPrice = item.discountPrice > 0 ? item.discountPrice : item.price;
              return (
                <div key={`${item.product}-${item.size}-${item.color}-${index}`} className="py-6 grid grid-cols-1 sm:grid-cols-12 items-center gap-4 sm:gap-0">
                  
                  {/* Image & Description (col-span-6) */}
                  <div className="col-span-1 sm:col-span-6 flex space-x-4">
                    <div className="w-20 h-24 border border-gray-100 bg-neutral-50 overflow-hidden shrink-0">
                      <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
                    </div>
                    <div className="space-y-1.5">
                      <p className="text-[9px] text-gray-400 font-bold uppercase tracking-wider">{item.brand}</p>
                      <Link to={`/products/${item.product}`} className="font-display font-bold text-xs hover:text-accent line-clamp-1">
                        {item.title}
                      </Link>
                      <p className="text-[10px] text-gray-500">
                        Size: <span className="font-bold text-black mr-4">{item.size}</span>
                        Color: <span className="font-bold text-black">{item.color}</span>
                      </p>
                      <button
                        onClick={() => handleRemoveItem(item)}
                        className="text-red-500 hover:text-red-700 text-xs flex items-center space-x-1 pt-1.5"
                      >
                        <FiTrash2 className="w-3.5 h-3.5" />
                        <span className="text-[10px] font-bold uppercase tracking-wider">Remove</span>
                      </button>
                    </div>
                  </div>

                  {/* Single Item Price (col-span-2) */}
                  <div className="col-span-1 sm:col-span-2 text-left sm:text-center text-xs">
                    <span className="sm:hidden text-gray-400 font-bold mr-2">Price:</span>
                    <span className="font-extrabold">${itemPrice.toFixed(2)}</span>
                  </div>

                  {/* Quantity controls (col-span-2) */}
                  <div className="col-span-1 sm:col-span-2 flex justify-start sm:justify-center">
                    <div className="sm:hidden text-gray-400 font-bold text-xs mr-4 pt-1">Qty:</div>
                    <select
                      value={item.quantity}
                      onChange={(e) => handleQtyChange(item, e.target.value)}
                      className="text-xs font-semibold border border-gray-200 rounded px-2.5 py-1 focus:outline-none bg-white cursor-pointer"
                    >
                      {[...Array(item.stock)].map((_, idx) => (
                        <option key={idx + 1} value={idx + 1}>{idx + 1}</option>
                      ))}
                    </select>
                  </div>

                  {/* Total Line Price (col-span-2) */}
                  <div className="col-span-1 sm:col-span-2 text-left sm:text-right text-xs">
                    <span className="sm:hidden text-gray-400 font-bold mr-2">Total:</span>
                    <span className="font-extrabold">${(itemPrice * item.quantity).toFixed(2)}</span>
                  </div>

                </div>
              );
            })}
          </div>

          {/* Continue Shopping button */}
          <div className="pt-6 border-t border-gray-100">
            <Link to="/shop" className="inline-block border border-black px-6 py-2.5 text-[10px] font-bold uppercase tracking-widest hover:bg-black hover:text-white transition-all">
              Continue Shopping
            </Link>
          </div>
        </div>

        {/* Right Side: Order Summary Panel */}
        <div className="space-y-6">
          <div className="bg-neutral-50 border border-gray-100 p-6 rounded-lg space-y-6">
            <h2 className="font-display font-extrabold text-sm uppercase tracking-widest text-gray-800 border-b border-gray-200 pb-3">
              Order Summary
            </h2>
            
            {/* Price Calculations */}
            <div className="space-y-3 text-xs">
              <div className="flex justify-between text-gray-500">
                <span>Subtotal</span>
                <span className="font-semibold text-black">${itemsPrice.toFixed(2)}</span>
              </div>
              {coupon && (
                <div className="flex justify-between text-green-600">
                  <span className="flex items-center"><FiPercent className="mr-1" /> Coupon ({coupon.code})</span>
                  <span>-${discountAmount.toFixed(2)}</span>
                </div>
              )}
              <div className="flex justify-between text-gray-500">
                <span>Tax (8%)</span>
                <span className="font-semibold text-black">${taxAmount.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-gray-500">
                <span>Shipping</span>
                <span className="font-semibold text-black">
                  {shippingAmount === 0 ? 'FREE' : `$${shippingAmount.toFixed(2)}`}
                </span>
              </div>
              <hr className="border-gray-200" />
              <div className="flex justify-between text-sm font-extrabold text-black">
                <span>Total Amount</span>
                <span>${totalAmount.toFixed(2)}</span>
              </div>
            </div>

            {/* Coupon Code Form */}
            <div className="pt-4 border-t border-gray-200 space-y-2">
              <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-widest">Apply Promo Code</label>
              {coupon ? (
                <div className="flex items-center justify-between bg-green-50 text-green-700 px-3 py-2 rounded text-xs border border-green-100">
                  <span className="flex items-center font-bold"><FiPercent className="mr-1" /> {coupon.code} (-{coupon.discount}%)</span>
                  <button onClick={handleRemoveCoupon} className="text-green-700 hover:text-green-900">
                    <FiX className="w-4 h-4" />
                  </button>
                </div>
              ) : (
                <form onSubmit={handleApplyCoupon} className="flex">
                  <input
                    type="text"
                    placeholder="Enter code (e.g. WELCOME10)"
                    value={couponCode}
                    onChange={(e) => setCouponCode(e.target.value)}
                    className="w-full text-xs border border-gray-200 border-r-0 rounded-l px-3 py-2 focus:outline-none bg-white uppercase"
                  />
                  <button
                    type="submit"
                    className="bg-black text-white text-[10px] font-bold px-4 py-2 uppercase tracking-wider rounded-r hover:bg-neutral-800 transition-colors cursor-pointer"
                    disabled={couponLoading}
                  >
                    Apply
                  </button>
                </form>
              )}
              {couponError && <p className="text-[10px] text-red-500 font-semibold">{couponError}</p>}
            </div>

            {/* Checkout Button */}
            <button
              onClick={handleCheckoutRedirect}
              className="w-full bg-black text-white py-3.5 text-xs font-bold uppercase tracking-widest hover:bg-neutral-800 transition-colors flex items-center justify-center space-x-2 rounded cursor-pointer"
            >
              <span>Proceed to Checkout</span>
              <FiArrowRight />
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Cart;
