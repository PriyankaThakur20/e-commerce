import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import API from '../../services/api.js';

export const applyCouponCode = createAsyncThunk('cart/applyCoupon', async (code, { rejectWithValue }) => {
  try {
    const { data } = await API.post('/coupons/apply', { code });
    return data;
  } catch (error) {
    return rejectWithValue(error.response?.data?.message || error.message);
  }
});

const calculateTotals = (items, coupon) => {
  const itemsPrice = items.reduce((sum, item) => {
    const price = item.discountPrice > 0 ? item.discountPrice : item.price;
    return sum + price * item.quantity;
  }, 0);
  
  const discountAmount = coupon ? (itemsPrice * coupon.discount) / 100 : 0;
  const shippingAmount = itemsPrice > 100 || itemsPrice === 0 ? 0 : 10;
  const taxAmount = (itemsPrice - discountAmount) * 0.08; // 8% sales tax
  const totalAmount = itemsPrice - discountAmount + shippingAmount + taxAmount;

  return {
    itemsPrice: Number(itemsPrice.toFixed(2)),
    discountAmount: Number(discountAmount.toFixed(2)),
    shippingAmount: Number(shippingAmount.toFixed(2)),
    taxAmount: Number(taxAmount.toFixed(2)),
    totalAmount: Number(totalAmount.toFixed(2))
  };
};

const initialState = {
  cartItems: localStorage.getItem('cartItems') ? JSON.parse(localStorage.getItem('cartItems')) : [],
  coupon: null,
  couponError: null,
  couponLoading: false,
  itemsPrice: 0,
  discountAmount: 0,
  shippingAmount: 0,
  taxAmount: 0,
  totalAmount: 0
};

// Calculate initial totals if items exist
const initialTotals = calculateTotals(initialState.cartItems, null);
Object.assign(initialState, initialTotals);

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addToCart: (state, action) => {
      const item = action.payload; // { product, title, price, discountPrice, image, quantity, size, color, stock }
      const existItem = state.cartItems.find(
        (x) => x.product === item.product && x.size === item.size && x.color === item.color
      );

      if (existItem) {
        existItem.quantity = Math.min(item.stock, existItem.quantity + item.quantity);
      } else {
        state.cartItems.push(item);
      }

      localStorage.setItem('cartItems', JSON.stringify(state.cartItems));
      const totals = calculateTotals(state.cartItems, state.coupon);
      Object.assign(state, totals);
    },
    removeFromCart: (state, action) => {
      const { product, size, color } = action.payload;
      state.cartItems = state.cartItems.filter(
        (x) => !(x.product === product && x.size === size && x.color === color)
      );

      localStorage.setItem('cartItems', JSON.stringify(state.cartItems));
      const totals = calculateTotals(state.cartItems, state.coupon);
      Object.assign(state, totals);
    },
    updateCartQuantity: (state, action) => {
      const { product, size, color, quantity } = action.payload;
      const item = state.cartItems.find(
        (x) => x.product === product && x.size === size && x.color === color
      );

      if (item) {
        item.quantity = quantity;
      }

      localStorage.setItem('cartItems', JSON.stringify(state.cartItems));
      const totals = calculateTotals(state.cartItems, state.coupon);
      Object.assign(state, totals);
    },
    removeCoupon: (state) => {
      state.coupon = null;
      state.couponError = null;
      const totals = calculateTotals(state.cartItems, null);
      Object.assign(state, totals);
    },
    clearCart: (state) => {
      state.cartItems = [];
      state.coupon = null;
      state.couponError = null;
      localStorage.removeItem('cartItems');
      const totals = calculateTotals([], null);
      Object.assign(state, totals);
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(applyCouponCode.pending, (state) => {
        state.couponLoading = true;
        state.couponError = null;
      })
      .addCase(applyCouponCode.fulfilled, (state, action) => {
        state.couponLoading = false;
        state.coupon = action.payload; // { code, discount }
        const totals = calculateTotals(state.cartItems, action.payload);
        Object.assign(state, totals);
      })
      .addCase(applyCouponCode.rejected, (state, action) => {
        state.couponLoading = false;
        state.couponError = action.payload;
      });
  }
});

export const { addToCart, removeFromCart, updateCartQuantity, removeCoupon, clearCart } = cartSlice.actions;
export default cartSlice.reducer;
