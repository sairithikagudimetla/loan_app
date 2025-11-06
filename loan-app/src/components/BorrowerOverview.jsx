import React from "react";

const BorrowerOverview = () => {
  return (
    <div style={styles.card}>
      <h3>Overview</h3>
      <p>Welcome to your loan management dashboard.</p>
    </div>
  );
};

export default BorrowerOverview;

const styles = {
  card: {
    backgroundColor: "#fff",
    padding: "30px",
    borderRadius: "10px",
    boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
  },
};
