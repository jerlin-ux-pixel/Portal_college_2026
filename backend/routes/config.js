const express = require("express");
const router = express.Router();
// const Config = require("../models/Config");
const Config = require("../models/Config.js");


router.post("/set-hod", async (req, res) => {
  const { hodFrn } = req.body;
  if (!hodFrn) return res.status(400).json({ message: "HOD FRN required" });

  const updated = await Config.findOneAndUpdate(
    { key: "hodFrn" },
    { value: hodFrn },
    { new: true, upsert: true }
  );

  res.json({ message: "HOD FRN set successfully", hodFrn: updated.value });
});

router.get("/get-hod", async (req, res) => {
  const config = await Config.findOne({ key: "hodFrn" });
  res.json({ hodFrn: config ? config.value : null });
});

module.exports = router;
