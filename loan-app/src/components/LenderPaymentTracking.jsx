import React from "react";

const LenderPaymentTracking = () => {
  const overdueLoans = [
    {
      borrower: "Sarah Johnson",
      loanId: "L002",
      amountDue: 620,
      daysOverdue: 5,
    },
  ];

  return (
    <div style={styles.container}>
      <h3 style={styles.title}>Payment Tracking</h3>
      <p style={styles.subtitle}>Monitor loan payments and overdue accounts</p>

      {/* Alert box */}
      <div style={styles.alertBox}>
        ⚠️ 3 loans are overdue. Total overdue amount: <b>$2,450</b>
      </div>

      {/* Loan list */}
      {overdueLoans.map((loan, index) => (
        <div key={index} style={styles.card}>
          <div>
            <h4 style={styles.borrowerName}>
              {loan.borrower} - {loan.loanId}
            </h4>
            <p style={styles.overdueText}>{loan.daysOverdue} days overdue</p>
          </div>

          <div style={styles.rightSection}>
            <p style={styles.amount}>${loan.amountDue}</p>
            <button style={styles.reminderBtn}>Send Reminder</button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default LenderPaymentTracking;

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
    backgroundColor: "#fff5f5",
    border: "1px solid #f3c0c0",
    color: "#c62828",
    padding: "10px 15px",
    borderRadius: "8px",
    marginBottom: "20px",
    fontSize: "0.95rem",
  },
  card: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    border: "1px solid #eee",
    borderRadius: "10px",
    padding: "15px 18px",
    marginBottom: "15px",
  },
  borrowerName: {
    fontSize: "1rem",
    fontWeight: "600",
  },
  overdueText: {
    color: "#d32f2f",
    fontSize: "0.9rem",
  },
  rightSection: {
    display: "flex",
    alignItems: "center",
    gap: "15px",
  },
  amount: {
    fontWeight: "600",
    color: "#333",
  },
  reminderBtn: {
    backgroundColor: "#f1f1f1",
    color: "#333",
    padding: "6px 12px",
    border: "1px solid #ccc",
    borderRadius: "6px",
    cursor: "pointer",
    fontSize: "0.9rem",
  },
};
