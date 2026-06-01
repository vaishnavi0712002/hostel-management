import React from "react";
import { useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate();

  return (
    <div
      style={{
        height: "100vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#f5f7fa",
      }}
    >
      <h1 style={{ fontSize: "36px", marginBottom: "40px" }}>
        Welcome to Hostel Management System
      </h1>

      <div style={{ display: "flex", gap: "20px" }}>
        <button
          onClick={() => navigate("/admin-login")}
          style={buttonStyle}
        >
          Admin Login
        </button>

        <button
          onClick={() => navigate("/student-login")}
          style={buttonStyle}
        >
          Student Login
        </button>

        <button
          onClick={() => navigate("/student-register")}
          style={buttonStyle}
        >
          Student Register
        </button>
      </div>
    </div>
  );
}

const buttonStyle = {
  padding: "15px 25px",
  fontSize: "16px",
  cursor: "pointer",
  border: "none",
  borderRadius: "6px",
  backgroundColor: "#007bff",
  color: "white",
};

export default Home;