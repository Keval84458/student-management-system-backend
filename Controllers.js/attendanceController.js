const Attendance = require("../Schemas/attendanceSchema");

const addAttendance = async (req, res) => {
    try {
        const {
            studentId,
            courseId,
            date,
            status,
            remarks
        } = req.body;

        if (!studentId || !courseId || !date || !status || !remarks) {
            return res.status(400).json({
                success: false,
                message: "studentId, courseId, date, status and remarks are required"
            });
        }

        const attendance = await Attendance.create({
            studentId,
            courseId,
            date,
            status,
            remarks
        });

        return res.status(201).json({
            success: true,
            message: "Attendance added successfully",
            data: attendance
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

module.exports = { addAttendance };