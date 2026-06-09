const express = require("express");
const { addAttendance } = require("../Controllers.js/attendanceController");

const router = express.Router();

router.post("/addAttendance", addAttendance);

module.exports = router;