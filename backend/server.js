const complaintRoutes = require("./routes/complaintRoutes");
const adminRoutes = require("./routes/adminRoutes");
const studentRoutes = require("./routes/studentRoutes");
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();
const roomRoutes = require("./routes/roomRoutes");

const app = express();

// middleware
app.use(express.json());
app.use(cors());
app.use("/api/students", studentRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/rooms", roomRoutes);
app.use("/api/complaints", complaintRoutes);
// test route
app.get("/", (req, res) => {
  res.send("Hostel Management Backend Running");
});

// connect DB
mongoose.connect("mongodb://127.0.0.1:27017/hostelDB")
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log(err));

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});