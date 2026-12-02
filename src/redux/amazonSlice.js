import { createSlice } from "@reduxjs/toolkit";
const initialState = {
  products: [],
  favorites: [],
  userInfo: null,
  authReady: false,
};

export const amazonSlice = createSlice({
  name: "amazon",
  initialState,
  reducers: {
    // ============= Product Reducers Start here ===============
    // Add to cart
    addToCart: (state, action) => {
      const item = state.products.find((item) => item.id === action.payload.id);
      if (item) {
        item.quantity += action.payload.quantity;
      } else {
        state.products.push(action.payload);
      }
    },
    increaseQuantity: (state, action) => {
      const item = state.products.find((item) => item.id === action.payload);
      if (item) {
        item.quantity++;
      }
    },
    decreaseQuantity: (state, action) => {
      const item = state.products.find((item) => item.id === action.payload);
      if (!item) return;
      if (item.quantity === 1) {
        item.quantity = 1;
      } else {
        item.quantity--;
      }
    },
    // Delete item from cart
    deleteItem: (state, action) => {
      state.products = state.products.filter(
        (item) => item.id !== action.payload
      );
    },
    // Reset cart to initial state
    resetCart: (state) => {
      state.products = [];
    },
    setCart: (state, action) => {
      state.products = action.payload;
    },
    setFavorites: (state, action) => {
      state.favorites = action.payload;
    },
    toggleFavorite: (state, action) => {
      const exists = state.favorites.some((item) => item.id === action.payload.id);
      state.favorites = exists
        ? state.favorites.filter((item) => item.id !== action.payload.id)
        : [...state.favorites, action.payload];
    },
    // ============= Product Reducers End here =================
    // ============= UserInfo Reducers Start here ==============
    setUser: (state, action) => {
      state.userInfo = action.payload;
      state.authReady = true;
    },
    clearAccountData: (state) => {
      state.products = [];
      state.favorites = [];
      state.userInfo = null;
      state.authReady = true;
    },
 
    // ============= UserInfo Reducers End here ================
  },
});

export const {
  addToCart,
  deleteItem,
  resetCart,
  increaseQuantity,
  decreaseQuantity,
  setCart,
  setFavorites,
  toggleFavorite,
  setUser,
  clearAccountData,
} = amazonSlice.actions;
export default amazonSlice.reducer;
