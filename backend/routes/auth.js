const express = require("express");
const router = express.Router();
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/User");

router.post("/register", async (req, res) => {
  const { name, email, password, role } = req.body;

  const hashedPassword = await bcrypt.hash(password, 10);
  const user = new User({ name, email, password: hashedPassword, role });

  await user.save();
  res.json({ message: "User registered successfully" });
});

router.post("/login", async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email });

  if (!user || !(await bcrypt.compare(password, user.password))) {
    return res.status(401).json({ message: "Invalid credentials" });
  }

  const token = jwt.sign({ userId: user._id, role: user.role }, process.env.JWT_SECRET);
  res.json({
  token,
  role: user.role,
  name: user.name,
  email: user.email,
  assignedSubjects: user.assignedSubjects || []
});

});

router.post('/add-user', async (req, res) => {
  const { name, email, password, role, assignedSubjects } = req.body;

  const hashedPassword = await bcrypt.hash(password, 10);

  const newUser = new User({
    name,
    email,
    password: hashedPassword,
    role,
    assignedSubjects: role === 'faculty' ? assignedSubjects : []
  });
console.log('Received user:', req.body);

  await newUser.save();
  res.status(201).json({ message: 'User created' });
});

router.get("/faculty/by-subject", async (req, res) => {
  const { dept, year, sec, subjectCode } = req.query;

  try {
    const faculty = await User.findOne({
      role: "faculty",
      "assignedSubjects": {
        $elemMatch: {
          dept,
          year,
          sec,
          subjectCode
        }
      }
    });
    console.log('Received user:', req.query);

    if (!faculty) {
      return res.status(404).json({ message: "Faculty not found for the subject." });
    }
    const matchedSubject = faculty.assignedSubjects.find(
      s => s.dept === dept && s.year === year && s.sec === sec && s.subjectCode === subjectCode
    );

    return res.json({
      facultyName: faculty.name,
      facultyEmail: faculty.email,
      subjectName: matchedSubject?.subjectName || ""
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
});


module.exports = router;
