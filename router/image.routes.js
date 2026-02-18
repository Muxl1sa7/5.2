const express = require("express");
const authorization = require("../middleware/authorization");
const role = require("../middleware/role");
const multer = require("multer");
const path = require("path");

const {
  getAllImages,
  getOneImage,
  getImagesByCategory,
  addImage,
  updateImage,
  deleteImage,
} = require("../controller/image.controller");

const router = express.Router();

// Multer config
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "upload/image");
  },
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname);
    const uniqueName = Date.now() + "-" + Math.round(Math.random() * 1000000);
    cb(null, uniqueName + ext);
  },
});

const upload = multer({ storage });

// GET
router.get("/image", getAllImages);
router.get("/image/:id", getOneImage);
router.get("/image/category/:category_id", getImagesByCategory);

// POST
router.post(
  "/image",
  authorization,
  role(["superadmin"]),
  upload.single("image"),
  addImage
);

// PUT
router.put("/image/:id", authorization, role(["superadmin"]), updateImage);

// DELETE
router.delete("/image/:id", authorization, role(["superadmin"]), deleteImage);

module.exports = router;
