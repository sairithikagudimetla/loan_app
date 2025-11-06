import React, { useState } from "react";

const Login = ({ onLoginSuccess }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [role, setRole] = useState("borrower");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!isLogin && password !== confirmPassword) {
      alert("Passwords do not match!");
      return;
    }
    onLoginSuccess(role);
  };

  return (
    <div style={styles.page}>
      <div style={styles.container}>
        {/* Header */}
        <h2 style={styles.logo}>LoanFlow</h2>
        <p style={styles.subtitle}>
          Welcome {isLogin ? "back" : "to"} your loan management platform
        </p>

        {/* Tabs */}
        <div style={styles.tabs}>
          <button
            style={{ ...styles.tab, ...(isLogin ? styles.activeTab : {}) }}
            onClick={() => setIsLogin(true)}
          >
            Login
          </button>
          <button
            style={{ ...styles.tab, ...(!isLogin ? styles.activeTab : {}) }}
            onClick={() => setIsLogin(false)}
          >
            Sign Up
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} style={styles.form}>
          <label style={styles.label}>Email</label>
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            style={styles.input}
          />

          <label style={styles.label}>Password</label>
          <input
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            style={styles.input}
          />

          {!isLogin && (
            <>
              <label style={styles.label}>Confirm Password</label>
              <input
                type="password"
                placeholder="Re-enter your password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
                style={styles.input}
              />
            </>
          )}

          <label style={styles.label}>Login as</label>
          <select
            value={role}
            onChange={(e) => setRole(e.target.value)}
            style={styles.select}
          >
            <option value="borrower">Borrower</option>
            <option value="lender">Lender</option>
          </select>

          <button type="submit" style={styles.button}>
            {isLogin ? "Login" : "Sign Up"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;

// ---------------- STYLES ----------------
const styles = {
  page: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    height: "100vh",
    backgroundColor: "#f8f9fb",
    fontFamily: "'Inter', sans-serif",
  },
  container: {
    backgroundColor: "#fff",
    padding: "40px 60px",
    borderRadius: "12px",
    boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
    width: "400px",
    textAlign: "center",
  },
  logo: {
    fontSize: "1.8rem",
    fontWeight: "700",
    marginBottom: "5px",
  },
  subtitle: {
    color: "#777",
    marginBottom: "25px",
  },
  tabs: {
    display: "flex",
    justifyContent: "center",
    marginBottom: "25px",
    backgroundColor: "#f3f3f5",
    borderRadius: "20px",
  },
  tab: {
    flex: 1,
    padding: "10px 0",
    border: "none",
    borderRadius: "20px",
    background: "none",
    fontWeight: "500",
    cursor: "pointer",
    transition: "0.2s",
  },
  activeTab: {
    backgroundColor: "#fff",
    boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
    fontWeight: "600",
  },
  form: {
    textAlign: "left",
    display: "flex",
    flexDirection: "column",
    gap: "12px",
  },
  label: {
    fontSize: "0.9rem",
    color: "#333",
    fontWeight: "500",
  },
  input: {
    padding: "10px",
    borderRadius: "6px",
    border: "1px solid #ddd",
    fontSize: "0.95rem",
  },
  select: {
    padding: "10px",
    borderRadius: "6px",
    border: "1px solid #ddd",
    fontSize: "0.95rem",
  },
  button: {
    backgroundColor: "#1a1a1a",
    color: "#fff",
    padding: "12px",
    borderRadius: "6px",
    border: "none",
    fontWeight: "500",
    cursor: "pointer",
    marginTop: "10px",
    fontSize: "1rem",
  },
};
