const express = require("express");
const router = express.Router();
const Student = require("../models/student");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

// REGISTER
router.post("/register", async (req, res) => {
  const { name, email, password } = req.body;
  const hashedPassword = await bcrypt.hash(password, 10);

  const student = new Student({
    name,
    email,
    password: hashedPassword
  });

  await student.save();
  res.json({ message: "Student registered" });
});

// LOGIN
router.post("/login", async (req, res) => {
  const { email, password } = req.body;

  const student = await Student.findOne({ email });
  if (!student) return res.status(400).json({ message: "Invalid credentials" });

  const isMatch = await bcrypt.compare(password, student.password);
  if (!isMatch) return res.status(400).json({ message: "Invalid credentials" });

  const token = jwt.sign(
    { id: student._id },
    "secretkey",
    { expiresIn: "1d" }
  );

  res.json({ token, student });
});

// ✅ GET ALL STUDENTS (ADMIN USE)
router.get("/", async (req, res) => {
  const students = await Student.find({});
  res.json(students);
});

// GET SINGLE STUDENT
router.get("/:id", async (req, res) => {
  const student = await Student.findById(req.params.id);
  res.json(student);
});

module.exports = router;