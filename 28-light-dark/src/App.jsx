import { useState } from "react";
import "./App.css";

function App() {
  const [isDark, setIsDark] = useState(false);

  const toggleTheme = () => setIsDark((prev) => !prev);

  return (
    <div className={`app-root ${isDark ? "dark" : "light"}`}>
      <div className="card">
        {/* Sun / Moon icon */}
        <div className="icon-ring">
          <span className="theme-icon">{isDark ? "🌙" : "☀️"}</span>
        </div>

        <h1 className="app-title">Theme Switcher</h1>

        <p className="mode-label">
          Current Mode —{" "}
          <span className="mode-name">{isDark ? "Dark Mode" : "Light Mode"}</span>
        </p>

        <p className="mode-description">
          {isDark
            ? "Easy on the eyes for low-light environments."
            : "Clean and bright for a focused workspace."}
        </p>

        <button
          id="theme-toggle-btn"
          className="toggle-btn"
          onClick={toggleTheme}
          aria-label="Toggle theme"
        >
          <span className="btn-track">
            <span className="btn-thumb" />
          </span>
          <span className="btn-text">
            Switch to {isDark ? "Light" : "Dark"} Mode
          </span>
        </button>

        <div className="info-row">
          <div className="info-chip">
            <span className="chip-dot" />
            <span>React Hooks</span>
          </div>
          <div className="info-chip">
            <span className="chip-dot" />
            <span>useState</span>
          </div>
          <div className="info-chip">
            <span className="chip-dot" />
            <span>Dynamic Styling</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
