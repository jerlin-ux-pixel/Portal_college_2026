const express = require("express");
const router = express.Router();
const FacultyRegistration = require("../models/FacultyRegistration");
const Config = require("../models/Config"); // ✅ make sure this is imported

// Save form response
router.post("/faculty-form", async (req, res) => {
  try {
    const newEntry = new FacultyRegistration(req.body);
    await newEntry.save();
    res.status(201).json({ message: "Faculty form saved successfully" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error saving form" });
  }
});
// Get all form responses
router.get("/faculty-form", async (req, res) => {
  try {
    const entries = await FacultyRegistration.find();
    res.json(entries);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error fetching form data" });
  }
});

// router.post("/check-pre-internal", async (req, res) => {
//   try {
//     const { subjectDetails, frnOtp } = req.body;

//     const frn = frnOtp.split("-")[0];

//     const faculty = await FacultyRegistration.findOne({
//       frn: frn
//     });

//     if (faculty) {
//       return res.json({ valid: true, faculty });
//     } else {
//       return res.json({ valid: false });
//     }
//   } catch (error) {
//     console.error(error);
//     res.status(500).json({ message: "Server error" });
//   }
// });

// router.post("/check-pre-internal", async (req, res) => {
//   try {
//     const { subjectDetails, frnOtp } = req.body;
//     const frn = frnOtp.split("-")[0];

//     console.log("👉 Received:", req.body);
//     console.log("👉 Searching for FRN:", frn);

//     const faculty = await FacultyRegistration.findOne({ frn: frn });
//     console.log("👉 Found:", faculty);

//     if (faculty) {
//       return res.json({ valid: true, faculty });
//     } else {
//       return res.json({ valid: false });
//     }
//   } catch (error) {
//     console.error(error);
//     res.status(500).json({ message: "Server error" });
//   }
// });



// router.post("/check-pre-internal", async (req, res) => {
//   try {
//     const { subjectDetails, frnOtp } = req.body;
//      console.log("👉 Received request body:", req.body); 
//     const [hodFrnInput, facultyFrn] = frnOtp.split("-");
//      console.log("👉 HOD FRN input:", hodFrnInput);
//     console.log("👉 Faculty FRN input:", facultyFrn);

   
//     // ✅ Step 1: Validate HOD FRN
//     const config = await Config.findOne({ key: "hodFrn" });
//     console.log("👉 HOD FRN in DB:", config?.value);
//     if (!config || config.value !== hodFrnInput) {
//       console.log("❌ HOD FRN mismatch");
//       return res.json({ valid: false, message: "Invalid HOD FRN" });
//     }

//     // ✅ Step 2: Validate Faculty FRN
//     const faculty = await FacultyRegistration.findOne({ frn: facultyFrn });
//      console.log("👉 Found faculty:", faculty);
//     if (!faculty) {
//        console.log("❌ Faculty FRN not found in DB");
//       return res.json({ valid: false, message: "Faculty FRN not found" });
//     }

   
//     const subjectCode = subjectDetails.split("_")[0];
//     console.log("👉 Extracted subject code:", subjectCode);
    
//     const match = faculty.assignedSubjects.find(
//       (s) => s.subjectCode === subjectCode
//     );

//     if (!match) {
//        console.log("❌ Faculty not assigned to this subject");
//       return res.json({ valid: false, message: "Faculty not assigned to this subject" });
//     }

//     // ✅ Passed all checks
//     console.log("✅ All validations passed. Returning success.");
//     return res.json({ valid: true, faculty, subject: match });

//   } catch (error) {
//      console.error("❌ Server error:", error);
//     res.status(500).json({ message: "Server error" });
//   }
// });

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
