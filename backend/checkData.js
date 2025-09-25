const mongoose = require("mongoose");
const FacultyRegistration = require("./models/FacultyRegistration");

async function run() {
  try {
    await mongoose.connect("mongodb://localhost:27017/edu_predictive");
    console.log("✅ Connected to MongoDB");

    const data = await FacultyRegistration.find();
    console.log("📄 Faculty Registrations:", data);

    mongoose.disconnect();
  } catch (err) {
    console.error("❌ Error:", err);
  }
}

run();
