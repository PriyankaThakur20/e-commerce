import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { FiCreditCard, FiDollarSign, FiShoppingBag, FiCheckCircle } from 'react-icons/fi';
import { createOrder } from '../redux/slices/orderSlice.js';
import { clearCart } from '../redux/slices/cartSlice.js';
import { toast } from 'react-toastify';

const Checkout = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const { userInfo } = useSelector((state) => state.auth);
  const { cartItems, itemsPrice, discountAmount, shippingAmount, taxAmount, totalAmount, coupon } = useSelector((state) => state.cart);

  // Form States
  const [shippingDetails, setShippingDetails] = useState({
    name: userInfo?.name || '',
    street: '',
    city: '',
    state: '',
    zipCode: '',
    country: 'USA',
    phone: ''
  });

  const [paymentMethod, setPaymentMethod] = useState('COD'); // 'Stripe' or 'COD'

  // Card details states (for Stripe simulation/UI)
  const [cardDetails, setCardDetails] = useState({
    number: '',
    expiry: '',
    cvc: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (e) => {
    setShippingDetails({
      ...shippingDetails,
      [e.target.name]: e.target.value
    });
  };

  const handleCardChange = (e) => {
    setCardDetails({
      ...cardDetails,
      [e.target.name]: e.target.value
    });
  };

  const handlePlaceOrder = (e) => {
    e.preventDefault();
    if (cartItems.length === 0) {
      toast.error('Your cart is empty');
      return;
    }

    // Validation
    const { name, street, city, state, zipCode, country, phone } = shippingDetails;
    if (!name || !street || !city || !state || !zipCode || !country || !phone) {
      toast.warning('Please fill in all shipping details');
      return;
    }

    if (paymentMethod === 'Stripe') {
      if (!cardDetails.number || !cardDetails.expiry || !cardDetails.cvc) {
        toast.warning('Please enter credit card credentials');
        return;
      }
    }

    setIsSubmitting(true);

    const orderData = {
      orderItems: cartItems.map(item => ({
        product: item.product,
        quantity: item.quantity,
        size: item.size,
        color: item.color,
        price: item.discountPrice > 0 ? item.discountPrice : item.price
      })),
      shippingAddress: shippingDetails,
      paymentMethod,
      taxAmount,
      shippingAmount,
      discountAmount,
      couponApplied: coupon ? coupon.code : undefined,
      totalAmount
    };

    dispatch(createOrder(orderData)).then((result) => {
      setIsSubmitting(false);
      if (!result.error) {
        toast.success('Order placed successfully!');
        dispatch(clearCart());
        // Redirect to success screen or dashboard
        const orderId = result.payload.order?._id || '';
        navigate(`/dashboard?tab=orders&highlight=${orderId}`);
      } else {
        toast.error(result.payload || 'Failed to place order');
      }
    });
  };

  if (cartItems.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center space-y-4">
        <FiShoppingBag className="w-12 h-12 text-gray-300 mx-auto" />
        <h2 className="text-xl font-bold uppercase tracking-wider">No Items to Checkout</h2>
        <button onClick={() => navigate('/shop')} className="bg-black text-white text-xs font-bold uppercase tracking-widest px-6 py-3 hover:bg-neutral-800">
          Go to Shop
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16">
      <h1 className="font-display font-extrabold text-2xl uppercase tracking-wider mb-10">Checkout</h1>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 sm:gap-16">
        
        {/* Left Side: Shipping & Payments Form (col-span-7) */}
        <div className="lg:col-span-7 space-y-10">
          
          <form onSubmit={handlePlaceOrder} className="space-y-10">
            {/* Step 1: Shipping Address */}
            <div className="space-y-6">
              <h2 className="font-display font-bold text-sm uppercase tracking-widest text-gray-800 border-b border-gray-100 pb-3 flex items-center">
                <span className="bg-black text-white w-5 h-5 flex items-center justify-center rounded-full text-[10px] font-extrabold mr-2">1</span>
                Shipping Details
              </h2>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5 col-span-2">
                  <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Full Name</label>
                  <input
                    type="text"
                    name="name"
                    value={shippingDetails.name}
                    onChange={handleInputChange}
                    required
                    className="w-full text-xs border border-gray-200 rounded px-3 py-2 focus:outline-none bg-white"
                  />
                </div>
                
                <div className="space-y-1.5 col-span-2">
                  <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Street Address</label>
                  <input
                    type="text"
                    name="street"
                    placeholder="Apartment, suite, unit, building, floor, etc."
                    value={shippingDetails.street}
                    onChange={handleInputChange}
                    required
                    className="w-full text-xs border border-gray-200 rounded px-3 py-2 focus:outline-none bg-white"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">City</label>
                  <input
                    type="text"
                    name="city"
                    value={shippingDetails.city}
                    onChange={handleInputChange}
                    required
                    className="w-full text-xs border border-gray-200 rounded px-3 py-2 focus:outline-none bg-white"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">State / Province</label>
                  <input
                    type="text"
                    name="state"
                    value={shippingDetails.state}
                    onChange={handleInputChange}
                    required
                    className="w-full text-xs border border-gray-200 rounded px-3 py-2 focus:outline-none bg-white"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Zip / Postal Code</label>
                  <input
                    type="text"
                    name="zipCode"
                    value={shippingDetails.zipCode}
                    onChange={handleInputChange}
                    required
                    className="w-full text-xs border border-gray-200 rounded px-3 py-2 focus:outline-none bg-white"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Country</label>
                  <input
                    type="text"
                    name="country"
                    value={shippingDetails.country}
                    onChange={handleInputChange}
                    required
                    className="w-full text-xs border border-gray-200 rounded px-3 py-2 focus:outline-none bg-white"
                  />
                </div>

                <div className="space-y-1.5 col-span-2">
                  <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Phone Number</label>
                  <input
                    type="text"
                    name="phone"
                    value={shippingDetails.phone}
                    onChange={handleInputChange}
                    required
                    className="w-full text-xs border border-gray-200 rounded px-3 py-2 focus:outline-none bg-white"
                  />
                </div>
              </div>
            </div>

            {/* Step 2: Payment Method */}
            <div className="space-y-6">
              <h2 className="font-display font-bold text-sm uppercase tracking-widest text-gray-800 border-b border-gray-100 pb-3 flex items-center">
                <span className="bg-black text-white w-5 h-5 flex items-center justify-center rounded-full text-[10px] font-extrabold mr-2">2</span>
                Payment Options
              </h2>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                
                {/* COD Option */}
                <label className={`border rounded p-4 flex items-center justify-between cursor-pointer transition-colors ${
                  paymentMethod === 'COD' ? 'border-black bg-neutral-50' : 'border-gray-200'
                }`}>
                  <div className="flex items-center space-x-3">
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="COD"
                      checked={paymentMethod === 'COD'}
                      onChange={() => setPaymentMethod('COD')}
                      className="accent-black"
                    />
                    <div>
                      <p className="text-xs font-bold text-gray-800">Cash On Delivery (COD)</p>
                      <p className="text-[10px] text-gray-500">Pay cash on package delivery</p>
                    </div>
                  </div>
                  <FiDollarSign className="w-5 h-5 text-gray-400" />
                </label>

                {/* Stripe Option */}
                <label className={`border rounded p-4 flex items-center justify-between cursor-pointer transition-colors ${
                  paymentMethod === 'Stripe' ? 'border-black bg-neutral-50' : 'border-gray-200'
                }`}>
                  <div className="flex items-center space-x-3">
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="Stripe"
                      checked={paymentMethod === 'Stripe'}
                      onChange={() => setPaymentMethod('Stripe')}
                      className="accent-black"
                    />
                    <div>
                      <p className="text-xs font-bold text-gray-800">Credit Card (Stripe)</p>
                      <p className="text-[10px] text-gray-500">Secure encrypted instant checkout</p>
                    </div>
                  </div>
                  <FiCreditCard className="w-5 h-5 text-gray-400" />
                </label>

              </div>

              {/* Stripe Credit Card Form Drawer */}
              {paymentMethod === 'Stripe' && (
                <div className="bg-neutral-50 border border-gray-200 p-5 rounded space-y-4">
                  <h4 className="text-xs font-bold text-gray-700">Enter Credit Card</h4>
                  
                  <div className="space-y-3">
                    <div className="space-y-1">
                      <label className="text-[9px] font-bold text-gray-400 uppercase">Card Number</label>
                      <input
                        type="text"
                        name="number"
                        placeholder="4242 4242 4242 4242"
                        value={cardDetails.number}
                        onChange={handleCardChange}
                        className="w-full text-xs border border-gray-200 bg-white rounded px-3 py-2 focus:outline-none"
                      />
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <label className="text-[9px] font-bold text-gray-400 uppercase">Expiry Date</label>
                        <input
                          type="text"
                          name="expiry"
                          placeholder="MM/YY"
                          value={cardDetails.expiry}
                          onChange={handleCardChange}
                          className="w-full text-xs border border-gray-200 bg-white rounded px-3 py-2 focus:outline-none"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-[9px] font-bold text-gray-400 uppercase">CVC / CVV</label>
                        <input
                          type="text"
                          name="cvc"
                          placeholder="123"
                          value={cardDetails.cvc}
                          onChange={handleCardChange}
                          className="w-full text-xs border border-gray-200 bg-white rounded px-3 py-2 focus:outline-none"
                        />
                      </div>
                    </div>
                  </div>
                  <p className="text-[10px] text-gray-400 leading-snug">
                    * For sandbox/testing flows, you can use Stripe test cards (e.g. 4242 4242...).
                  </p>
                </div>
              )}

            </div>

            {/* Place Order Button */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-black text-white py-4 text-xs font-bold uppercase tracking-widest hover:bg-neutral-800 disabled:bg-gray-200 disabled:text-gray-400 transition-colors flex items-center justify-center space-x-2 rounded cursor-pointer"
            >
              <FiCheckCircle />
              <span>{isSubmitting ? 'Processing Order...' : 'Place Order Now'}</span>
            </button>
          </form>

        </div>

        {/* Right Side: Order Summary Card (col-span-5) */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-neutral-50 border border-gray-100 p-6 rounded-lg space-y-6">
            <h2 className="font-display font-extrabold text-sm uppercase tracking-widest text-gray-800 border-b border-gray-200 pb-3">
              Order Items
            </h2>

            {/* Items List */}
            <div className="divide-y divide-gray-100 max-h-60 overflow-y-auto pr-2">
              {cartItems.map((item, idx) => {
                const itemPrice = item.discountPrice > 0 ? item.discountPrice : item.price;
                return (
                  <div key={idx} className="py-3 flex items-center justify-between text-xs">
                    <div className="flex items-center space-x-3">
                      <div className="w-12 h-16 border border-gray-100 bg-white overflow-hidden shrink-0">
                        <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
                      </div>
                      <div className="space-y-0.5">
                        <p className="font-bold text-gray-800 line-clamp-1">{item.title}</p>
                        <p className="text-[10px] text-gray-500">Size: {item.size} | Color: {item.color} | Qty: {item.quantity}</p>
                      </div>
                    </div>
                    <span className="font-extrabold text-gray-800">${(itemPrice * item.quantity).toFixed(2)}</span>
                  </div>
                );
              })}
            </div>

            {/* Price Calculations */}
            <div className="space-y-3 pt-4 border-t border-gray-200 text-xs">
              <div className="flex justify-between text-gray-500">
                <span>Items Subtotal</span>
                <span className="font-semibold text-black">${itemsPrice.toFixed(2)}</span>
              </div>
              {coupon && (
                <div className="flex justify-between text-green-600 font-semibold">
                  <span>Discount ({coupon.code})</span>
                  <span>-${discountAmount.toFixed(2)}</span>
                </div>
              )}
              <div className="flex justify-between text-gray-500">
                <span>Sales Tax (8%)</span>
                <span className="font-semibold text-black">${taxAmount.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-gray-500">
                <span>Shipping Fee</span>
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

          </div>
        </div>

      </div>
    </div>
  );
};

export default Checkout;
