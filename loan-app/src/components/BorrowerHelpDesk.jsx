// src/components/BorrowerHelpDesk.jsx
import React from "react";
import { MessageCircle, FileText } from "lucide-react";

const BorrowerHelpDesk = () => {
  const handleSendMessage = () => {
    alert("Message sent to lender! Our team will reach out shortly.");
  };

  return (
    <div style={styles.container}>
      <h3 style={styles.title}>Help Desk</h3>
      <p style={styles.subtitle}>Get support and assistance with your loan</p>

      {/* Support Info Bar */}
      <div style={styles.infoBar}>
        <MessageCircle size={18} style={{ marginRight: "8px" }} />
        Our support team is available 24/7 to help with any questions about your loan.
      </div>

      {/* Support Options */}
      <div style={styles.options}>
        <div style={styles.optionCard}>
          <MessageCircle size={22} style={{ marginBottom: "10px" }} />
          <strong>Live Chat Support</strong>
        </div>
        <div style={styles.optionCard}>
          <FileText size={22} style={{ marginBottom: "10px" }} />
          <strong>FAQ & Documentation</strong>
        </div>
      </div>

      {/* Contact Section */}
      <div style={styles.contactCard}>
        <h4 style={styles.contactTitle}>Contact Your Lender</h4>
        <p style={styles.contactText}>
          Have questions about your current loan? Contact your lender directly.
        </p>
        <button style={styles.button} onClick={handleSendMessage}>
          Send Message
        </button>
      </div>
    </div>
  );
};

export default BorrowerHelpDesk;

const styles = {
  container: {
    backgroundColor: "#fff",
    padding: "25px",
    borderRadius: "10px",
    boxShadow: "0 2px 5px rgba(0,0,0,0.05)",
  },
  title: { fontSize: "1.1rem", fontWeight: "600", marginBottom: "5px" },
  subtitle: { color: "#777", fontSize: "0.9rem", marginBottom: "25px" },
  infoBar: {
    display: "flex",
    alignItems: "center",
    backgroundColor: "#f9f9fb",
    padding: "12px 15px",
    borderRadius: "8px",
    border: "1px solid #eee",
    color: "#444",
    fontSize: "0.9rem",
  },
  options: {
    display: "flex",
    justifyContent: "space-between",
    marginTop: "25px",
    marginBottom: "25px",
    gap: "20px",
  },
  optionCard: {
    flex: 1,
    border: "1px solid #eee",
    backgroundColor: "#f9fafc",
    borderRadius: "8px",
    padding: "20px",
    textAlign: "center",
    cursor: "pointer",
    transition: "0.2s",
    fontSize: "0.9rem",
    color: "#333",
  },
  contactCard: {
    border: "1px solid #eee",
    borderRadius: "8px",
    padding: "20px",
    backgroundColor: "#fafbff",
  },
  contactTitle: { fontWeight: "600", fontSize: "1rem", marginBottom: "8px" },
  contactText: { color: "#555", fontSize: "0.9rem", marginBottom: "15px" },
  button: {
    backgroundColor: "#000",
    color: "#fff",
    border: "none",
    borderRadius: "8px",
    padding: "10px 16px",
    fontWeight: "600",
    cursor: "pointer",
  },
};
