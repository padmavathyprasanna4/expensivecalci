import React, { useMemo, useState } from "react";
import "./ExpensiveCalc.css";

// Simulate an expensive calculation (CPU-heavy loop)
function expensiveCalculation(n) {
  // Keep n reasonable so it won't freeze your browser
  // Still heavy enough to notice without useMemo
  let total = 0;

  for (let i = 0; i < 20_000_000; i++) {
    total += (i % 10) * n;
  }

  return total;
}

export default function ExpensiveCalc() {
  const [number, setNumber] = useState(1);
  const [theme, setTheme] = useState("light");

  // ✅ Memoized result: recalculates ONLY when `number` changes
  const result = useMemo(() => expensiveCalculation(number), [number]);

  const toggleTheme = () => {
    setTheme((t) => (t === "light" ? "dark" : "light"));
  };

  return (
    <div className={`page ${theme}`}>
      <div className="card">
        <h1 className="title">Expensive Calculation (useMemo)</h1>
        <p className="subtitle">
          The calculation is memoized so it only runs when the input number changes.
        </p>

        <div className="row">
          <label className="label">Input Number:</label>
          <input
            className="input"
            type="number"
            min="1"
            value={number}
            onChange={(e) => setNumber(Number(e.target.value))}
          />
        </div>

        <div className="resultBox">
          <div className="resultLabel">Result</div>
          <div className="resultValue">{result}</div>
        </div>

        <div className="buttons">
          <button className="btn" onClick={() => setNumber((n) => n + 1)}>
            + Increase
          </button>
          <button className="btn" onClick={() => setNumber((n) => Math.max(1, n - 1))}>
            − Decrease
          </button>
          <button className="btn darkBtn" onClick={toggleTheme}>
            Toggle Theme
          </button>
        </div>

        <p className="hint">
          ✅ Try clicking <b>Toggle Theme</b>. With <b>useMemo</b>, it should not re-run
          the expensive loop because the input number didn’t change.
        </p>
      </div>
    </div>
  );
}
