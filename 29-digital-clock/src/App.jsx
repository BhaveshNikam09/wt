import { useState, useEffect } from "react";
import "./App.css";

function Clock() {
  const [time, setTime] = useState(new Date());
  const [running, setRunning] = useState(true);

  useEffect(() => {
    if (!running) return;

    const interval = setInterval(() => {
      setTime(new Date());
    }, 1000);

    return () => clearInterval(interval);
  }, [running]);

  const pad = (n) => String(n).padStart(2, "0");

  const hours   = pad(time.getHours());
  const minutes = pad(time.getMinutes());
  const seconds = pad(time.getSeconds());

  const dateStr = time.toLocaleDateString("en-IN", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <div className="page">
      <div className="card">
        <p className="label">Current Time</p>

        <div className="clock-face">
          <span className="digit">{hours}</span>
          <span className="colon">:</span>
          <span className="digit">{minutes}</span>
          <span className="colon">:</span>
          <span className={`digit seconds ${running ? "tick" : ""}`}>
            {seconds}
          </span>
        </div>

        <p className="date">{dateStr}</p>

        <div className="status-row">
          <span className={`badge ${running ? "badge-on" : "badge-off"}`}>
            <span className="dot"></span>
            {running ? "Running" : "Paused"}
          </span>
        </div>

        <button
          className={`btn ${running ? "btn-stop" : "btn-start"}`}
          onClick={() => setRunning((prev) => !prev)}
        >
          {running ? "Stop" : "Start"}
        </button>
      </div>
    </div>
  );
}

export default Clock;
