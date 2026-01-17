const mongoose = require("mongoose");

// const FacultyRegistrationSchema = new mongoose.Schema({}, { strict: false });
const FacultyRegistrationSchema = new mongoose.Schema({
  frn: String,
  name: String,
  email: String,
  designation: String,
  department: String,
  collegeName: String,
  collegeAddress: String,
  officialEmail: String,
  altEmail: String,
  mobile: String,
  whatsapp: String,
  altMobile: String,
  aadhaar: String,
  pan: String,
  bankAccount: String,
  bankName: String,
  bankBranch: String,
  ifsc: String,
  panFile: String,       // Base64 string
  signatureFile: String, // Base64 string
}, { timestamps: true });

// strict: false allows saving any dynamic fields from the form

module.exports = mongoose.model("FacultyRegistration", FacultyRegistrationSchema);
