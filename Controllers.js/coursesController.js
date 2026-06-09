const Course = require("../Schemas/coursesSchema");

const addNewCourse = async (req, res) => {
    try {
        const { courseName, courseCode, description, duration, fees, instructor } = req.body;

        if (!courseName || !courseCode || !description || !duration || !fees || !instructor) {
            return res.json({
                status: 400,
                success: false,
                message: "All fields are required"
            })
        }

        const existingCourse = await Course.findOne({ courseCode });

        if (existingCourse) {
            return res.json({
                status: 400,
                success: false,
                message: "Course already exists"
            })
        }

        const course = await Course.create({
            courseName,
            courseCode,
            description,
            duration,
            fees,
            instructor
        });

        return res.json({
            status: 201,
            success: true,
            message: "Course added successfully"
        })
    }
    catch (error) {
        return res.json({
            status: 500,
            success: false,
            message: error.message
        })
    }
};

const getAllCourses = async (req, res) => {
    try {
        const courses = await Course.find();
        return res.json({
            status: 200,
            success: true,
            length: courses.length,
            data: courses
        })
    } catch (error) {
        return res.json({
            status: 500,
            success: false,
            message: error.message
        })
    }
};

const getCourseById = async (req, res) => {
    try {
        const { _id } = req.params;
        const course = await Course.findById(_id);
        return res.json({
            status: 200,
            success: true,
            data: course
        })
    } catch (error) {
        return res.json({
            status: 500,
            success: false,
            message: error.message
        })
    }
};

const updateCourseById = async (req, res) => {
    try {
        const { _id } = req.params;

        const course = await Course.findByIdAndUpdate(
            _id,
            req.body,
            {
                new: true,
                runValidators: true
            }
        );

        if (!course) {
            return res.status(404).json({
                success: false,
                message: "Course not found"
            });
        }

        return res.status(200).json({
            success: true,
            message: "Course updated successfully",
            data: course
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

const deleteCourseById = async (req, res) => {
    try {
        const { _id } = req.params;
        await Course.findByIdAndDelete(_id);
        return res.json({
            status: 200,
            success: true,
            message: "Course deleted successfully"
        })
    } catch (error) {
        return res.json({
            status: 500,
            success: false,
            message: error.message
        })
    }
};

module.exports = { addNewCourse, getAllCourses, getCourseById, updateCourseById, deleteCourseById };