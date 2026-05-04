import React from 'react';
import { Provider } from 'react-redux';
import { store } from './store/store';
import FilterPanel from './components/FilterPanel';
import ProductGrid from './components/ProductGrid';
import StatusBar from './components/StatusBar';
import './App.css';

export default function App() {
  return (
    <Provider store={store}>
      <div className="app">
        <header className="app-header">
          <div className="header-inner">
            <div className="logo">
              <span className="logo-icon">🛍️</span>
              <span className="logo-text">ShopEase</span>
            </div>
            <p className="header-sub">Browse products effortlessly</p>
          </div>
        </header>

        <main className="app-body">
          <FilterPanel />
          <section className="content-area">
            <StatusBar />
            <ProductGrid />
          </section>
        </main>
      </div>
    </Provider>
  );
}
