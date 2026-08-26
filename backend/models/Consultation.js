const mongoose = require("mongoose");

const consultationSchema = new mongoose.Schema(
  {
    patient: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Patient",
      required: true,
    },

    doctor: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Doctor",
      required: true,
    },

    // STEP 1
    currentIllnessHistory: {
      type: String,
      required: true,
      trim: true,
    },

    recentSurgery: {
      type: String,
      default: "",
      trim: true,
    },

    surgeryTimeSpan: {
      type: String,
      default: "",
      trim: true,
    },

    // STEP 2
    diabeticStatus: {
      type: String,
      enum: ["Diabetic", "Non-Diabetic"],
      required: true,
    },

    allergies: {
      type: String,
      default: "",
      trim: true,
    },

    others: {
      type: String,
      default: "",
      trim: true,
    },

    // STEP 3
    transactionId: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },

    paymentStatus: {
      type: String,
      enum: ["Pending", "Paid"],
      default: "Paid",
    },

    // Prescription
    prescription: {
      careToBeTaken: {
        type: String,
        default: "",
      },

      medicines: {
        type: String,
        default: "",
      },

      pdfUrl: {
        type: String,
        default: "",
      },

      sentToPatient: {
        type: Boolean,
        default: false,
      },

      prescribedAt: {
        type: Date,
      },
    },

    // status: {
    //   type: String,
    //   enum: [
    //     "Submitted",
    //     "Prescription Written",
    //     "Completed",
    //   ],
    //   default: "Submitted",
    // },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model(
  "Consultation",
  consultationSchema
);