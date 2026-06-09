const express = require("express");
const {
    addNewStudent,
    getAllStudents,
    updateStudentById,
    deleteStudentById,
    getStudentById
} = require("../Controllers.js/studentsController");

const router = express.Router();

router.post("/addNewStudent", addNewStudent);
router.get("/getAllStudents", getAllStudents);
router.put("/updateStudentById/:_id", updateStudentById);
router.delete("/deleteStudentById/:_id", deleteStudentById);
router.get("/getStudentById/:_id", getStudentById);

module.exports = router;
