// src/components/BorrowerPayments.jsx
import React, { useState } from "react";

const BorrowerPayments = () => {
  const [payments] = useState([
    {
      id: 1,
      date: "2024-01-15",
      amount: 850,
      status: "Paid",
      paidOn: "2024-01-15",
    },
    {
      id: 2,
      date: "2023-12-15",
      amount: 850,
      status: "Paid",
      paidOn: "2023-12-15",
    },
    {
      id: 3,
      date: "2023-11-15",
      amount: 850,
      status: "Paid",
      paidOn: "2023-11-15",
    },
    {
      id: 4,
      date: "2024-02-15",
      amount: 850,
      status: "Upcoming",
      paidOn: null,
    },
  ]);

  return (
    <div style={styles.container}>
      <h3 style={styles.title}>Payment History & Schedule</h3>
      <p style={styles.subtitle}>
        Track your payment history and upcoming payments
      </p>

      <div style={styles.list}>
        {payments.map((payment) => (
          <div key={payment.id} style={styles.paymentCard}>
            <div>
              <p style={styles.paymentDate}>
                {payment.status === "Paid"
                  ? `Paid: ${payment.date}`
                  : `Due: ${payment.date}`}
              </p>
              <p style={styles.paymentSubtext}>
                {payment.status === "Paid"
                  ? `Paid on ${payment.paidOn}`
                  : "Upcoming Payment"}
              </p>
            </div>

            <div style={styles.rightSide}>
              <p style={styles.amount}>${payment.amount}</p>
              <span
                style={{
                  ...styles.badge,
                  ...(payment.status === "Paid"
                    ? styles.paidBadge
                    : styles.upcomingBadge),
                }}
              >
                {payment.status}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default BorrowerPayments;

const styles = {
  container: {
    backgroundColor: "#fff",
    padding: "25px",
    borderRadius: "10px",
    boxShadow: "0 2px 5px rgba(0,0,0,0.05)",
  },
  title: { fontSize: "1.1rem", fontWeight: "600", marginBottom: "5px" },
  subtitle: { color: "#777", fontSize: "0.9rem", marginBottom: "25px" },
  list: { display: "flex", flexDirection: "column", gap: "15px" },
  paymentCard: {
    backgroundColor: "#fff",
    border: "1px solid #eee",
    borderRadius: "8px",
    padding: "15px 20px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },
  paymentDate: { fontWeight: "600", fontSize: "0.95rem", color: "#111" },
  paymentSubtext: { color: "#777", fontSize: "0.85rem", marginTop: "2px" },
  rightSide: { display: "flex", alignItems: "center", gap: "12px" },
  amount: { fontWeight: "600", fontSize: "1rem", color: "#111" },
  badge: {
    padding: "4px 10px",
    borderRadius: "6px",
    fontWeight: "600",
    fontSize: "0.8rem",
  },
  paidBadge: { backgroundColor: "#eafaf1", color: "#2ecc71" },
  upcomingBadge: { backgroundColor: "#eef0ff", color: "#5551ff" },
};
