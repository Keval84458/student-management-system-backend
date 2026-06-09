const mongoose = require("mongoose");

const courseSchema = new mongoose.Schema(
    {
        courseName: {
            type: String,
            required: true,
        },
        courseCode: {
            type: String,
            required: true,
            unique: true,
        },
        description: {
            type: String,
        },
        duration: {
            type: String,
        },
        fees: {
            type: Number,
        },
        instructor: {
            type: String,
        },
    },
    {
        timestamps: true,
    }
);

module.exports = mongoose.model("Course", courseSchema);