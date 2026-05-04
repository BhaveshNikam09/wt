import { createSlice } from '@reduxjs/toolkit';

const initialProducts = [
  { id: 1,  name: 'Wireless Headphones',  category: 'Electronics', price: 2499, rating: 4.5, image: '🎧' },
  { id: 2,  name: 'Running Sneakers',     category: 'Footwear',    price: 1899, rating: 4.2, image: '👟' },
  { id: 3,  name: 'Leather Wallet',       category: 'Accessories', price: 699,  rating: 4.0, image: '👛' },
  { id: 4,  name: 'Smart Watch',          category: 'Electronics', price: 4999, rating: 4.7, image: '⌚' },
  { id: 5,  name: 'Cotton T-Shirt',       category: 'Clothing',    price: 499,  rating: 3.9, image: '👕' },
  { id: 6,  name: 'Bluetooth Speaker',    category: 'Electronics', price: 1299, rating: 4.3, image: '🔊' },
  { id: 7,  name: 'Formal Shoes',         category: 'Footwear',    price: 2299, rating: 4.1, image: '👞' },
  { id: 8,  name: 'Denim Jeans',          category: 'Clothing',    price: 1199, rating: 4.0, image: '👖' },
  { id: 9,  name: 'Sunglasses',           category: 'Accessories', price: 999,  rating: 4.4, image: '🕶️' },
  { id: 10, name: 'Laptop Stand',         category: 'Electronics', price: 849,  rating: 4.2, image: '💻' },
  { id: 11, name: 'Casual Sandals',       category: 'Footwear',    price: 649,  rating: 3.8, image: '🩴' },
  { id: 12, name: 'Winter Jacket',        category: 'Clothing',    price: 3499, rating: 4.6, image: '🧥' },
];

const initialFilters = {
  category: 'All',
  minPrice: 0,
  maxPrice: 5000,
};

const productsSlice = createSlice({
  name: 'products',
  initialState: {
    items: initialProducts,
    filters: initialFilters,
  },
  reducers: {
    setCategory(state, action) {
      state.filters.category = action.payload;
    },
    setPriceRange(state, action) {
      state.filters.minPrice = action.payload.min;
      state.filters.maxPrice = action.payload.max;
    },
    resetFilters(state) {
      state.filters = initialFilters;
    },
  },
});

export const { setCategory, setPriceRange, resetFilters } = productsSlice.actions;

export const selectAllProducts = (state) => state.products.items;
export const selectFilters    = (state) => state.products.filters;
export const selectFilteredProducts = (state) => {
  const { items, filters } = state.products;
  return items.filter((p) => {
    const categoryMatch = filters.category === 'All' || p.category === filters.category;
    const priceMatch    = p.price >= filters.minPrice && p.price <= filters.maxPrice;
    return categoryMatch && priceMatch;
  });
};

export default productsSlice.reducer;
