import React, { useState } from "react";
import BorrowerOverview from "./BorrowerOverview.jsx";
import BorrowerApplyLoan from "./BorrowerApplyLoan.jsx";
import BorrowerDocuments from "./BorrowerDocuments.jsx";
import BorrowerCalculator from "./BorrowerCalculator.jsx";
import BorrowerPayments from "./BorrowerPayments.jsx";
import BorrowerHelpDesk from "./BorrowerHelpDesk.jsx";

const BorrowerDashboard = ({ onLogout }) => {
  const [activeTab, setActiveTab] = useState("overview");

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

      {/* Tabs */}
      <div style={styles.tabs}>
        {[
          { name: "Overview", key: "overview" },
          { name: "Apply for Loan", key: "apply" },
          { name: "Documents", key: "documents" },
          { name: "Calculator", key: "calculator" },
          { name: "Payments", key: "payments" },
          { name: "Help Desk", key: "helpdesk" },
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

      {/* Tab Content */}
      <div style={{ marginTop: "20px" }}>
        {activeTab === "overview" && <BorrowerOverview />}
        {activeTab === "apply" && <BorrowerApplyLoan />}
        {activeTab === "documents" && <BorrowerDocuments />}
        {activeTab === "calculator" && <BorrowerCalculator />}
        {activeTab === "payments" && <BorrowerPayments />}
        {activeTab === "helpdesk" && <BorrowerHelpDesk />}
      </div>
    </div>
  );
};

export default BorrowerDashboard;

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
};
