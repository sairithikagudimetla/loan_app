import React from "react";

const LenderDocumentReview = () => {
  const pendingDocs = [
    {
      borrower: "Mike Davis",
      loanId: "L003",
      documents: ["Income Statement", "ID Verification"],
      status: "Pending Review",
    },
  ];

  return (
    <div style={styles.container}>
      <h3 style={styles.title}>Document Verification</h3>
      <p style={styles.subtitle}>Review and verify borrower documents</p>

      {/* Info alert */}
      <div style={styles.alertBox}>
        ⚠️ 2 borrowers have pending document verification. Review required documents and approve or request resubmission.
      </div>

      {pendingDocs.map((doc, index) => (
        <div key={index} style={styles.card}>
          {/* Header */}
          <div style={styles.headerRow}>
            <div>
              <h4 style={styles.borrowerName}>
                {doc.borrower} - Loan {doc.loanId}
              </h4>
              <p style={styles.docText}>
                Documents submitted: {doc.documents.join(", ")}
              </p>
            </div>
            <span style={styles.statusBadge}>{doc.status}</span>
          </div>

          {/* Buttons */}
          <div style={styles.actions}>
            <button style={{ ...styles.button, ...styles.view }}>View Documents</button>
            <button style={{ ...styles.button, ...styles.approve }}>Approve</button>
            <button style={{ ...styles.button, ...styles.reject }}>Request Resubmission</button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default LenderDocumentReview;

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
    marginBottom: "15px",
  },
  alertBox: {
    backgroundColor: "#f9f9f9",
    border: "1px solid #eee",
    padding: "12px 15px",
    borderRadius: "8px",
    marginBottom: "20px",
    color: "#555",
    fontSize: "0.95rem",
  },
  card: {
    backgroundColor: "#fff",
    border: "1px solid #eee",
    borderRadius: "10px",
    padding: "18px",
    marginBottom: "15px",
  },
  headerRow: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },
  borrowerName: {
    fontSize: "1rem",
    fontWeight: "600",
  },
  docText: {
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
  actions: {
    display: "flex",
    gap: "10px",
    marginTop: "12px",
  },
  button: {
    padding: "8px 14px",
    borderRadius: "6px",
    border: "none",
    cursor: "pointer",
    fontWeight: "500",
    fontSize: "0.9rem",
  },
  view: {
    backgroundColor: "#f1f1f1",
    color: "#333",
  },
  approve: {
    backgroundColor: "#000",
    color: "#fff",
  },
  reject: {
    backgroundColor: "#d32f2f",
    color: "#fff",
  },
};
