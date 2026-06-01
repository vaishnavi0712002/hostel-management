const mongoose = require("mongoose");

const studentSchema = new mongoose.Schema({
  name: String,
  email: String,
  password: String,
  room: {
    type: String,   // roomNumber like A101
    default: null
  }
});

module.exports = mongoose.model("Student", studentSchema);