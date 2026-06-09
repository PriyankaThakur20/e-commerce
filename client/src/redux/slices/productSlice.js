import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import API from '../../services/api.js';
import {
  MOCK_PRODUCTS,
  MOCK_BANNERS,
  MOCK_BRANDS,
  MOCK_COLORS,
} from '../../data/mockProducts.js';

// ─── Helper: client-side filtering on mock data ─────────────────────────────
const filterMockProducts = (params = {}) => {
  let list = [...MOCK_PRODUCTS];

  if (params.keyword) {
    const kw = params.keyword.toLowerCase();
    list = list.filter(
      (p) =>
        p.title.toLowerCase().includes(kw) ||
        p.brand.toLowerCase().includes(kw) ||
        p.category.toLowerCase().includes(kw)
    );
  }
  if (params.category) list = list.filter((p) => p.category === params.category);
  if (params.gender)   list = list.filter((p) => p.gender === params.gender);
  if (params.brand && params.brand !== 'All') list = list.filter((p) => p.brand === params.brand);
  if (params.maxPrice) list = list.filter((p) => (p.discountPrice || p.price) <= Number(params.maxPrice));
  if (params.rating)   list = list.filter((p) => p.ratings >= Number(params.rating));
  if (params.inStock === 'true')  list = list.filter((p) => p.stock > 0);
  if (params.inStock === 'false') list = list.filter((p) => p.stock === 0);
  if (params.size) {
    const sizes = Array.isArray(params.size) ? params.size : [params.size];
    list = list.filter((p) => sizes.some((s) => p.sizes.includes(s)));
  }
  if (params.color) {
    const colors = Array.isArray(params.color) ? params.color : [params.color];
    list = list.filter((p) => colors.some((c) => p.colors.includes(c)));
  }

  // Sorting
  switch (params.sort) {
    case 'priceAsc':   list.sort((a, b) => (a.discountPrice || a.price) - (b.discountPrice || b.price)); break;
    case 'priceDesc':  list.sort((a, b) => (b.discountPrice || b.price) - (a.discountPrice || a.price)); break;
    case 'rating':     list.sort((a, b) => b.ratings - a.ratings); break;
    case 'popularity': list.sort((a, b) => b.numOfReviews - a.numOfReviews); break;
    default: break; // newest — keep insertion order
  }

  // Pagination
  const limit = Number(params.limit) || 9;
  const page  = Number(params.page)  || 1;
  const total = list.length;
  const pages = Math.max(1, Math.ceil(total / limit));
  const paginated = list.slice((page - 1) * limit, page * limit);

  return { products: paginated, page, pages, total, brands: MOCK_BRANDS, colors: MOCK_COLORS };
};

// ─── Async Thunks ────────────────────────────────────────────────────────────

export const fetchProducts = createAsyncThunk(
  'products/fetchProducts',
  async (params = {}, { rejectWithValue }) => {
    try {
      const { data } = await API.get('/products', { params });
      return data;
    } catch {
      // Backend unavailable → use mock data
      return filterMockProducts(params);
    }
  }
);

export const fetchProductDetails = createAsyncThunk(
  'products/fetchProductDetails',
  async (id, { rejectWithValue }) => {
    try {
      const { data } = await API.get(`/products/${id}`);
      return data;
    } catch {
      const product = MOCK_PRODUCTS.find((p) => p._id === id);
      if (product) return { product, reviews: [] };
      return rejectWithValue('Product not found');
    }
  }
);

export const addReview = createAsyncThunk(
  'products/addReview',
  async ({ productId, reviewData }, { rejectWithValue }) => {
    try {
      const { data } = await API.post(`/products/${productId}/reviews`, reviewData);
      return data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || error.message);
    }
  }
);

export const fetchBanners = createAsyncThunk(
  'products/fetchBanners',
  async (_, { rejectWithValue }) => {
    try {
      const { data } = await API.get('/banners');
      return data;
    } catch {
      return MOCK_BANNERS;
    }
  }
);

// Admin Thunks
export const createProduct = createAsyncThunk(
  'products/createProduct',
  async (productData, { rejectWithValue }) => {
    try {
      const { data } = await API.post('/products', productData);
      return data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || error.message);
    }
  }
);

export const updateProduct = createAsyncThunk(
  'products/updateProduct',
  async ({ id, productData }, { rejectWithValue }) => {
    try {
      const { data } = await API.put(`/products/${id}`, productData);
      return data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || error.message);
    }
  }
);

