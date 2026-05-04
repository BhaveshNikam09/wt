import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { setCategory, setPriceRange, resetFilters, selectFilters } from '../store/productsSlice';

const CATEGORIES = ['All', 'Electronics', 'Footwear', 'Clothing', 'Accessories'];

const PRICE_RANGES = [
  { label: 'All Prices',    min: 0,    max: 5000 },
  { label: 'Under ₹500',   min: 0,    max: 500  },
  { label: '₹500 – ₹1000', min: 500,  max: 1000 },
  { label: '₹1000 – ₹2500',min: 1000, max: 2500 },
  { label: '₹2500 – ₹5000',min: 2500, max: 5000 },
];

export default function FilterPanel() {
  const dispatch = useDispatch();
  const filters  = useSelector(selectFilters);

  const selectedPriceKey = PRICE_RANGES.findIndex(
    (r) => r.min === filters.minPrice && r.max === filters.maxPrice
  );

  return (
    <aside className="filter-panel">
      <div className="filter-header">
        <h2>Filters</h2>
        <button className="reset-btn" onClick={() => dispatch(resetFilters())}>
          Reset
        </button>
      </div>

      <div className="filter-section">
        <h3>Category</h3>
        <ul className="filter-list">
          {CATEGORIES.map((cat) => (
            <li key={cat}>
              <button
                className={`filter-chip ${filters.category === cat ? 'active' : ''}`}
                onClick={() => dispatch(setCategory(cat))}
              >
                {cat}
              </button>
            </li>
          ))}
        </ul>
      </div>

      <div className="filter-section">
        <h3>Price Range</h3>
        <ul className="filter-list">
          {PRICE_RANGES.map((range, idx) => (
            <li key={range.label}>
              <button
                className={`filter-chip ${selectedPriceKey === idx ? 'active' : ''}`}
                onClick={() =>
                  dispatch(setPriceRange({ min: range.min, max: range.max }))
                }
              >
                {range.label}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </aside>
  );
}
