import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import API from '../../services/api.js';

export const createOrder = createAsyncThunk('orders/createOrder', async (orderData, { rejectWithValue }) => {
  try {
    const { data } = await API.post('/orders', orderData);
    return data; // returns { order, clientSecret, isMock }
  } catch (error) {
    return rejectWithValue(error.response?.data?.message || error.message);
  }
});

export const fetchOrderDetails = createAsyncThunk('orders/fetchOrderDetails', async (id, { rejectWithValue }) => {
  try {
    const { data } = await API.get(`/orders/${id}`);
    return data;
  } catch (error) {
    return rejectWithValue(error.response?.data?.message || error.message);
  }
});

export const fetchMyOrders = createAsyncThunk('orders/fetchMyOrders', async (_, { rejectWithValue }) => {
  try {
    const { data } = await API.get('/orders/myorders');
    return data;
  } catch (error) {
    return rejectWithValue(error.response?.data?.message || error.message);
  }
});

export const payOrder = createAsyncThunk('orders/payOrder', async ({ id, paymentIntentId }, { rejectWithValue }) => {
  try {
    const { data } = await API.put(`/orders/${id}/pay`, { paymentIntentId });
    return data;
  } catch (error) {
    return rejectWithValue(error.response?.data?.message || error.message);
  }
});

// Admin Thunks

export const fetchAdminOrders = createAsyncThunk('orders/fetchAdminOrders', async (_, { rejectWithValue }) => {
  try {
    const { data } = await API.get('/orders');
    return data;
  } catch (error) {
    return rejectWithValue(error.response?.data?.message || error.message);
  }
});

export const updateOrderStatus = createAsyncThunk('orders/updateOrderStatus', async ({ id, status }, { rejectWithValue }) => {
  try {
    const { data } = await API.put(`/orders/${id}/status`, { status });
    return data;
  } catch (error) {
    return rejectWithValue(error.response?.data?.message || error.message);
  }
});

export const fetchAdminMetrics = createAsyncThunk('orders/fetchAdminMetrics', async (_, { rejectWithValue }) => {
  try {
    const { data } = await API.get('/orders/metrics');
    return data;
  } catch (error) {
    return rejectWithValue(error.response?.data?.message || error.message);
  }
});

const orderSlice = createSlice({
  name: 'orders',
  initialState: {
    orders: [],
    orderDetails: null,
    metrics: null,
    loading: false,
    detailsLoading: false,
    metricsLoading: false,
    error: null
  },
  reducers: {
    clearOrderDetails: (state) => {
      state.orderDetails = null;
    }
  },
  extraReducers: (builder) => {
    builder
      // Create Order
      .addCase(createOrder.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(createOrder.fulfilled, (state) => {
        state.loading = false;
      })
      .addCase(createOrder.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // Fetch Order Details
      .addCase(fetchOrderDetails.pending, (state) => {
        state.detailsLoading = true;
      })
      .addCase(fetchOrderDetails.fulfilled, (state, action) => {
        state.detailsLoading = false;
        state.orderDetails = action.payload;
      })
      .addCase(fetchOrderDetails.rejected, (state, action) => {
        state.detailsLoading = false;
        state.error = action.payload;
      })
      // Fetch My Orders
      .addCase(fetchMyOrders.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchMyOrders.fulfilled, (state, action) => {
        state.loading = false;
        state.orders = action.payload;
      })
      .addCase(fetchMyOrders.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // Pay Order
      .addCase(payOrder.fulfilled, (state, action) => {
        state.orderDetails = action.payload;
      })
      // Admin: Orders
      .addCase(fetchAdminOrders.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchAdminOrders.fulfilled, (state, action) => {
        state.loading = false;
        state.orders = action.payload;
      })
      .addCase(fetchAdminOrders.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // Admin: Metrics
      .addCase(fetchAdminMetrics.pending, (state) => {
        state.metricsLoading = true;
      })
      .addCase(fetchAdminMetrics.fulfilled, (state, action) => {
        state.metricsLoading = false;
        state.metrics = action.payload;
      })
      .addCase(fetchAdminMetrics.rejected, (state, action) => {
        state.metricsLoading = false;
      })
      // Admin: Status
      .addCase(updateOrderStatus.fulfilled, (state, action) => {
        if (state.orderDetails && state.orderDetails._id === action.payload._id) {
          state.orderDetails = action.payload;
        }
        state.orders = state.orders.map(o => o._id === action.payload._id ? action.payload : o);
      });
  }
});

export const { clearOrderDetails } = orderSlice.actions;
export default orderSlice.reducer;
