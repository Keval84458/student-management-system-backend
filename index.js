const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const studentRouter = require("./Routes/students");
const userRouter = require("./Routes/user");
const courseRouter = require("./Routes/courses");
const attendanceRouter = require("./Routes/attendance");
const connectDB = require("./connection");

dotenv.config();
connectDB();

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api", studentRouter);
app.use("/api/auth", userRouter);
app.use("/api/course", courseRouter);
app.use("/api/attendance", attendanceRouter);

app.listen(process.env.PORT, () => {
    console.log(`Server running on port ${process.env.PORT}`);
});