const Room = require("../models/room");

// ADD ROOM
exports.addRoom = async (req, res) => {
  try {
    const { roomNumber } = req.body;

    const room = new Room({ roomNumber });
    await room.save();

    res.json({ message: "Room added successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// GET ALL ROOMS
exports.getRooms = async (req, res) => {
  const rooms = await Room.find();
  res.json(rooms);
};

// DELETE ROOM
exports.deleteRoom = async (req, res) => {
  await Room.findByIdAndDelete(req.params.id);
  res.json({ message: "Room deleted" });
};

const Student = require("../models/student");

// ASSIGN ROOM TO STUDENT (WITH CHECK)
exports.assignRoom = async (req, res) => {
  try {
    const { studentId, roomNumber } = req.body;

    // check room exists
    const room = await Room.findOne({ roomNumber });

    if (!room) {
      return res.status(404).json({ message: "Room not found" });
    }

    // check if already occupied
    if (room.occupied) {
      return res.status(400).json({ message: "Room already occupied" });
    }

    // assign room to student
    await Student.findByIdAndUpdate(studentId, {
      room: roomNumber
    });

    // mark room occupied
    room.occupied = true;
    await room.save();

    res.json({ message: "Room assigned successfully" });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};