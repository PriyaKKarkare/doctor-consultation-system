const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const connectDB = require("./config/db");
const path = require("path");
const fs = require("fs");

const doctorRoutes = require("./routes/doctorRoutes");
const patientRoutes = require("./routes/patientRoutes");
const consultationRoutes = require("./routes/consultationRoutes");

dotenv.config();

// Create uploads folder if it doesn't exist
const uploadsPath = path.join(__dirname, "uploads");


if (!fs.existsSync(uploadsPath)) {
	fs.mkdirSync(uploadsPath, { recursive: true });
}

// // Connect MongoDB
// connectDB();

const app = express();

// Middleware
app.use(cors({
	origin: [
		"http://localhost:5173",
		"https://doctor-consultation-system.vercel.app"
	],
	credentials: true,
	methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
	allowedHeaders: ["Content-Type", "Authorization"]
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }))

app.use("/api/doctors", doctorRoutes);
app.use("/api/patients", patientRoutes);
app.use("/uploads", express.static(uploadsPath));
app.use("/api/consultations", consultationRoutes);

// Test route
app.get("/", (req, res) => {
	res.json({
		message: "Online Prescription API is running",
	});
});

// Connect MongoDB
connectDB();

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
	console.log(`Server running on port ${PORT}`);
});