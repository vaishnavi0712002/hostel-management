const express = require("express");
const router = express.Router();
const roomController = require("../controllers/roomController");

// ADD ROOM
router.post("/add", roomController.addRoom);

// GET ALL ROOMS
router.get("/", roomController.getRooms);

// ASSIGN ROOM
router.post("/assign", roomController.assignRoom);

// DELETE ROOM
router.delete("/:id", roomController.deleteRoom);

module.exports = router;