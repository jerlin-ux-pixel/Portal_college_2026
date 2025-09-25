const mongoose = require("mongoose");

const FacultyRegistrationSchema = new mongoose.Schema({}, { strict: false });
// strict: false allows saving any dynamic fields from the form

module.exports = mongoose.model("FacultyRegistration", FacultyRegistrationSchema);
