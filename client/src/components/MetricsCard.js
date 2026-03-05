import React from "react";

function MetricsCard({ title, value }) {
  return (
    <div style={cardStyle}>
      <h3>{title}</h3>
      <h2>{value}</h2>
    </div>
  );
}

const cardStyle = {
  background: "white",
  color: "black",
  padding: "20px",
  borderRadius: "10px",
  width: "200px",
  textAlign: "center",
  boxShadow: "0 4px 10px rgba(0,0,0,0.2)"
};

export default MetricsCard;