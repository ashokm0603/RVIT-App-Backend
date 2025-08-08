const express = require("express");
const router = express.Router();
const { registerUser, loginUser } = require("../controllers/authController");
const protect = require("../middleware/authMiddleware");
const multer = require("multer");

// Multer Setup
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, "uploads/"),
  filename: (req, file, cb) => cb(null, Date.now() + "-" + file.originalname),
});
const upload = multer({ storage });

router.post("/register", upload.single("image"), registerUser);
router.post("/login", loginUser);

// Example of protected route
router.get("/profile", protect, (req, res) => {
  res.json({ message: "Access granted to protected route", userId: req.user });
});

module.exports = router;
