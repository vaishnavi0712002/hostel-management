import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const StudentRegister = () => {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [success, setSuccess] = useState(false);

  const registerStudent = async () => {
    if (!name || !email || !password) {
      alert("All fields are required");
      return;
    }

    try {
      await axios.post("http://localhost:5000/api/students/register", {
        name,
        email,
        password,
      });

      setSuccess(true);
    } catch (err) {
      alert("Registration failed");
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h1 style={styles.heading}>Student Registration</h1>
        <p style={styles.subText}>
          Create your account to access hostel facilities
        </p>

        {!success ? (
          <>
            <input
              style={styles.input}
              type="text"
              placeholder="Full Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />

            <input
              style={styles.input}
              type="email"
              placeholder="Email Address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />

            <input
              style={styles.input}
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />

            <button style={styles.primaryBtn} onClick={registerStudent}>
              Register
            </button>
          </>
        ) : (
          <>
            <h3 style={styles.successText}>
              🎉 Registration Successful!
            </h3>

            <button
              style={styles.secondaryBtn}
              onClick={() => navigate("/student-login")}
            >
              Go to Student Login
            </button>
          </>
        )}
      </div>
    </div>
  );
};

const styles = {
  page: {
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "linear-gradient(to right, #667eea, #764ba2)",
  },
  card: {
    width: "420px",
    padding: "35px",
    borderRadius: "12px",
    background: "#fff",
    boxShadow: "0 15px 40px rgba(0,0,0,0.2)",
    textAlign: "center",
  },
  heading: {
    marginBottom: "10px",
  },
  subText: {
    color: "#666",
    marginBottom: "25px",
  },
  input: {
    width: "100%",
    padding: "12px",
    marginBottom: "15px",
    borderRadius: "6px",
    border: "1px solid #ccc",
    fontSize: "15px",
  },
  primaryBtn: {
    width: "100%",
    padding: "12px",
    background: "#667eea",
    color: "#fff",
    border: "none",
    borderRadius: "6px",
    fontSize: "16px",
    cursor: "pointer",
  },
  secondaryBtn: {
    width: "100%",
    padding: "12px",
    background: "#28a745",
    color: "#fff",
    border: "none",
    borderRadius: "6px",
    fontSize: "16px",
    cursor: "pointer",
    marginTop: "15px",
  },
  successText: {
    color: "#28a745",
    marginBottom: "20px",
  },
};

export default StudentRegister;