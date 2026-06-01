import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const StudentDashboard = () => {
  const navigate = useNavigate();
  const student = JSON.parse(localStorage.getItem("studentData"));

  const [showComplaint, setShowComplaint] = useState(false);
  const [complaintText, setComplaintText] = useState("");

  const submitComplaint = async () => {
  try {
    await axios.post("http://localhost:5000/api/complaints/add", {
    studentName: student.name,
    studentEmail: student.email,
    roomNumber: student.room || "Not Assigned",
    message: complaintText
  });

    alert("Complaint submitted successfully");
    setComplaintText("");
  } catch (error) {
    console.error(error);
    alert("Error submitting complaint");
  }
};

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h2>Student Dashboard</h2>

        <div style={styles.info}>
          <p><b>Name:</b> {student?.name}</p>
          <p><b>Email:</b> {student?.email}</p>
          <p><b>Room Number:</b> {student?.room || "Not Assigned"}</p>
        </div>

        {/* RAISE COMPLAINT */}
        <button
          style={styles.secondaryBtn}
          onClick={() => setShowComplaint(!showComplaint)}
        >
          Raise Complaint
        </button>

        {showComplaint && (
          <div style={styles.complaintBox}>
            <textarea
              placeholder="Type your complaint here..."
              value={complaintText}
              onChange={(e) => setComplaintText(e.target.value)}
              style={styles.textarea}
            />
            <button style={styles.submitBtn} onClick={submitComplaint}>
              Submit Complaint
            </button>
          </div>
        )}

        <button
          style={styles.homeBtn}
          onClick={() => navigate("/")}
        >
          Go to Home Page
        </button>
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
    background: "#eef2f5",
  },
  card: {
    width: "450px",
    padding: "30px",
    borderRadius: "12px",
    background: "#fff",
    boxShadow: "0 10px 25px rgba(0,0,0,0.1)",
    textAlign: "center",
  },
  info: {
    margin: "20px 0",
    textAlign: "left",
  },
  secondaryBtn: {
    width: "100%",
    padding: "10px",
    marginTop: "10px",
    background: "#ffc107",
    border: "none",
    borderRadius: "6px",
    fontWeight: "bold",
    cursor: "pointer",
  },
  complaintBox: {
    marginTop: "15px",
    textAlign: "left",
  },
  textarea: {
    width: "100%",
    height: "80px",
    padding: "10px",
    borderRadius: "6px",
    border: "1px solid #ccc",
  },
  submitBtn: {
    marginTop: "10px",
    width: "100%",
    padding: "8px",
    background: "#dc3545",
    color: "#fff",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    fontWeight: "bold",
  },
  homeBtn: {
    marginTop: "20px",
    padding: "10px",
    background: "#28a745",
    color: "#fff",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    fontWeight: "bold",
    width: "100%",
  },
};

export default StudentDashboard;