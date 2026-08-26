const mongoose = require("mongoose");

const patientSchema = new mongoose.Schema(
	{
		profileImage: {
			type: String,
			default: "",
		},

		name: {
			type: String,
			required: true,
			trim: true,
		},

		age: {
			type: Number,
			required: true,
			min: 1,
		},

		email: {
			type: String,
			required: true,
			unique: true,
			lowercase: true,
			trim: true,
		},

		phone: {
			type: String,
			required: true,
			unique: true,
			trim: true,
		},

		surgeryHistory: {
			type: String,
			default: "",
			trim: true,
		},

		illnessHistory: {
			type: [String],
			default: [],
		},

		password: {
			type: String,
			required: true,
			minlength: 6,
		},
	},
	{
		timestamps: true,
	}
);

module.exports = mongoose.model("Patient", patientSchema);