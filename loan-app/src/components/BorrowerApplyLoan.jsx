// src/components/BorrowerApplyLoan.jsx
import React, { useState } from "react";

const BorrowerApplyLoan = ({ onLogout }) => {
  const [formData, setFormData] = useState({
    amount: "",
    purpose: "",
    income: "",
    employment: "",
    details: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Loan Application Submitted Successfully!");
    console.log("Application Data:", formData);
  };

  return (
    <div style={styles.page}>
      {/* Header */}
      <div style={styles.header}>
        <div>
          <h2 style={styles.title}>Borrower Dashboard</h2>
          <p style={styles.subtitle}>Welcome back, 2400090229</p>
        </div>
        <button style={styles.logout} onClick={onLogout}>
          Logout
        </button>
      </div>

      {/* Top Info Cards */}
      <div style={styles.statsRow}>
        <div style={styles.card}>
          <h4 style={styles.cardTitle}>Next Payment</h4>
          <p style={styles.paymentAmount}>$850</p>
          <p style={styles.paymentDue}>Due 2024-02-15</p>
        </div>

        <div style={styles.card}>
          <h4 style={styles.cardTitle}>Payment Progress</h4>
          <p style={styles.progressLabel}>27%</p>
          <div style={styles.progressBarContainer}>
            <div style={{ ...styles.progressBarFill, width: "27%" }}></div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div style={styles.tabs}>
        {["Overview", "Apply for Loan", "Documents", "Calculator", "Payments", "Help Desk"].map(
          (tab) => (
            <button
              key={tab}
              style={{
                ...styles.tab,
                ...(tab === "Apply for Loan" ? styles.activeTab : {}),
              }}
            >
              {tab}
            </button>
          )
        )}
      </div>

      {/* Loan Application Form */}
      <div style={styles.formCard}>
        <h3 style={styles.sectionTitle}>Apply for New Loan</h3>
        <p style={styles.sectionSubtext}>Submit a new loan application</p>

        <form onSubmit={handleSubmit} style={styles.form}>
          <div style={styles.row}>
            <div style={styles.inputGroup}>
              <label style={styles.label}>Loan Amount</label>
              <input
                type="number"
                name="amount"
                placeholder="Enter loan amount"
                value={formData.amount}
                onChange={handleChange}
                style={styles.input}
              />
            </div>
            <div style={styles.inputGroup}>
              <label style={styles.label}>Loan Purpose</label>
              <select
                name="purpose"
                value={formData.purpose}
                onChange={handleChange}
                style={styles.select}
              >
                <option value="">Select loan purpose</option>
                <option value="education">Education</option>
                <option value="business">Business</option>
                <option value="personal">Personal</option>
                <option value="home">Home Improvement</option>
              </select>
            </div>
          </div>

          <div style={styles.row}>
            <div style={styles.inputGroup}>
              <label style={styles.label}>Annual Income</label>
              <input
                type="number"
                name="income"
                placeholder="Enter annual income"
                value={formData.income}
                onChange={handleChange}
                style={styles.input}
              />
            </div>
            <div style={styles.inputGroup}>
              <label style={styles.label}>Employment Status</label>
              <select
                name="employment"
                value={formData.employment}
                onChange={handleChange}
                style={styles.select}
              >
                <option value="">Select employment status</option>
                <option value="employed">Employed</option>
                <option value="self-employed">Self-Employed</option>
                <option value="unemployed">Unemployed</option>
              </select>
            </div>
          </div>

          <div style={styles.inputGroup}>
            <label style={styles.label}>Additional Details</label>
            <textarea
              name="details"
              placeholder="Provide any additional information that may help with your application"
              value={formData.details}
              onChange={handleChange}
              style={styles.textarea}
            />
          </div>

          <button type="submit" style={styles.submitButton}>
            Submit Application
          </button>
        </form>
      </div>
    </div>
  );
};

export default BorrowerApplyLoan;

// ---------- Styles ----------
const styles = {
  page: {
    padding: "30px 60px",
    fontFamily: "'Inter', sans-serif",
    backgroundColor: "#f8f9fb",
    minHeight: "100vh",
  },
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "30px",
  },
  title: { fontSize: "1.5rem", fontWeight: "600" },
  subtitle: { color: "#777", fontSize: "0.9rem" },
  logout: {
    backgroundColor: "#fff",
    border: "1px solid #ddd",
    borderRadius: "8px",
    padding: "8px 16px",
    cursor: "pointer",
    fontWeight: "500",
  },
  statsRow: {
    display: "flex",
    gap: "20px",
    marginBottom: "20px",
  },
  card: {
    flex: 1,
    backgroundColor: "#fff",
    borderRadius: "10px",
    padding: "20px",
    boxShadow: "0 2px 5px rgba(0,0,0,0.05)",
  },
  cardTitle: { fontSize: "0.95rem", color: "#555", marginBottom: "10px" },
  paymentAmount: { fontSize: "1.8rem", fontWeight: "700", margin: "0" },
  paymentDue: { fontSize: "0.85rem", color: "#777" },
  progressLabel: { fontSize: "1rem", fontWeight: "600", marginBottom: "8px" },
  progressBarContainer: {
    height: "6px",
    backgroundColor: "#eee",
    borderRadius: "3px",
  },
  progressBarFill: {
    height: "100%",
    backgroundColor: "#000",
    borderRadius: "3px",
  },
  tabs: {
    display: "flex",
    backgroundColor: "#f1f1f5",
    borderRadius: "8px",
    margin: "30px 0 20px 0",
  },
  tab: {
    flex: 1,
    padding: "10px 0",
    border: "none",
    background: "none",
    fontWeight: "500",
    borderRadius: "8px",
    cursor: "pointer",
    transition: "0.2s",
  },
  activeTab: {
    backgroundColor: "#fff",
    boxShadow: "0 1px 5px rgba(0,0,0,0.1)",
    fontWeight: "600",
  },
  formCard: {
    backgroundColor: "#fff",
    padding: "25px",
    borderRadius: "10px",
    boxShadow: "0 2px 5px rgba(0,0,0,0.05)",
  },
  sectionTitle: { fontSize: "1.1rem", fontWeight: "600", marginBottom: "5px" },
  sectionSubtext: {
    color: "#777",
    fontSize: "0.9rem",
    marginBottom: "25px",
  },
  form: { display: "flex", flexDirection: "column", gap: "20px" },
  row: { display: "flex", gap: "20px" },
  inputGroup: { flex: 1, display: "flex", flexDirection: "column" },
  label: { fontWeight: "500", fontSize: "0.9rem", color: "#333" },
  input: {
    padding: "12px",
    border: "1px solid #e2e2e2",
    borderRadius: "8px",
    fontSize: "0.95rem",
    backgroundColor: "#f6f6f8",
    outline: "none",
  },
  select: {
    padding: "12px",
    border: "1px solid #e2e2e2",
    borderRadius: "8px",
    fontSize: "0.95rem",
    backgroundColor: "#f6f6f8",
    color: "#555",
    outline: "none",
  },
  textarea: {
    padding: "12px",
    border: "1px solid #e2e2e2",
    borderRadius: "8px",
    fontSize: "0.95rem",
    backgroundColor: "#f6f6f8",
    outline: "none",
    resize: "vertical",
    minHeight: "80px",
  },
  submitButton: {
    backgroundColor: "#0c0c1d",
    color: "#fff",
    padding: "12px",
    border: "none",
    borderRadius: "8px",
    fontWeight: "600",
    fontSize: "1rem",
    cursor: "pointer",
    marginTop: "10px",
  },
};
