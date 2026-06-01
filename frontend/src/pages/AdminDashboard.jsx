import React, { useState, useEffect } from "react";
import axios from "axios";

const AdminDashboard = () => {
  const [showRooms, setShowRooms] = useState(false);
  const [showAssign, setShowAssign] = useState(false);
  const [showComplaints, setShowComplaints] = useState(false);

  const [rooms, setRooms] = useState([]);
  const [students, setStudents] = useState([]);
  const [complaints, setComplaints] = useState([]);

  const [roomNumber, setRoomNumber] = useState("");
  const [selectedStudent, setSelectedStudent] = useState("");
  const [selectedRoom, setSelectedRoom] = useState("");

  const fetchRooms = async () => {
    const res = await axios.get("http://localhost:5000/api/rooms");
    setRooms(res.data);
  };

  const fetchStudents = async () => {
    const res = await axios.get("http://localhost:5000/api/students");
    setStudents(res.data);
  };

  const fetchComplaints = async () => {
    const res = await axios.get("http://localhost:5000/api/complaints");
    setComplaints(res.data);
  };

  useEffect(() => {
    fetchRooms();
    fetchComplaints();
  }, []);

  const addRoom = async () => {
    await axios.post("http://localhost:5000/api/rooms/add", {
      roomNumber
    });
    alert("Room added successfully");
    setRoomNumber("");
    fetchRooms();
  };

  const assignRoom = async () => {
    await axios.post("http://localhost:5000/api/rooms/assign", {
      studentId: selectedStudent,
      roomNumber: selectedRoom
    });

    alert("Room assigned successfully");

    fetchStudents(); // removes assigned student
    fetchRooms();    // removes occupied room

    setSelectedStudent("");
    setSelectedRoom("");
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.heading}>Admin Dashboard</h1>

      {/* ADD ROOM */}
      <div style={styles.card}>
        <h3>Add Room</h3>
        <input
          type="text"
          placeholder="Room Number"
          value={roomNumber}
          onChange={(e) => setRoomNumber(e.target.value)}
        />
        <br /><br />
        <button onClick={addRoom}>Add Room</button>
      </div>

      {/* VIEW ROOMS */}
      <div style={styles.card}>
        <button onClick={() => setShowRooms(!showRooms)}>
          View Rooms & Availability
        </button>

        {showRooms && (
          <div>
            {rooms.map((room) => (
              <p key={room._id}>
                Room {room.roomNumber} —{" "}
                {room.occupied ? "Occupied" : "Available"}
              </p>
            ))}
          </div>
        )}
      </div>

      {/* ASSIGN ROOM */}
      <div style={styles.card}>
        <button
          onClick={() => {
            setShowAssign(!showAssign);
            fetchStudents();
          }}
        >
          Assign Room to Student
        </button>

        {showAssign && (
          <div>
            <select
              value={selectedStudent}
              onChange={(e) => setSelectedStudent(e.target.value)}
            >
              <option value="">Select Student</option>
              {students
                .filter((s) => !s.room)
                .map((s) => (
                  <option key={s._id} value={s._id}>
                    {s.name}
                  </option>
                ))}
            </select>

            <br /><br />

            <select
              value={selectedRoom}
              onChange={(e) => setSelectedRoom(e.target.value)}
            >
              <option value="">Select Room</option>
              {rooms
                .filter((r) => !r.occupied)
                .map((r) => (
                  <option key={r._id} value={r.roomNumber}>
                    {r.roomNumber}
                  </option>
                ))}
            </select>

            <br /><br />
            <button onClick={assignRoom}>Assign</button>
          </div>
        )}
      </div>

      {/* VIEW COMPLAINTS */}
      <div style={styles.card}>
        <button onClick={() => setShowComplaints(!showComplaints)}>
          View Complaints
        </button>

        {showComplaints && (
          <div>
            {complaints.length === 0 ? (
          <p>No complaints yet</p>
        ) : (
          complaints.map((c) => (
            <div key={c._id} style={styles.complaintBox}>
              <p><b>Student:</b> {c.studentName}</p>
              <p><b>Complaint:</b> {c.message}</p>
              <p style={{ fontSize: "12px", color: "#666" }}>
                {new Date(c.createdAt).toLocaleString()}
              </p>
            </div>
          ))
        )}
          </div>
        )}
      </div>
    </div>
  );
};

const styles = {
  container: {
    padding: "30px",
    maxWidth: "900px",
    margin: "auto",
  },
  heading: {
    textAlign: "center",
    marginBottom: "30px",
  },
  card: {
    padding: "20px",
    marginBottom: "20px",
    borderRadius: "10px",
    boxShadow: "0 0 10px rgba(0,0,0,0.1)",
  },
  complaintBox: {
    background: "#f9f9f9",
    padding: "10px",
    marginBottom: "10px",
    borderRadius: "5px",
  },
};

export default AdminDashboard;