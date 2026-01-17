const express = require("express");
const router = express.Router();
const FacultyRegistration = require("../models/FacultyRegistration");
const Config = require("../models/Config"); // ✅ make sure this is imported
const multer = require("multer");
const storage = multer.memoryStorage(); // keep files in memory
const upload = multer({ storage });

// Save form response
// router.post("/faculty-form", async (req, res) => {
//   try {
//     const newEntry = new FacultyRegistration(req.body);
//     await newEntry.save();
//     res.status(201).json({ message: "Faculty form saved successfully" });
//   } catch (error) {
//     console.error(error);
//     res.status(500).json({ message: "Error saving form" });
//   }
// });
// Get all form responses
// router.get("/faculty-form", async (req, res) => {
//   try {
//     const entries = await FacultyRegistration.find();
//     res.json(entries);
//   } catch (error) {
//     console.error(error);
//     res.status(500).json({ message: "Error fetching form data" });
//   }
// });

// POST Faculty Registration with files
router.post(
  "/faculty-form",
  upload.fields([
    { name: "panFile", maxCount: 1 },
    { name: "signatureFile", maxCount: 1 }
  ]),
  async (req, res) => {
    try {
      console.log("👉 Received form-data:", req.body);
      console.log("👉 Received files:", req.files);

      const facultyData = { ...req.body };

      // Save file buffers as base64 (or upload to cloud later)
      if (req.files["panFile"]) {
        facultyData.panFile = req.files["panFile"][0].buffer.toString("base64");
      }
      if (req.files["signatureFile"]) {
        facultyData.signatureFile = req.files["signatureFile"][0].buffer.toString("base64");
      }

      const newEntry = new FacultyRegistration(facultyData);
      await newEntry.save();

      res.status(201).json({ message: "✅ Faculty registered successfully" });
    } catch (error) {
      console.error("❌ Error saving faculty:", error);
      res.status(500).json({ message: "Error saving form" });
    }
  }
);

// Get all Faculty
router.get("/faculty-form", async (req, res) => {
  try {
    const entries = await FacultyRegistration.find();
    res.json(entries);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error fetching form data" });
  }
});

module.exports = router;



router.post("/check-pre-internal", async (req, res) => {
  try {
    const { subjectDetails, frnOtp } = req.body;

    console.log("👉 Received request body:", req.body);

    // Split HOD FRN and Faculty FRN
    const [hodFrnInput, facultyFrn] = frnOtp.split("-");
    console.log("👉 HOD FRN input:", hodFrnInput);
    console.log("👉 Faculty FRN input:", facultyFrn);

    // Step 1: Validate HOD FRN
    const config = await Config.findOne({ key: "hodFrn" });
    console.log("👉 HOD FRN in DB:", config?.value);
    if (!config || config.value !== hodFrnInput) {
      console.log("❌ HOD FRN mismatch");
      return res.json({ valid: false, message: "Invalid HOD FRN" });
    }

    // Step 2: Validate Faculty FRN
    const faculty = await FacultyRegistration.findOne({ frn: facultyFrn });
    console.log("👉 Found faculty:", faculty);
    if (!faculty) {
      console.log("❌ Faculty FRN not found in DB");
      return res.json({ valid: false, message: "Faculty FRN not found" });
    }

    // ✅ Passed all checks (no subject assignment check)
    console.log("✅ HOD FRN and Faculty FRN valid. Returning success.");
    return res.json({ valid: true, faculty });

  } catch (error) {
    console.error("❌ Server error:", error);
    res.status(500).json({ message: "Server error" });
  }
});


module.exports = router;
