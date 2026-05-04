import React from 'react';
import { useSelector } from 'react-redux';
import { selectFilteredProducts, selectFilters } from '../store/productsSlice';

export default function StatusBar() {
  const filtered = useSelector(selectFilteredProducts);
  const filters  = useSelector(selectFilters);

  const catLabel   = filters.category;
  const priceLabel = `₹${filters.minPrice.toLocaleString('en-IN')} – ₹${filters.maxPrice.toLocaleString('en-IN')}`;

  return (
    <div className="status-bar">
      <span className="status-count">
        {filtered.length} product{filtered.length !== 1 ? 's' : ''} found
      </span>
      <div className="status-tags">
        <span className="tag">{catLabel}</span>
        <span className="tag">{priceLabel}</span>
      </div>
    </div>
  );
}
