const express = require("express");
const { addNewCourse, getAllCourses, getCourseById, updateCourseById, deleteCourseById } = require("../Controllers.js/coursesController");

const router = express.Router();

router.post("/addNewCourse", addNewCourse);
router.get("/getAllCourses", getAllCourses);
router.get("/getCourseById/:_id", getCourseById);
router.put("/updateCourseById/:_id", updateCourseById);
router.delete("/deleteCourseById/:_id", deleteCourseById);

module.exports = router;