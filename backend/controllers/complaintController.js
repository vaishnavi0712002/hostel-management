const Complaint = require("../models/complaint");

// STUDENT: RAISE COMPLAINT
exports.raiseComplaint = async (req, res) => {
  try {
    const { studentId, message } = req.body;

    const complaint = new Complaint({
      studentId,
      message
    });

    await complaint.save();
    res.json({ message: "Complaint submitted successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// ADMIN: VIEW ALL COMPLAINTS
exports.getAllComplaints = async (req, res) => {
  try {
    const complaints = await Complaint.find()
      .populate("studentId", "name email room");

    res.json(complaints);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};