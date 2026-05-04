import React from 'react';
import { useSelector } from 'react-redux';
import { selectFilteredProducts } from '../store/productsSlice';

function StarRating({ rating }) {
  return (
    <span className="stars">
      {'★'.repeat(Math.floor(rating))}{'☆'.repeat(5 - Math.floor(rating))}
      <span className="rating-num"> {rating}</span>
    </span>
  );
}

export default function ProductGrid() {
  const products = useSelector(selectFilteredProducts);

  if (products.length === 0) {
    return (
      <div className="empty-state">
        <p className="empty-icon">🔍</p>
        <p className="empty-text">No products match the selected filters.</p>
        <p className="empty-sub">Try adjusting your category or price range.</p>
      </div>
    );
  }

  return (
    <div className="product-grid">
      {products.map((product) => (
        <div key={product.id} className="product-card">
          <div className="product-emoji">{product.image}</div>
          <span className="product-category">{product.category}</span>
          <h3 className="product-name">{product.name}</h3>
          <StarRating rating={product.rating} />
          <p className="product-price">₹{product.price.toLocaleString('en-IN')}</p>
          <button className="add-btn">Add to Cart</button>
        </div>
      ))}
    </div>
  );
}
