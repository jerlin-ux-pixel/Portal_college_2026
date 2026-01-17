// const express = require("express");
// const Student = require("../models/studentModel");

// const router = express.Router();
// router.get("/test", (req, res) => {
//   res.send("Student self route works!");
// });

// // Student submits their own info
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

// module.exports = router;
const express = require("express");
const StudentSelf = require("../models/studentSelfModel"); // NEW

const router = express.Router();

// Student submits their own info
router.post("/submit", async (req, res) => {
  try {
    const { registerNumber, studentName, gender, dob, dept, sec, address, dh, batch } = req.body;

    const existing = await StudentSelf.findOne({ registerNumber });
    if (existing) {
      return res.status(400).json({ message: "You have already submitted your details." });
    }

    const newStudent = new StudentSelf({
      registerNumber,
      studentName,
      gender,
      dob,
      dept,
      sec,
      address,
      dh,
      batch
    });

    await newStudent.save();
    res.status(201).json({ message: "Details submitted successfully!" });
  } catch (err) {
    console.error("Submit error:", err);
    res.status(500).json({ message: "Error submitting details", error: err.message });
  }
});

// ✅ Promote students in StudentSelf collection
router.post("/promote", async (req, res) => {
  try {
    const { batch, fromYear, toYear } = req.body;

    if (!batch || !fromYear || !toYear) {
      return res.status(400).json({ message: "Batch, fromYear, and toYear are required" });
    }

    if (fromYear === toYear) {
      return res.status(400).json({ message: "From Year and To Year cannot be the same" });
    }

    const result = await StudentSelf.updateMany(
      { batch, currentYear: fromYear },
      { $set: { currentYear: toYear } }
    );

    res.json({
      message: `✅ ${result.modifiedCount} students promoted from ${fromYear} → ${toYear} in batch ${batch}`
    });
  } catch (err) {
    console.error("Promotion error:", err);
    res.status(500).json({ message: "Error promoting students", error: err.message });
  }
});

router.get("/check", (req, res) => {
  res.send("StudentSelf promote route working!");
});


module.exports = router;
