const mongoose = require("mongoose");
const StudentDetails = require("../Schemas/studentsSchema");
const coursesSchema = require("../Schemas/coursesSchema");


const addNewStudent = async (req, res) => {
    try {
        const {
            name,
            email,
            phone,
            age,
            gender,
            address,
            course,
            duration,
            rollNumber,
            status
        } = req.body;

        if (!mongoose.Types.ObjectId.isValid(course)) {
            return res.status(400).json({
                success: false,
                message: "Invalid course ID"
            });
        }

        const courseExists = await coursesSchema.findById(course);

        if (!courseExists) {
            return res.status(404).json({
                success: false,
                message: "Course not found"
            });
        }

        const student = await StudentDetails.create({
            name,
            email,
            phone,
            age,
            gender,
            address,
            course,
            duration,
            rollNumber,
            status
        });

        return res.status(201).json({
            success: true,
            message: "Student added successfully",
            data: student
        });

    } catch (error) {
        console.error(error);

        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

const getAllStudents = async (req, res) => {
    try {
        const response = await StudentDetails.find();
        return res.status(200).json({ message: "Students fetched successfully", length: response.length, data: response });
    } catch (err) {
        return res.status(500).json({ message: "Internal server error", error: err });
    }
}

const getStudentById = async (req, res) => {
    const { _id } = req.params;
    try {
        const response = await StudentDetails.findById(_id);
        return res.status(200).json({ message: "Student fetched successfully", data: response });
    } catch (err) {
        return res.status(500).json({ message: "Internal server error", error: err });
    }
}

const updateStudentById = async (req, res) => {
    const { _id } = req.params;
    const { name, email, phone, age, gender, address, course, duration, rollNumber, status } = req.body;
    try {
        const response = await StudentDetails.findByIdAndUpdate(_id, {
            name,
            email,
            phone,
            age,
            gender,
            address,
            course,
            duration,
            rollNumber,
            status
        });

        return res.status(200).json({ message: "Student updated successfully", data: response });
    } catch (err) {
        return res.status(500).json({ message: "Internal server error", error: err });
    }
}

const deleteStudentById = async (req, res) => {
    const { _id } = req.params;
    try {
        const response = await StudentDetails.findByIdAndDelete(_id);
        return res.status(200).json({ message: "Student deleted successfully", length: response.length, data: response });
    } catch (err) {
        return res.status(500).json({ message: "Internal server error", error: err });
    }
}

module.exports = { addNewStudent, getAllStudents, updateStudentById, deleteStudentById, getStudentById }