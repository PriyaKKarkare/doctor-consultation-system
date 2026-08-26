const express = require("express");
const router = express.Router();

const doctorAuth = require("../middleware/authMiddleware");
const upload = require("../middleware/uploadMiddleware");

const { doctorSignup, doctorLogin, getDoctorProfile, getDoctors } = require("../controllers/doctorController");



router.post("/signup", upload.single("profileImage"), doctorSignup);
router.post("/login", doctorLogin);
router.get("/profile", doctorAuth, getDoctorProfile);
router.get("/", getDoctors);

module.exports = router;