const express = require("express");

const router = express.Router();

const {
	createConsultation,
	getPatientConsultations,
	getDoctorConsultations,
	updatePrescription,
	sendPrescription
} = require("../controllers/consultationController");

const patientAuth = require("../middleware/patientAuthMiddleware");
const doctorAuth = require("../middleware/authMiddleware");


// Patient submits consultation
router.post(
	"/",
	patientAuth,
	createConsultation
);


// Patient sees own consultations
router.get(
	"/patient",
	patientAuth,
	getPatientConsultations
);


// Doctor sees consultations
router.get(
	"/doctor",
	doctorAuth,
	getDoctorConsultations
);

router.put(
	"/:consultationId/prescription",
	doctorAuth,
	updatePrescription
);
router.put(
	"/:consultationId/send-prescription",
	doctorAuth,
	sendPrescription
);

module.exports = router;