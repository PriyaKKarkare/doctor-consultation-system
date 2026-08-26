const Patient = require("../models/Patient");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const patientSignup = async (req, res) => {
	try {
		const {
			name,
			age,
			email,
			phone,
			surgeryHistory,
			illnessHistory,
			password,
		} = req.body;

		const profileImage = req.file
			? `/uploads/${req.file.filename}`
			: "";

		// Required fields
		if (
			!name ||
			!age ||
			!email ||
			!phone ||
			!password
		) {
			return res.status(400).json({
				message: "Name, age, email, phone and password are required",
			});
		}

		// Check email
		const existingEmail = await Patient.findOne({ email });

		if (existingEmail) {
			return res.status(409).json({
				message: "Email already registered",
			});
		}

		// Check phone
		const existingPhone = await Patient.findOne({ phone });

		if (existingPhone) {
			return res.status(409).json({
				message: "Phone number already registered",
			});
		}

		// Convert illness history into array
		let illnessArray = [];

		if (illnessHistory) {
			if (Array.isArray(illnessHistory)) {
				illnessArray = illnessHistory;
			} else {
				illnessArray = illnessHistory
					.split(",")
					.map((item) => item.trim())
					.filter((item) => item !== "");
			}
		}

		// Hash password
		const hashedPassword = await bcrypt.hash(password, 10);

		// Create patient
		const patient = await Patient.create({
			profileImage,
			name,
			age,
			email,
			phone,
			surgeryHistory: surgeryHistory || "",
			illnessHistory: illnessArray,
			password: hashedPassword,
		});

		res.status(201).json({
			message: "Patient registered successfully",
			patient: {
				id: patient._id,
				name: patient.name,
				age: patient.age,
				email: patient.email,
				phone: patient.phone,
				surgeryHistory: patient.surgeryHistory,
				illnessHistory: patient.illnessHistory,
			},
		});
	} catch (error) {
		console.error("Patient signup error:", error);

		res.status(500).json({
			message: "Server error",
		});
	}
};


// PATIENT LOGIN
const patientLogin = async (req, res) => {
	try {
		const { email, password } = req.body;

		if (!email || !password) {
			return res.status(400).json({
				message: "Email and password are required",
			});
		}

		const patient = await Patient.findOne({ email });

		if (!patient) {
			return res.status(401).json({
				message: "Invalid email or password",
			});
		}

		const isPasswordValid = await bcrypt.compare(
			password,
			patient.password
		);

		if (!isPasswordValid) {
			return res.status(401).json({
				message: "Invalid email or password",
			});
		}

		const token = jwt.sign(
			{
				id: patient._id,
				role: "patient",
			},
			process.env.JWT_SECRET,
			{
				expiresIn: "1d",
			}
		);

		res.status(200).json({
			message: "Patient login successful",
			token,
			patient: {
				id: patient._id,
				name: patient.name,
				age: patient.age,
				email: patient.email,
				phone: patient.phone,
				surgeryHistory: patient.surgeryHistory,
				illnessHistory: patient.illnessHistory,
				profileImage: patient.profileImage,
			},
		});
	} catch (error) {
		console.error("Patient login error:", error);

		res.status(500).json({
			message: "Server error",
		});
	}
};


// PATIENT PROFILE
const getPatientProfile = async (req, res) => {
	try {
		const patient = await Patient.findById(req.patient.id).select(
			"-password"
		);

		if (!patient) {
			return res.status(404).json({
				message: "Patient not found",
			});
		}

		res.status(200).json({
			patient,
		});
	} catch (error) {
		console.error("Get patient profile error:", error);

		res.status(500).json({
			message: "Server error",
		});
	}
};


module.exports = {
	patientSignup,
	patientLogin,
	getPatientProfile,
};