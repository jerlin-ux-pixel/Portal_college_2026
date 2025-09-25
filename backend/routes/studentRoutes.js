const express = require("express");
const multer = require("multer");
const xlsx = require("xlsx");
const Student = require("../models/studentModel");

const router = express.Router();
const storage = multer.memoryStorage();
const upload = multer({ storage: storage });

// router.post("/upload-batch", upload.single("file"), async (req, res) => {
//   try {
//     if (!req.file) {
//       return res.status(400).json({ message: "No file uploaded" });
//     }

//     const workbook = xlsx.read(req.file.buffer, { type: "buffer" });
//     const sheetName = workbook.SheetNames[0];
//     const sheet = workbook.Sheets[sheetName];
//     let data = xlsx.utils.sheet_to_json(sheet);

//     const students = data.map((row) => ({
//       sno: row["S.No"],
//       registerNumber: row["Register Number"],
//       studentName: row["Student Name"],
//       gender: row["Gender"],
//       dh: row["D/H"],
//       I_SEM: row["I SEM"],
//       II_SEM: row["II SEM"],
//       I_YEAR: row["I YEAR"],
//       I_YEAR_GPA: row["I YEAR GPA"],
//       III_SEM: row["III SEM"],
//       IV_SEM: row["IV SEM"],
//       II_YEAR_ARREAR: row["II YEAR ARREAR"],
//       II_YEAR_GPA: row["II YEAR GPA"],
//       V_SEM: row["V SEM"],
//       VI_SEM: row["VI SEM"],
//       III_YEAR: row["III YEAR"],
//       VII_SEM: row["VII SEM"],
//       VIII_SEM: row["VIII SEM"],
//       IV_YEAR: row["IV YEAR"],
//       BACKLOG: row["BACKLOG"],
//     }));

//     await Student.insertMany(students, { ordered: false });

//     res.json({ message: "Students uploaded successfully", count: students.length });
//   } catch (error) {
//     console.error("Error uploading students:", error);
//     res.status(500).json({ message: "Error uploading students", error });
//   }
// });

// module.exports = router;  // ✅ important
router.post("/upload-batch", upload.single("file"), async (req, res) => {
  try {
    const batch = req.body.batch;  // batch comes from frontend
    if (!req.file || !batch) return res.status(400).json({ message: "File and batch required" });

    const workbook = xlsx.read(req.file.buffer, { type: "buffer" });
    const sheet = workbook.Sheets[workbook.SheetNames[0]];
    const data = xlsx.utils.sheet_to_json(sheet);

    const students = data.map(row => ({
      batch: req.body.batch,          // set batch here
      sno: row["S.No"],
      registerNumber: row["Register Number"],
      studentName: row["Student Name"],
      gender: row["Gender"],
      dh: row["D/H"],
      I_SEM: row["I SEM"],
      II_SEM: row["II SEM"],
      I_YEAR: row["I YEAR"],
      I_YEAR_GPA: row["I YEAR GPA"],
      III_SEM: row["III SEM"],
      IV_SEM: row["IV SEM"],
      II_YEAR_ARREAR: row["II YEAR ARREAR"],
      II_YEAR_GPA: row["II YEAR GPA"],
      V_SEM: row["V SEM"],
      VI_SEM: row["VI SEM"],
      III_YEAR: row["III YEAR"],
      VII_SEM: row["VII SEM"],
      VIII_SEM: row["VIII SEM"],
      IV_YEAR: row["IV YEAR"],
      BACKLOG: row["BACKLOG"],
    }));

    await Student.insertMany(students, { ordered: false });
    res.json({ message: "Students uploaded successfully", count: students.length });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error uploading students", error });
  }
});
// Fetch students by batch (and optionally dept/year/sec)
// GET students by batch
router.get("/by-batch", async (req, res) => {
  const batch = req.query.batch;
  if (!batch) return res.status(400).json({ message: "Batch is required" });

  try {
    const students = await Student.find({ batch }).sort({ sno: 1 });
    res.json(students);
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
});


module.exports = router;