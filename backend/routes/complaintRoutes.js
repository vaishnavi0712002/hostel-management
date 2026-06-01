const express = require("express");
const router = express.Router();
const Complaint = require("../models/complaint");

// ADD COMPLAINT (STUDENT)
router.post("/add", async (req, res) => {
  try {
    const complaint = new Complaint(req.body);
    await complaint.save();
    res.json({ message: "Complaint submitted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET ALL COMPLAINTS (ADMIN)
router.get("/", async (req, res) => {
  const complaints = await Complaint.find();
  res.json(complaints);
});

module.exports = router;