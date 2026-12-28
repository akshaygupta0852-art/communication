const router = require("express").Router();
const Library = require("../models/library.model");
const validateAdmin = require("../middleware/validateAdmin");
const upload = require("../middleware/multer");
const { uploadToCloudinary, deleteFromCloudinary } = require("../config/cloudinary.config");

// Get all library resources

router.get("/", async (req, res) => {
  try {
    const libraryResources = await Library.find();
    res.status(200).json(libraryResources);
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error fetching library resources", error });
  }
});

// Upload a new library resource
router.post("/", validateAdmin, upload.single("file"), async (req, res) => {
  const { fileName, title, url, pages, description } = req.body;
  try {
    const newLibraryResource = new Library({
      fileName,
      title,
      url,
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
router.delete("/:id", async (req, res) => {
  const { id } = req.params;
  try {
    await Library.findByIdAndDelete(id);
    res.status(200).json({ message: "Library resource deleted successfully", type: "success" });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error deleting library resource", type: "error", error });
  }
});

module.exports = router;