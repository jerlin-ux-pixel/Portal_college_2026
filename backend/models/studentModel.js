// const mongoose = require("mongoose");

// const StudentSchema = new mongoose.Schema({
//   batch: String,
//   sno: Number,
//   registerNumber: { type: String, unique: true },
//   studentName: String,
//   gender: String,
//   dh: String, // D/H

//   I_SEM: Number,
//   II_SEM: Number,
//   I_YEAR: Number,
//   I_YEAR_GPA: Number,

//   III_SEM: Number,
//   IV_SEM: Number,
//   II_YEAR_ARREAR: Number,
//   II_YEAR_GPA: Number,

//   V_SEM: Number,
//   VI_SEM: Number,
//   III_YEAR: Number,

//   VII_SEM: Number,
//   VIII_SEM: Number,
//   IV_YEAR: Number,

//   BACKLOG: Number,
// });

// module.exports = mongoose.model("Student", StudentSchema);
const mongoose = require("mongoose");

const StudentSchema = new mongoose.Schema({
  batch: String,          // ✅ add this line
  sno: Number,
  registerNumber: { type: String, unique: true },
  studentName: String,
  gender: String,
  dh: String,
  I_SEM: Number,
  II_SEM: Number,
  I_YEAR: Number,
  I_YEAR_GPA: Number,
  III_SEM: Number,
  IV_SEM: Number,
  II_YEAR_ARREAR: Number,
  II_YEAR_GPA: Number,
  V_SEM: Number,
  VI_SEM: Number,
  III_YEAR: Number,
  VII_SEM: Number,
  VIII_SEM: Number,
  IV_YEAR: Number,
  BACKLOG: Number,
  
});

module.exports = mongoose.model("Student", StudentSchema);
