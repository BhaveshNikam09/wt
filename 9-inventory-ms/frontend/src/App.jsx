import React, { useState, useEffect } from 'react';
import './index.css';

const API_URL = 'http://localhost:8080/api';

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [credentials, setCredentials] = useState({ username: '', password: '' });
  const [authError, setAuthError] = useState('');

  const [products, setProducts] = useState([]);
  const [formData, setFormData] = useState({ id: '', name: '', description: '', price: '', quantity: '' });
  const [isEditing, setIsEditing] = useState(false);

  // Helper to create Basic Auth header
  const getAuthHeader = () => {
    return {
      'Authorization': 'Basic ' + btoa(`${credentials.username}:${credentials.password}`),
      'Content-Type': 'application/json'
    };
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch(`${API_URL}/auth/login`, {
        headers: getAuthHeader()
      });
      if (response.ok) {
        setIsAuthenticated(true);
        setAuthError('');
        fetchProducts();
      } else {
        setAuthError('Invalid username or password');
      }
    } catch (error) {
      setAuthError('Error connecting to the server. Is the Spring Boot backend running?');
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setCredentials({ username: '', password: '' });
    setProducts([]);
  };

  const fetchProducts = async () => {
    try {
      const response = await fetch(`${API_URL}/products`, {
        headers: getAuthHeader()
      });
      if (response.ok) {
        const data = await response.json();
        setProducts(data);
      }
    } catch (error) {
      console.error('Error fetching products:', error);
    }
  };

  const handleFormChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const isNew = !isEditing;
    const url = isNew ? `${API_URL}/products` : `${API_URL}/products/${formData.id}`;
    const method = isNew ? 'POST' : 'PUT';

    // Remove id from payload if creating new
    const payload = { ...formData };
    if (isNew) delete payload.id;

    try {
      const response = await fetch(url, {
        method,
        headers: getAuthHeader(),
        body: JSON.stringify(payload)
      });
      
      if (response.ok) {
        setFormData({ id: '', name: '', description: '', price: '', quantity: '' });
        setIsEditing(false);
        fetchProducts();
      }
    } catch (error) {
      console.error('Error saving product:', error);
    }
  };

  const handleEdit = (product) => {
    setFormData(product);
    setIsEditing(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      try {
        const response = await fetch(`${API_URL}/products/${id}`, {
          method: 'DELETE',
          headers: getAuthHeader()
        });
        if (response.ok) {
          fetchProducts();
        }
      } catch (error) {
        console.error('Error deleting product:', error);
      }
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="login-container">
        <div className="card login-card">
          <h2 className="text-center">Inventory Login</h2>
          <p className="text-center" style={{ marginBottom: '1.5rem' }}>Enter your credentials to access</p>
          {authError && <div className="error-message">{authError}</div>}
          <form onSubmit={handleLogin}>
            <div className="form-group">
              <label>Username</label>
              <input 
                type="text" 
                className="form-control" 
                value={credentials.username}
                onChange={(e) => setCredentials({ ...credentials, username: e.target.value })}
                required 
              />
            </div>
            <div className="form-group">
              <label>Password</label>
              <input 
                type="password" 
                className="form-control" 
                value={credentials.password}
                onChange={(e) => setCredentials({ ...credentials, password: e.target.value })}
                required 
              />
            </div>
            <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>Login</button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div>
      <header className="app-header">
        <div className="container" style={{ padding: '0' }}>
          <h1>Product Inventory</h1>
          <button onClick={handleLogout} className="logout-btn">Logout</button>
        </div>
      </header>
      
      <main className="container">
        <div className="grid">
          {/* Form Column */}
          <div>
            <div className="card">
              <h3>{isEditing ? 'Edit Product' : 'Add New Product'}</h3>
              <form onSubmit={handleSubmit}>
                <div className="form-group">
                  <label>Name</label>
                  <input 
                    type="text" 
                    name="name"
                    className="form-control" 
                    value={formData.name}
                    onChange={handleFormChange}
                    required 
                  />
                </div>
                <div className="form-group">
                  <label>Description</label>
                  <input 
                    type="text" 
                    name="description"
                    className="form-control" 
                    value={formData.description}
                    onChange={handleFormChange}
                  />
                </div>
                <div className="form-group">
                  <label>Price ($)</label>
                  <input 
                    type="number" 
                    step="0.01"
                    name="price"
                    className="form-control" 
                    value={formData.price}
                    onChange={handleFormChange}
                    required 
                  />
                </div>
                <div className="form-group">
                  <label>Quantity</label>
                  <input 
                    type="number" 
                    name="quantity"
                    className="form-control" 
                    value={formData.quantity}
                    onChange={handleFormChange}
                    required 
                  />
                </div>
                <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
                  {isEditing ? 'Update Product' : 'Save Product'}
                </button>
                {isEditing && (
                  <button 
                    type="button" 
                    className="btn" 
                    style={{ width: '100%', marginTop: '0.5rem', border: '1px solid var(--border-color)' }}
                    onClick={() => {
                      setIsEditing(false);
                      setFormData({ id: '', name: '', description: '', price: '', quantity: '' });
                    }}
                  >
                    Cancel
                  </button>
                )}
              </form>
            </div>
          </div>

          {/* Table Column */}
          <div>
            <div className="card" style={{ padding: '1.5rem' }}>
              <div className="flex-between" style={{ marginBottom: '1rem' }}>
                <h3 style={{ margin: 0 }}>Inventory List</h3>
                <span style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                  Total Items: {products.length}
                </span>
              </div>
              
              <div className="table-container">
                <table className="table">
                  <thead>
                    <tr>
                      <th>Name</th>
                      <th>Price</th>
                      <th>Stock</th>
                      <th style={{ textAlign: 'right' }}>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {products.length === 0 ? (
                      <tr>
                        <td colSpan="4" className="text-center" style={{ padding: '2rem' }}>
                          No products found. Add some inventory.
                        </td>
                      </tr>
                    ) : (
                      products.map(product => (
                        <tr key={product.id}>
                          <td>
                            <div style={{ fontWeight: 500 }}>{product.name}</div>
                            <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                              {product.description}
                            </div>
                          </td>
                          <td>${Number(product.price).toFixed(2)}</td>
                          <td>
                            <span style={{ 
                              padding: '0.25rem 0.5rem', 
                              borderRadius: '4px',
                              fontSize: '0.85rem',
                              backgroundColor: product.quantity < 5 ? '#fdedec' : '#e8f8f5',
                              color: product.quantity < 5 ? '#c0392b' : '#117a65'
                            }}>
                              {product.quantity}
                            </span>
                          </td>
                          <td style={{ textAlign: 'right' }}>
                            <button 
                              className="btn btn-sm mr-2" 
                              style={{ border: '1px solid var(--border-color)' }}
                              onClick={() => handleEdit(product)}
                            >
                              Edit
                            </button>
                            <button 
                              className="btn btn-danger btn-sm"
                              onClick={() => handleDelete(product.id)}
                            >
                              Del
                            </button>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;
