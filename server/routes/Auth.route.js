const router = require("express").Router();
const Students = require("../models/student.model");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

router.post("/login", async (req, res) => {
  try {
    const email =
      typeof req.body.email === "string"
        ? req.body.email.trim().toLowerCase()
        : "";
    const password =
      typeof req.body.password === "string" ? req.body.password : "";

    if (!email || !password) {
      return res
        .status(400)
        .json({ message: "Email and password are required", type: "error" });
    }

    const student = await Students.findOne({ email }).select("+password");
    if (!student || !student.password) {
      return res
        .status(401)
        .json({ message: "Invalid credentials", type: "error" });
    }

    const isMatch = await bcrypt.compare(password, student.password);
    if (!isMatch) {
      return res
        .status(401)
        .json({ message: "Your password is incorrect !", type: "error" });
    }

    const safeStudent = await Students.findById(student._id)
      .select("-password -__v")
      .lean();
    const token = jwt.sign(
      { id: safeStudent._id, role: safeStudent.role },
      process.env.JWT_SECRET,
      { expiresIn: "7d" },
    );
    console.log("Generated JWT token for user:", safeStudent.role);
        const isProd = (process.env.NODE_ENV === "akshaydadarya");

    res.cookie("auth_token", token, {
      httpOnly: true, // Blocks JS access (document.cookie)
      secure: true, // HTTPS only in production
      sameSite: isProd ? "none" : "lax", // "none" only if frontend & API are on different domains over HTTPS
      maxAge: 7 * 24 * 60 * 60 * 1000,
      path: "/",
    });
    return res.json({
      message: "Login successful",
      student: safeStudent,
      type: "success",
    });
  } catch (error) {
    console.error("Error during login:", error);
    return res
      .status(500)
      .json({ message: "Internal server error", type: "error" });
  }
});

router.post("/register", async (req, res) => {
  try {
    const username =
      typeof req.body.username === "string" ? req.body.username.trim() : "";
    const email =
      typeof req.body.email === "string"
        ? req.body.email.trim().toLowerCase()
        : "";
    const password =
      typeof req.body.password === "string" ? req.body.password : "";
    const rollNo =
      typeof req.body.rollNo === "string"
        ? req.body.rollNo.trim().toUpperCase()
        : "";
    const branch =
      typeof req.body.branch === "string" ? req.body.branch.trim() : "";

    if (!username || !email || !password || !rollNo || !branch) {
      return res
        .status(400)
        .json({ message: "All fields are required !", type: "error" });
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
      return res
        .status(400)
        .json({
          message: "Please enter a valid email address !",
          type: "error",
        });
    }
    if (!/^0612[A-Z]{2}[A-Z0-9]{6}$/.test(rollNo)) {
      return res
        .status(400)
        .json({ message: "Please enter a valid roll number !", type: "error" });
    }
    if (password.length < 8) {
      return res
        .status(400)
        .json({
          message: "Password must be at least 8 characters long",
          type: "error",
        });
    }

    const [existingStudent, existingRollNo] = await Promise.all([
      Students.findOne({ email }).lean(),
      Students.findOne({ rollNo }).lean(),
    ]);

    if (existingRollNo) {
      return res
        .status(409)
        .json({
          message: "This roll number is already registered !",
          type: "error",
        });
    }
    if (existingStudent) {
      return res
        .status(409)
        .json({ message: "This email is already registered !", type: "error" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const created = await Students.create({
      username,
      email,
      password: hashedPassword,
      rollNo,
      branch,
      role: "student",
    });
    const isProd = process.env.NODE_ENV === "akshaydadarya";
    const token = jwt.sign(
      { id: created._id, role: created.role },
      process.env.JWT_SECRET,
      { expiresIn: "7d" },
    );
    res.cookie("auth_token", token, {
      httpOnly: true, // Blocks JS access (document.cookie)
      secure: true, // HTTPS only in production
      sameSite: isProd ? "none" : "lax", // "none" only if frontend & API are on different domains over HTTPS
      maxAge: 7 * 24 * 60 * 60 * 1000,
      path: "/",
    });
    const student = await Students.findById(created._id)
      .select("-password -__v")
      .lean();
    return res.status(201).json({
      message: "You have been registered successfully as a student !",
      student,
      type: "success",
    });
  } catch (error) {
    if (error?.code === 11000) {
      const field = Object.keys(error.keyPattern || {})[0] || "field";
      return res
        .status(409)
        .json({
          message: `This ${field} is already registered !`,
          type: "error",
        });
    }
    console.error("Error during registration:", error);
    return res
      .status(500)
      .json({ message: "Internal server error", type: "error" });
  }
});

router.get("/user", async (req, res) => {
  try {
    const token = req.cookies?.auth_token;
    if (!token) {
      return res.status(401).json({ message: "Unauthorized", type: "error" });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const student = await Students.findById(decoded.id)
      .select("-password -__v")
      .lean();

    if (!student) {
      return res.status(404).json({ message: "User not found", type: "error" });
    }

    return res.status(200).json({ message: "User data fetched successfully", student, type: "success" });
  } catch (error) {
    console.error("Error fetching user data:", error);
    return res.status(500).json({ message: "Internal server error", type: "error" });
  }
});

router.post("/logout", (req, res) => {
  const isProd = process.env.NODE_ENV === "akshaydadarya";

  res.clearCookie("auth_token", {
    httpOnly: true,
    secure: isProd,
    sameSite: isProd ? "none" : "lax",
    path: "/",
  });

  return res.json({ message: "Logged out successfully", type: "success" });
});

module.exports = router;
