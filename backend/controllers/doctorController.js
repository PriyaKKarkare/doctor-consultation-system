const Doctor = require("../models/Doctor");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const doctorSignup = async (req, res) => {
	try {

		const {
			name,
			specialty,
			email,
			phone,
			experience,
			password,
		} = req.body || {};

		const profileImage = req.file
			? `${process.env.BACKEND_URL}/uploads/${req.file.filename}`
			: "";

		// Check required fields
		if (!profileImage ||
			!name ||
			!specialty ||
			!email ||
			!phone ||
			experience === undefined ||
			!password
		) {
			return res.status(400).json({
				message: "All fields are required",
			});
		}

		// Check existing email
		const existingEmail = await Doctor.findOne({ email });

		if (existingEmail) {
			return res.status(409).json({
				message: "Email already registered",
			});
		}

		// Check existing phone
		const existingPhone = await Doctor.findOne({ phone });

		if (existingPhone) {
			return res.status(409).json({
				message: "Phone number already registered",
			});
		}

		// Hash password
		const hashedPassword = await bcrypt.hash(password, 10);

		// Create doctor
		const doctor = await Doctor.create({
			profileImage,
			name,
			specialty,
			email,
			phone,
			experience: Number(experience),
			password: hashedPassword,
		});

		res.status(201).json({
			message: "Doctor registered successfully",
			doctor: {
				id: doctor._id,
				profileImage: doctor.profileImage,
				name: doctor.name,
				specialty: doctor.specialty,
				email: doctor.email,
				phone: doctor.phone,
				experience: doctor.experience,
			},
		});
	} catch (error) {
		console.error("Doctor signup error:", error);

		res.status(500).json({
			message: "Server error",
		});
	}
};

const doctorLogin = async (req, res) => {
	try {
		const { email, password } = req.body;

		// Check fields
		if (!email || !password) {
			return res.status(400).json({
				message: "Email and password are required",
			});
		}

		// Find doctor
		const doctor = await Doctor.findOne({ email });

		if (!doctor) {
			return res.status(401).json({
				message: "Invalid email or password",
			});
		}

		// Compare password
		const isPasswordValid = await bcrypt.compare(
			password,
			doctor.password
		);

		if (!isPasswordValid) {
			return res.status(401).json({
				message: "Invalid email or password",
			});
		}

		// Generate JWT
		const token = jwt.sign(
			{
				id: doctor._id,
				role: "doctor",
			},
			process.env.JWT_SECRET,
			{
				expiresIn: "1d",
			}
		);

		res.status(200).json({
			message: "Doctor login successful",
			token,
			doctor: {
				id: doctor._id,
				name: doctor.name,
				specialty: doctor.specialty,
				email: doctor.email,
				phone: doctor.phone,
				experience: doctor.experience,
				profileImage: doctor.profileImage,
			},
		});
	} catch (error) {
		console.error("Doctor login error:", error);

		res.status(500).json({
			message: "Server error",
		});
	}
};

const getDoctorProfile = async (req, res) => {
	try {
		const doctor = await Doctor.findById(req.doctor.id).select(
			"-password"
		);

		if (!doctor) {
			return res.status(404).json({
				message: "Doctor not found",
			});
		}

		res.status(200).json({
			doctor,
		});
	} catch (error) {
		console.error("Get doctor profile error:", error);

		res.status(500).json({
			message: "Server error",
		});
	}
};

const getDoctors = async (req, res) => {
	try {
		const doctors = await Doctor.find()
			.select("-password")
			.sort({ createdAt: -1 });

		res.status(200).json({
			count: doctors.length,
			doctors,
		});
	} catch (error) {
		console.error("Get doctors error:", error);

		res.status(500).json({
			message: "Server error",
			error: error.message,
		});
	}
};


module.exports = {
	doctorSignup, doctorLogin, getDoctorProfile, getDoctors
};