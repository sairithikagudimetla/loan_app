// src/components/BorrowerCalculator.jsx
import React, { useState, useEffect } from "react";
import { Calculator } from "lucide-react";

const BorrowerCalculator = () => {
  const [loanAmount, setLoanAmount] = useState(15000);
  const [loanTerm, setLoanTerm] = useState(12); // months
  const [interestRate] = useState(8.5); // fixed for demo
  const [results, setResults] = useState({
    monthlyPayment: 0,
    totalInterest: 0,
    totalPayment: 0,
  });

  useEffect(() => {
    calculateEMI();
  }, [loanAmount, loanTerm]);

  const calculateEMI = () => {
    const principal = loanAmount;
    const rate = interestRate / 12 / 100; // monthly interest
    const time = loanTerm;

    // EMI formula
    const emi = (principal * rate * Math.pow(1 + rate, time)) / (Math.pow(1 + rate, time) - 1);

    const totalPayment = emi * time;
    const totalInterest = totalPayment - principal;

    setResults({
      monthlyPayment: emi,
      totalInterest,
      totalPayment,
    });
  };

  return (
    <div style={styles.container}>
      <h3 style={styles.title}>Loan Calculator</h3>
      <p style={styles.subtitle}>Calculate your potential loan payments and interest</p>

      {/* Loan Amount Slider */}
      <div style={styles.fieldGroup}>
        <label style={styles.label}>
          Loan Amount:{" "}
          <strong>${loanAmount.toLocaleString()}</strong>
        </label>
        <input
          type="range"
          min="1000"
          max="50000"
          step="500"
          value={loanAmount}
          onChange={(e) => setLoanAmount(Number(e.target.value))}
          style={styles.slider}
        />
        <div style={styles.sliderLabels}>
          <span>$1,000</span>
          <span>$50,000</span>
        </div>
      </div>

      {/* Loan Term Dropdown */}
      <div style={styles.fieldGroup}>
        <label style={styles.label}>Loan Term (months)</label>
        <select
          value={loanTerm}
          onChange={(e) => setLoanTerm(Number(e.target.value))}
          style={styles.select}
        >
          {[6, 12, 24, 36, 48, 60].map((term) => (
            <option key={term} value={term}>
              {term} months
            </option>
          ))}
        </select>
      </div>

      {/* Results */}
      <div style={styles.resultCard}>
        <div style={styles.resultHeader}>
          <Calculator size={18} style={{ marginRight: 8 }} />
          <span>Loan Calculation Results</span>
        </div>

        <div style={styles.resultGrid}>
          <div>
            <strong>Monthly Payment</strong>
            <p style={styles.value}>
              ${results.monthlyPayment.toFixed(2)}
            </p>
          </div>
          <div>
            <strong>Interest Rate</strong>
            <p style={styles.value}>{interestRate}%</p>
          </div>
          <div>
            <strong>Total Interest</strong>
            <p style={styles.value}>
              ${results.totalInterest.toFixed(2)}
            </p>
          </div>
          <div>
            <strong>Total Payment</strong>
            <p style={styles.value}>
              ${results.totalPayment.toFixed(2)}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BorrowerCalculator;

const styles = {
  container: {
    backgroundColor: "#fff",
    padding: "25px",
    borderRadius: "10px",
    boxShadow: "0 2px 5px rgba(0,0,0,0.05)",
  },
  title: { fontSize: "1.1rem", fontWeight: "600", marginBottom: "5px" },
  subtitle: { color: "#777", fontSize: "0.9rem", marginBottom: "25px" },
  fieldGroup: { marginBottom: "25px" },
  label: { fontWeight: "500", fontSize: "0.9rem", color: "#333" },
  slider: {
    width: "100%",
    marginTop: "10px",
    appearance: "none",
    height: "6px",
    background: "#e0e0e0",
    borderRadius: "3px",
    outline: "none",
    cursor: "pointer",
  },
  sliderLabels: {
    display: "flex",
    justifyContent: "space-between",
    color: "#888",
    fontSize: "0.85rem",
    marginTop: "5px",
  },
  select: {
    width: "100%",
    padding: "12px",
    border: "1px solid #e2e2e2",
    borderRadius: "8px",
    fontSize: "0.95rem",
    backgroundColor: "#f6f6f8",
    color: "#555",
    outline: "none",
  },
  resultCard: {
    backgroundColor: "#f8f9fb",
    borderRadius: "8px",
    padding: "20px",
    border: "1px solid #eaeaea",
  },
  resultHeader: {
    display: "flex",
    alignItems: "center",
    fontWeight: "600",
    fontSize: "0.95rem",
    marginBottom: "20px",
  },
  resultGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(2, 1fr)",
    gap: "20px",
  },
  value: { marginTop: "5px", fontSize: "1rem", fontWeight: "600", color: "#111" },
};
