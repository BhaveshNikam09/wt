import { useState } from 'react'
import './App.css'

function App() {
  const [dollars, setDollars] = useState('');
  const [rupees, setRupees] = useState(0);

  // Approximate conversion rate
  const conversionRate = 83.5;

  const handleDollarChange = (e) => {
    const value = e.target.value;
    // Allow empty string or valid positive numbers (with decimals)
    if (value === '' || /^\d*\.?\d*$/.test(value)) {
      setDollars(value);
      setRupees(value === '' ? 0 : parseFloat(value) * conversionRate);
    }
  };

  return (
    <div className="converter-container">
      <div className="converter-card">
        <h1 className="converter-title">Currency Converter</h1>
        <p className="converter-subtitle">Convert USD to INR instantly</p>
        
        <div className="input-group">
          <label htmlFor="dollars">Amount in Dollars (USD)</label>
          <div className="input-wrapper">
            <span className="currency-symbol">$</span>
            <input
              type="text"
              id="dollars"
              value={dollars}
              onChange={handleDollarChange}
              placeholder="Enter amount..."
              autoComplete="off"
            />
          </div>
        </div>

        <div className="result-group">
          <label>Equivalent in Rupees (INR)</label>
          <div className="result-display">
            <span className="currency-symbol">₹</span>
            <span className="result-value">
              {rupees.toLocaleString('en-IN', { maximumFractionDigits: 2, minimumFractionDigits: 2 })}
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default App
