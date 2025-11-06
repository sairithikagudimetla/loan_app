import React from "react";

const LenderNewRequests = () => {
  const loanRequests = [
    {
      name: "Alice Brown",
      date: "2024-01-20",
      amount: 20000,
      purpose: "Home renovation",
      creditScore: 750,
      income: 65000,
      documents: "Submitted",
      status: "Pending",
    },
  ];

  return (
    <div style={styles.container}>
      <h3 style={styles.title}>New Loan Requests</h3>
      <p style={styles.subtitle}>Review and approve new loan applications</p>

      {loanRequests.map((req, index) => (
        <div key={index} style={styles.requestCard}>
          {/* Header */}
          <div style={styles.requestHeader}>
            <div>
              <h4 style={styles.borrowerName}>{req.name}</h4>
              <p style={styles.appliedDate}>Applied on {req.date}</p>
            </div>
            <span style={styles.statusBadge}>{req.status}</span>
          </div>

          {/* Details Section */}
          <div style={styles.detailsGrid}>
            <div>
              <p style={styles.detailLabel}>Requested Amount</p>
              <p style={styles.detailValue}>${req.amount.toLocaleString()}</p>
            </div>
            <div>
              <p style={styles.detailLabel}>Purpose</p>
              <p style={styles.detailValue}>{req.purpose}</p>
            </div>
            <div>
              <p style={styles.detailLabel}>Credit Score</p>
              <p style={styles.detailValue}>{req.creditScore}</p>
            </div>
            <div>
              <p style={styles.detailLabel}>Annual Income</p>
              <p style={styles.detailValue}>${req.income.toLocaleString()}</p>
            </div>
          </div>

          {/* Documents */}
          <div style={styles.documentsRow}>
            <p>
              <span style={{ fontWeight: "600" }}>📁 Documents:</span>{" "}
              <span>✅ {req.documents}</span>
            </p>
          </div>

          {/* Action Buttons */}
          <div style={styles.actions}>
            <button style={{ ...styles.button, ...styles.approve }}>Approve</button>
            <button style={{ ...styles.button, ...styles.reject }}>Reject</button>
            <button style={{ ...styles.button, ...styles.info }}>
              Request More Info
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default LenderNewRequests;

// ---------------- STYLES ----------------
const styles = {
  container: {
    backgroundColor: "#fff",
    padding: "25px",
    borderRadius: "12px",
    boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
  },
  title: {
    marginBottom: "6px",
  },
  subtitle: {
    color: "#666",
    marginBottom: "20px",
  },
  requestCard: {
    backgroundColor: "#fff",
    border: "1px solid #eee",
    borderRadius: "10px",
    padding: "20px",
    marginBottom: "20px",
  },
  requestHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "10px",
  },
  borrowerName: {
    fontSize: "1.1rem",
    fontWeight: "600",
  },
  appliedDate: {
    color: "#777",
    fontSize: "0.9rem",
  },
  statusBadge: {
    backgroundColor: "#f2f2f5",
    color: "#444",
    fontSize: "0.8rem",
    padding: "5px 10px",
    borderRadius: "8px",
  },
  detailsGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))",
    gap: "15px",
    marginTop: "15px",
  },
  detailLabel: {
    color: "#888",
    fontSize: "0.9rem",
  },
  detailValue: {
    fontWeight: "600",
    color: "#333",
  },
  documentsRow: {
    marginTop: "10px",
    fontSize: "0.95rem",
  },
  actions: {
    marginTop: "15px",
    display: "flex",
    gap: "10px",
  },
  button: {
    padding: "8px 14px",
    borderRadius: "6px",
    border: "none",
    cursor: "pointer",
    fontWeight: "500",
    fontSize: "0.9rem",
  },
  approve: {
    backgroundColor: "#2e7d32",
    color: "#fff",
  },
  reject: {
    backgroundColor: "#d32f2f",
    color: "#fff",
  },
  info: {
    backgroundColor: "#f1f1f1",
    color: "#333",
  },
};
