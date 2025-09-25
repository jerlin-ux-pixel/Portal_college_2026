const mongoose = require("mongoose");

const facultySchema = new mongoose.Schema({
  name: { type: String, required: true }, // Name of Faculty
  email: { type: String, required: true }, // Personal Email
  officialEmail: { type: String },
  alternateEmail: { type: String },

  mobile: { type: String, required: true }, // Mobile Number
  whatsappMobile: { type: String },
  alternateMobile: { type: String },

  aadhaarNumber: { type: String, required: true },
  frn: { type: String }, // Faculty Registration Number
  panNumber: { type: String, required: true },
  panUpload: { type: String },

  designation: { type: String },
  department: { type: String },
  collegeName: { type: String, required: true },
  collegeAddress: { type: String },

  bankAccountNumber: { type: String, required: true },
  bankName: { type: String },
  bankBranch: { type: String },
  ifscCode: { type: String },

  signature: { type: String },
  timestamp: { type: String },
});

module.exports = mongoose.model("Faculty", facultySchema);
