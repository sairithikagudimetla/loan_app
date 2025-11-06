import React, { useState } from "react";
import LenderNewRequests from "./LenderNewRequests.jsx";
import LenderDocumentReview from "./LenderDocumentReview.jsx";
import LenderPaymentTracking from "./LenderPaymentTracking.jsx"; // ✅ new import

const LenderDashboard = ({ onLogout }) => {
  const [activeTab, setActiveTab] = useState("activeLoans");

  const loans = [
    {
      id: "L001",
      borrower: "John Smith",
      amount: 25000,
      progress: 15000,
      total: 25000,
      dueDate: "2024-02-15",
      status: "Current",
    },
    {
      id: "L002",
      borrower: "Sarah Johnson",
      amount: 15000,
      progress: 8000,
      total: 15000,
      dueDate: "2024-01-28",
      status: "Overdue",
    },
    {
      id: "L003",
      borrower: "Mike Davis",
      amount: 30000,
      progress: 5000,
      total: 30000,
      dueDate: "2024-03-10",
      status: "Current",
    },
  ];

  const renderContent = () => {
    switch (activeTab) {
      case "activeLoans":
        return (
          <div style={styles.card}>
            <h3 style={styles.sectionTitle}>Active Loans</h3>
            <p style={styles.subtitle}>Monitor your current loan portfolio</p>
            <table style={styles.table}>
              <thead>
                <tr>
                  <th>Loan ID</th>
                  <th>Borrower</th>
                  <th>Amount</th>
                  <th>Progress</th>
                  <th>Due Date</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {loans.map((loan) => (
                  <tr key={loan.id}>
                    <td>{loan.id}</td>
                    <td>{loan.borrower}</td>
                    <td>${loan.amount.toLocaleString()}</td>
                    <td>
                      <div style={styles.progressBarContainer}>
                        <div
                          style={{
                            ...styles.progressBar,
                            width: `${(loan.progress / loan.total) * 100}%`,
                          }}
                        ></div>
                      </div>
                      <small>
                        ${loan.progress.toLocaleString()} / $
                        {loan.total.toLocaleString()}
                      </small>
                    </td>
                    <td>{loan.dueDate}</td>
                    <td>
                      <span
                        style={{
                          ...styles.statusBadge,
                          backgroundColor:
                            loan.status === "Current" ? "#e8f7ee" : "#fde7e7",
                          color:
                            loan.status === "Current" ? "#2e7d32" : "#d32f2f",
                        }}
                      >
                        {loan.status}
                      </span>
                    </td>
                    <td>
                      <button style={styles.detailsBtn}>View Details</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        );

      case "newRequests":
        return <LenderNewRequests />;

      case "documentReview":
        return <LenderDocumentReview />;

      case "paymentTracking":
        return <LenderPaymentTracking />;

      default:
        return null;
    }
  };

  return (
    <div style={styles.page}>
      {/* Header */}
      <div style={styles.header}>
        <div>
          <h2 style={styles.title}>Lender Dashboard</h2>
          <p style={styles.subtitle}>Welcome back, 2400090229</p>
        </div>
        <button style={styles.logout} onClick={onLogout}>
          Logout
        </button>
      </div>

      {/* Summary */}
      <div style={styles.topCards}>
        <div style={styles.overdueCard}>
          <h4 style={styles.overdueTitle}>Overdue Loans</h4>
          <h1 style={{ color: "#d32f2f", margin: "10px 0 5px" }}>3</h1>
          <p style={{ color: "#777", fontSize: "0.9rem" }}>
            Require immediate attention
          </p>
        </div>
      </div>

      {/* Tabs */}
      <div style={styles.tabs}>
        {[
          { name: "Active Loans", key: "activeLoans" },
          { name: "New Requests", key: "newRequests" },
          { name: "Document Review", key: "documentReview" },
          { name: "Payment Tracking", key: "paymentTracking" },
        ].map((tab) => (
          <button
            key={tab.key}
            style={{
              ...styles.tab,
              ...(activeTab === tab.key ? styles.activeTab : {}),
            }}
            onClick={() => setActiveTab(tab.key)}
          >
            {tab.name}
          </button>
        ))}
      </div>

      {/* Tab content */}
      <div style={{ marginTop: "20px" }}>{renderContent()}</div>
    </div>
  );
};

export default LenderDashboard;

// ---------------- STYLES ----------------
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
  topCards: {
    display: "flex",
    gap: "20px",
    marginBottom: "20px",
  },
  overdueCard: {
    flex: "1",
    backgroundColor: "#fff",
    padding: "25px",
    borderRadius: "12px",
    boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
  },
  overdueTitle: {
    fontSize: "1rem",
    fontWeight: "500",
    color: "#333",
  },
  tabs: {
    display: "flex",
    backgroundColor: "#f1f1f5",
    borderRadius: "8px",
    margin: "25px 0 20px 0",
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
  card: {
    backgroundColor: "#fff",
    padding: "25px",
    borderRadius: "12px",
    boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
  },
  sectionTitle: {
    marginBottom: "6px",
  },
  subtitle: {
    color: "#666",
    marginBottom: "10px",
  },
  table: {
    width: "100%",
    borderCollapse: "collapse",
    marginTop: "15px",
  },
  progressBarContainer: {
    height: "6px",
    width: "100px",
    backgroundColor: "#e0e0e0",
    borderRadius: "4px",
    marginBottom: "4px",
  },
  progressBar: {
    height: "6px",
    borderRadius: "4px",
    backgroundColor: "#1a1a1a",
  },
  statusBadge: {
    display: "inline-block",
    padding: "4px 10px",
    borderRadius: "8px",
    fontSize: "0.8rem",
    fontWeight: "500",
  },
  detailsBtn: {
    padding: "5px 12px",
    borderRadius: "6px",
    border: "1px solid #ccc",
    background: "#fff",
    cursor: "pointer",
    fontSize: "0.85rem",
  },
};
