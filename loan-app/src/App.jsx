import React, { useState } from "react";
import Login from "./components/Login.jsx";
import BorrowerDashboard from "./components/BorrowerDashboard.jsx";
import LenderDashboard from "./components/LenderDashboard.jsx"; // ✅ Add this

const App = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [role, setRole] = useState("");

  const handleLoginSuccess = (userRole) => {
    setRole(userRole);
    setIsLoggedIn(true);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setRole("");
  };

  return (
    <div style={styles.appContainer}>
      {!isLoggedIn && (
        <Login
          onLoginSuccess={handleLoginSuccess}
          onSwitchToSignup={() => alert("Sign-up coming soon!")}
        />
      )}

      {isLoggedIn && role === "borrower" && (
        <BorrowerDashboard onLogout={handleLogout} />
      )}

      {isLoggedIn && role === "lender" && (
        <LenderDashboard onLogout={handleLogout} />
      )}
    </div>
  );
};

export default App;

const styles = {
  appContainer: {
    fontFamily: "'Inter', sans-serif",
    backgroundColor: "#f7f8fa",
    minHeight: "100vh",
  },
};
