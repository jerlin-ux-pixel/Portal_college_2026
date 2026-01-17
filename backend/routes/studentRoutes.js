const express = require("express");
const multer = require("multer");
const xlsx = require("xlsx");
const Student = require("../models/studentModel");

const router = express.Router();
const storage = multer.memoryStorage();
const upload = multer({ storage: storage });
console.log(">>> studentRoutes.js loaded");

router.post("/upload-batch", upload.single("file"), async (req, res) => {
  try {
    console.log(">>> /upload-batch called, batch:", req.body.batch);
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
    console.log(`>>> inserted ${students.length} students`); // DEBUG
    res.json({ message: "Students uploaded successfully", count: students.length });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error uploading students", error });
  }
});
// Fetch students by batch (and optionally dept/year/sec)
// GET students by batch
// router.get("/by-batch", async (req, res) => {
//   const batch = req.query.batch;
//   console.log(">>> /by-batch called, batch:", batch); // DEBUG
//   if (!batch) return res.status(400).json({ message: "Batch is required" });

//   try {
//     const students = await Student.find({ batch }).sort({ sno: 1 });
//     console.log(`>>> found ${students.length} students for batch ${batch}`); // DEB
//     res.json(students);
//   } catch (err) {
//     console.error("by-batch error:", err);
//     res.status(500).json({ message: "Server error", error: err.message });
//   }
// });
// Example: get students of a batch, sorted by registerNumber (ascending)
router.get("/by-batch/:batch", async (req, res) => {
  try {
    const students = await Student.find({ batch: req.params.batch })
      .sort({ registerNumber: 1 });  // 1 = ascending, -1 = descending
    res.json(students);
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
});


// Add a single student
// router.post("/add", async (req, res) => {
//   try {
//     console.log(">>> /add called, body:", req.body);
//     const newStudent = new Student({
//       batch: req.body.batch,
//       sno: req.body.sno,
//       registerNumber: req.body.registerNumber,
//       studentName: req.body.studentName,
//       gender: req.body.gender,
//       I_SEM: req.body.I_SEM,
//       II_SEM: req.body.II_SEM,
//       III_SEM: req.body.III_SEM,
//       IV_SEM: req.body.IV_SEM,
//       I_YEAR: req.body.I_YEAR,
//       II_YEAR_ARREAR: req.body.II_YEAR_ARREAR,
//       BACKLOG: req.body.BACKLOG,
//       // add other fields if needed
//     });

//     await newStudent.save();
//     console.log(">>> added student:", newStudent.registerNumber); // DEBUG
//     res.status(201).json({ message: "Student added successfully", student: newStudent });
//   } catch (err) {
//     console.error("Add error:", err);
//     res.status(500).json({ message: "Error adding student", error: err.message });
//   }
// });
router.post("/add", async (req, res) => {
  try {
    console.log(">>> /add called, body:", req.body);

    const newStudent = new Student({
      batch: req.body.batch,
      sno: req.body.sno,
      registerNumber: req.body.registerNumber,
      studentName: req.body.studentName,
      gender: req.body.gender,
      I_SEM: req.body.I_SEM,
      II_SEM: req.body.II_SEM,
      III_SEM: req.body.III_SEM,
      IV_SEM: req.body.IV_SEM,
      I_YEAR: req.body.I_YEAR,
      II_YEAR_ARREAR: req.body.II_YEAR_ARREAR,
      BACKLOG: req.body.BACKLOG,
    });

    await newStudent.save();
    console.log(">>> added student:", newStudent.registerNumber);

    // Fetch the full batch again, sorted
    const students = await Student.find({ batch: req.body.batch })
      .sort({ registerNumber: 1 }); // ascending order

    res.status(201).json({ 
      message: "Student added successfully", 
      students   // send sorted list
    });

  } catch (err) {
    console.error("Add error:", err);
    res.status(500).json({ message: "Error adding student", error: err.message });
  }
});


// Delete students by batch
// Delete a single student by batch + registerNumber
// Delete a single student by batch + registerNumber
router.delete("/delete/:batch/:registerNumber", async (req, res) => {
  try {
     console.log(">>> DELETE called, params:", req.params); // DEBUG
    const { batch, registerNumber } = req.params;
    const result = await Student.findOneAndDelete({ batch, registerNumber });

    if (!result) {
      console.log(`>>> Student not found: ${batch}, ${registerNumber}`); // DEBUG
      return res.status(404).json({ message: "Student not found" });
    }
    console.log(`>>> Deleted student: ${registerNumber} from batch ${batch}`); // DEBUG
    res.json({ message: `Deleted student ${registerNumber} from batch ${batch}` });
  } catch (err) {
    console.error("Delete error:", err);
    res.status(500).json({ message: "Error deleting student", error: err.message });
  }
});

// Promote students from one year to another

// router.post("/submit", async (req, res) => {
//   try {
//     const { registerNumber, studentName, gender, dob, dept, sec, address, dh, batch } = req.body;

//     // Prevent duplicate submissions by the same register number
//     const existing = await Student.findOne({ registerNumber });
//     if (existing) {
//       return res.status(400).json({ message: "You have already submitted your details." });
//     }

//     const newStudent = new Student({
//       registerNumber,
//       studentName,
//       gender,
//       dob,
//       dept,
//       sec,
//       address,
//       dh,
//       batch,
//       currentYear: "I" // first-year default
//     });

//     await newStudent.save();
//     res.status(201).json({ message: "Details submitted successfully!" });
//   } catch (err) {
//     console.error("Submit error:", err);
//     res.status(500).json({ message: "Error submitting details", error: err.message });
//   }
// });

module.exports = router;