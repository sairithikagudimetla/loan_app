// src/components/BorrowerDocuments.jsx
import React, { useState } from "react";
import { Upload, FileText, CheckCircle } from "lucide-react"; // lightweight icons

const BorrowerDocuments = ({ onLogout }) => {
  const [documents, setDocuments] = useState([
    {
      id: 1,
      name: "Income Statement",
      description: "Recent pay stubs or tax returns",
      status: "Verified",
    },
    {
      id: 2,
      name: "Identity Verification",
      description: "Government-issued photo ID",
      status: "Verified",
    },
    {
      id: 3,
      name: "Bank Statements",
      description: "Last 3 months of bank statements",
      status: "Pending",
    },
  ]);

  const handleUpload = (id) => {
    alert(`Document #${id} uploaded successfully!`);
    setDocuments((prev) =>
      prev.map((doc) =>
        doc.id === id ? { ...doc, status: "Verified" } : doc
      )
    );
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

      {/* Top Cards */}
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
                ...(tab === "Documents" ? styles.activeTab : {}),
              }}
            >
              {tab}
            </button>
          )
        )}
      </div>

      {/* Document Upload Section */}
      <div style={styles.formCard}>
        <h3 style={styles.sectionTitle}>Document Submission</h3>
        <p style={styles.sectionSubtext}>
          Upload required documents for loan verification
        </p>

        <div style={styles.uploadInfo}>
          <FileText size={18} style={{ marginRight: 8, color: "#555" }} />
          Please upload the following documents to complete your loan
          application:
        </div>

        <div style={styles.documentList}>
          {documents.map((doc) => (
            <div
              key={doc.id}
              style={{
                ...styles.docCard,
                ...(doc.status === "Pending"
                  ? styles.pendingBorder
                  : styles.verifiedBorder),
              }}
            >
              <div>
                <h4 style={styles.docTitle}>{doc.name}</h4>
                <p style={styles.docDesc}>{doc.description}</p>
              </div>

              {doc.status === "Verified" ? (
                <div style={styles.statusVerified}>
                  <CheckCircle
                    size={16}
                    style={{ marginRight: "5px", color: "#2ecc71" }}
                  />
                  Verified
                </div>
              ) : (
                <button
                  style={styles.uploadButton}
                  onClick={() => handleUpload(doc.id)}
                >
                  <Upload size={16} style={{ marginRight: "6px" }} /> Upload
                </button>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default BorrowerDocuments;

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
  uploadInfo: {
    display: "flex",
    alignItems: "center",
    color: "#555",
    backgroundColor: "#f9f9fb",
    padding: "12px 15px",
    borderRadius: "8px",
    border: "1px solid #eee",
    fontSize: "0.9rem",
    marginBottom: "20px",
  },
  documentList: { display: "flex", flexDirection: "column", gap: "15px" },
  docCard: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#fff",
    padding: "15px 20px",
    borderRadius: "8px",
    border: "1px solid #eee",
  },
  pendingBorder: { border: "1px dashed #ccc" },
  verifiedBorder: { border: "1px solid #eaeaea" },
  docTitle: { fontWeight: "600", fontSize: "0.95rem" },
  docDesc: { color: "#777", fontSize: "0.85rem" },
  statusVerified: {
    display: "flex",
    alignItems: "center",
    backgroundColor: "#eafaf1",
    color: "#2ecc71",
    fontSize: "0.85rem",
    fontWeight: "600",
    padding: "6px 12px",
    borderRadius: "6px",
  },
  uploadButton: {
    display: "flex",
    alignItems: "center",
    gap: "5px",
    backgroundColor: "#000",
    color: "#fff",
    border: "none",
    padding: "8px 14px",
    borderRadius: "6px",
    cursor: "pointer",
    fontWeight: "500",
    fontSize: "0.85rem",
  },
};
