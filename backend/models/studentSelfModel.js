// const mongoose = require("mongoose");

// const StudentSelfSchema = new mongoose.Schema({
//   registerNumber: { type: String, unique: true },
//   studentName: String,
//   gender: String,
//   dob: String,
//   dept: String,
//   sec: String,
//   address: String,
//   dh: String,
//   batch: String,
//   currentYear: { type: String, default: "I" },
//   createdAt: { type: Date, default: Date.now }
// });

// module.exports = mongoose.model("StudentSelf", StudentSelfSchema);

const mongoose = require("mongoose");

const StudentSelfSchema = new mongoose.Schema({
  registerNumber: { type: String, unique: true },
  studentName: String,
  gender: String,
  dob: String,
  dept: String,
  sec: String,
  address: String,
  dh: String,
  batch: String,
  currentYear: { type: String, default: "I" },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("StudentSelf", StudentSelfSchema);
