const router = require("express").Router();
const Library = require("../models/library.model");
const validateAdmin = require("../middleware/adminvalidate.token");
const upload = require("../middleware/multer");
const { uploadToCloudinary, deleteFromCloudinary } = require("../config/cloudinary.config");

// Get all library resources

router.get("/all", async (req, res) => {
  try {
    const libraryResources = await Library.find();
    res.status(200).json({ message: "Library resources fetched successfully", type: "success", libraryResources });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error fetching library resources", error });
  }
});

// Upload a new library resource
router.post("/upload", validateAdmin, upload.single("file"), async (req, res) => {
  const data = req.body;
  const { title, pages, description } = data;
  console.log("Received data:", data);
  console.log("Received file:", req.file);
  try {
    const uploadResult = await uploadToCloudinary(req.file.buffer, "libraryResources", `${Date.now()}_${req.file.originalname}`);
    const newLibraryResource = new Library({
      fileName: uploadResult.public_id,
      title,
      url : uploadResult.secure_url,
      pages,
      description
    });
    await newLibraryResource.save();
    res.status(201).json({ message: "Library resource uploaded successfully", type: "success", newLibraryResource });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error uploading library resource", type: "error", error });
  }
});

// Delete a library resource by ID
router.delete("/delete/:id", async (req, res) => {
  const { id } = req.params;
  try {
    const libraryResource = await Library.findById(id);
    if (!libraryResource) {
      return res.status(404).json({ message: "Library resource not found", type: "error" });
    }
    await deleteFromCloudinary(libraryResource.fileName);
    await Library.findByIdAndDelete(id);
    res.status(200).json({ message: "Library resource deleted successfully", type: "success" });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error deleting library resource", type: "error", error });
  }
});

module.exports = router;