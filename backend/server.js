
const express = require("express");
const connectDB = require("./config/db");
const authRoutes = require("./routes/auth");
const facultyFormRoutes = require("./routes/facultyForm");
const studentRoutes = require("./routes/studentRoutes");  
const configRoutes = require("./routes/config");
// const studentSelfRoutes = require("./routes/studentSelfRoutes");
// const studentSelfRoutes = require("./routes/studentSelfRoutes");
const studentSelfRoutes = require("./routes/studentSelfRoutes");


const cors = require("cors");
require("dotenv").config();

const app = express();
connectDB();

app.use(cors());
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true, limit: "10mb" }));

app.use("/api/student-self", studentSelfRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/faculty", facultyFormRoutes);
app.use("/api/students", studentRoutes);  
app.use("/api/config", configRoutes);
// app.use("/api/student-self", studentSelfRoutes);


const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server started on port ${PORT}`));
