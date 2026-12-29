const router = require("express").Router();
const validateAdmin = require("../middleware/adminvalidate.token");
const students = require("../models/student.model");

router.get("/total-members", validateAdmin, async (req, res) => {
  try {
    const allStudents = await students.find();
    res
      .status(200)
      .json({
        message: "Students fetched successfully",
        type: "success",
        allStudents,
      });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error fetching students", type: "error", error });
  }
});


module.exports = router;