export const deleteProduct = createAsyncThunk(
  'products/deleteProduct',
  async (id, { rejectWithValue }) => {
    try {
      await API.delete(`/products/${id}`);
      return id;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || error.message);
    }
  }
);

export const fetchAdminBanners = createAsyncThunk(
  'products/fetchAdminBanners',
  async (_, { rejectWithValue }) => {
    try {
      const { data } = await API.get('/banners/admin');
      return data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || error.message);
    }
  }
);

export const createBanner = createAsyncThunk(
  'products/createBanner',
  async (bannerData, { rejectWithValue }) => {
    try {
      const { data } = await API.post('/banners', bannerData);
      return data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || error.message);
    }
  }
);

export const deleteBanner = createAsyncThunk(
  'products/deleteBanner',
  async (id, { rejectWithValue }) => {
    try {
      await API.delete(`/banners/${id}`);
      return id;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || error.message);
    }
  }
);

export const fetchAdminCoupons = createAsyncThunk(
  'products/fetchAdminCoupons',
  async (_, { rejectWithValue }) => {
    try {
      const { data } = await API.get('/coupons');
      return data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || error.message);
    }
  }
);

export const createCoupon = createAsyncThunk(
  'products/createCoupon',
  async (couponData, { rejectWithValue }) => {
    try {
      const { data } = await API.post('/coupons', couponData);
      return data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || error.message);
    }
  }
);

export const deleteCoupon = createAsyncThunk(
  'products/deleteCoupon',
  async (id, { rejectWithValue }) => {
    try {
      await API.delete(`/coupons/${id}`);
      return id;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || error.message);
    }
  }
);

// ─── Slice ───────────────────────────────────────────────────────────────────

const productSlice = createSlice({
  name: 'products',
  initialState: {
    products: [],
    brands: MOCK_BRANDS,
    colors: MOCK_COLORS,
    page: 1,
    pages: 1,
    total: 0,
    product: null,
    reviews: [],
    banners: [],
    coupons: [],
    loading: false,
    detailsLoading: false,
    reviewLoading: false,
    error: null,
  },
  reducers: {
    clearProductDetails: (state) => {
      state.product = null;
      state.reviews = [];
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch Products
      .addCase(fetchProducts.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.loading = false;
        state.products = action.payload.products;
        state.page     = action.payload.page;
        state.pages    = action.payload.pages;
        state.total    = action.payload.total;
        state.brands   = action.payload.brands;
        state.colors   = action.payload.colors;
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // Fetch Product Details
      .addCase(fetchProductDetails.pending, (state) => {
        state.detailsLoading = true;
        state.error = null;
      })
      .addCase(fetchProductDetails.fulfilled, (state, action) => {
        state.detailsLoading = false;
        state.product = action.payload.product;
        state.reviews = action.payload.reviews;
      })
      .addCase(fetchProductDetails.rejected, (state, action) => {
        state.detailsLoading = false;
        state.error = action.payload;
      })
      // Add Review
      .addCase(addReview.pending,   (state) => { state.reviewLoading = true; })
      .addCase(addReview.fulfilled, (state) => { state.reviewLoading = false; })
      .addCase(addReview.rejected,  (state) => { state.reviewLoading = false; })
      // Banners
      .addCase(fetchBanners.fulfilled, (state, action) => {
        state.banners = action.payload;
      })
      .addCase(fetchAdminBanners.fulfilled, (state, action) => {
        state.banners = action.payload;
      })
      .addCase(createBanner.fulfilled, (state, action) => {
        state.banners.push(action.payload);
      })
      .addCase(deleteBanner.fulfilled, (state, action) => {
        state.banners = state.banners.filter((b) => b._id !== action.payload);
      })
      // Coupons
      .addCase(fetchAdminCoupons.fulfilled, (state, action) => {
        state.coupons = action.payload;
      })
      .addCase(createCoupon.fulfilled, (state, action) => {
        state.coupons.push(action.payload);
      })
      .addCase(deleteCoupon.fulfilled, (state, action) => {
        state.coupons = state.coupons.filter((c) => c._id !== action.payload);
      })
      // Admin Products
      .addCase(deleteProduct.fulfilled, (state, action) => {
        state.products = state.products.filter((p) => p._id !== action.payload);
      });
  },
});

export const { clearProductDetails } = productSlice.actions;
export default productSlice.reducer;
