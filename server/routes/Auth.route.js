const router = require("express").Router();
const Students = require("../models/student.model");
const bcrypt = require("bcrypt");

router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res
        .status(400)
        .json({ message: "Email and password are required", type: "error" });
    }

    const student = await Students.findOne({ email });
    if (!student) {
      return res
        .status(404)
        .json({ message: "Student not found", type: "error" });
    }
    const isMatch = await bcrypt.compare(password, student.password);

    const data = await Students.findOne({ email }).select("-password");
    if (!isMatch) {
      return res
        .status(401)
        .json({ message: "Invalid password", type: "error" });
    }

    return res.json({ message: "Login successful", student: data, type: "success" });
  } catch (error) {
    console.error("Error during login:", error);
    res.status(500).json({ message: "Internal server error", type: "error" });
  }
});

router.post("/register", async (req, res) => {
  try {
    const { username, email, password, rollNo, branch, role } = req.body;

    if (!username || !email || !password || !rollNo || !branch) {
      return res
        .status(400)
        .json({ message: "All fields are required !", type: "error" });
    }
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
if(!emailRegex.t)
    if(password.length < 8) {
      return res
        .status(400)
        .json({ message: "Password must be at least 8 characters long", type: "error" });
    }

    const existingStudent = await Students.findOne({ email });
    const existingRollNo = await Students.findOne({ rollNo });
    if (existingRollNo) {
      return res
        .status(409)
        .json({ message: "This roll number is already registered !", type: "error" });
    }
    if (existingStudent) {
      return res
        .status(409)
        .json({ message: "This email is already registered !", type: "error" });
    }
    const hashedPassword = await bcrypt.hash(password, 10);

    const newStudent = new Students({
      username,
      email,
      password: hashedPassword,
      rollNo,
      branch,
      role: role || "student"
    });

    await newStudent.save();
    const student = await Students.findOne({ email }).select("-password");

    return res.json({ message: "You have been registered successfully as a student !", student, type: "success" });
  } catch (error) {
    console.error("Error during registration:", error);
    res.status(500).json({ message: "Internal server error", type: "error" });
  }
});

module.exports = router;