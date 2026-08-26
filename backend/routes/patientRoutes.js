const express = require("express");

const router = express.Router();
const upload = require("../middleware/uploadMiddleware");
const {
	patientSignup,
	patientLogin,
	getPatientProfile,
} = require("../controllers/patientController");

const patientAuth = require("../middleware/patientAuthMiddleware");

router.post(
	"/signup",
	upload.single("profileImage"),
	patientSignup
);

router.post("/login", patientLogin);

router.get(
	"/profile",
	patientAuth,
	getPatientProfile
);

module.exports = router;