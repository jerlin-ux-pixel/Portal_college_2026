const mongoose = require("mongoose");

const UserSchema = new mongoose.Schema({
  name: String,
  email: { type: String, unique: true },
  password: String,
  role: { type: String, enum: ["admin", "faculty", "incharge"] },
    assignedSubjects: [
    {
      dept: String,
      year: String,
      sec: String,
      subjectCode: String,
      subjectName: String,
    }
  ]
});

module.exports = mongoose.model("User", UserSchema);
