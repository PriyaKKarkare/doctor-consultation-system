const Consultation = require("../models/Consultation");
const Doctor = require("../models/Doctor");
const fs = require("fs");
const path = require("path");
const PDFDocument = require("pdfkit");

// =====================================================
// CREATE CONSULTATION - PATIENT
// =====================================================

const createConsultation = async (req, res) => {
  try {
    const {
      doctorId,
      currentIllnessHistory,
      recentSurgery,
      surgeryTimeSpan,
      diabeticStatus,
      allergies,
      others,
      transactionId,
    } = req.body || {};

    // -----------------------------
    // Required fields
    // -----------------------------

    if (!doctorId) {
      return res.status(400).json({
        message: "Doctor ID is required",
      });
    }

    if (!currentIllnessHistory?.trim()) {
      return res.status(400).json({
        message: "Current illness history is required",
      });
    }

    if (!diabeticStatus) {
      return res.status(400).json({
        message: "Diabetic status is required",
      });
    }

    if (!transactionId?.trim()) {
      return res.status(400).json({
        message: "Transaction ID is required",
      });
    }

    // -----------------------------
    // Check patient authentication
    // -----------------------------

    if (!req.patient || !req.patient.id) {
      return res.status(401).json({
        message: "Patient authentication required",
      });
    }

    // -----------------------------
    // Check doctor
    // -----------------------------

    const doctor = await Doctor.findById(doctorId);

    if (!doctor) {
      return res.status(404).json({
        message: "Doctor not found",
      });
    }

    // -----------------------------
    // Check duplicate transaction
    // -----------------------------

    const existingTransaction =
      await Consultation.findOne({
        transactionId: transactionId.trim(),
      });

    if (existingTransaction) {
      return res.status(409).json({
        message: "Transaction ID already exists",
      });
    }

    // -----------------------------
    // Create consultation
    // -----------------------------

    const consultation = await Consultation.create({
      patient: req.patient.id,
      doctor: doctorId,

      currentIllnessHistory:
        currentIllnessHistory.trim(),

      recentSurgery:
        recentSurgery?.trim() || "",

      surgeryTimeSpan:
        surgeryTimeSpan?.trim() || "",

      diabeticStatus,

      allergies:
        allergies?.trim() || "",

      others:
        others?.trim() || "",

      transactionId:
        transactionId.trim(),

      paymentStatus: "Paid",

      status: "Submitted",
    });

    // -----------------------------
    // Response
    // -----------------------------

    return res.status(201).json({
      message: "Consultation submitted successfully",
      consultation,
    });
  } catch (error) {
    console.error(
      "Create consultation error:",
      error
    );

    return res.status(500).json({
      message: "Server error",
      error: error.message,
    });
  }
};

// =====================================================
// GET PATIENT CONSULTATIONS
// =====================================================

const getPatientConsultations = async (
  req,
  res
) => {
  try {
    if (!req.patient || !req.patient.id) {
      return res.status(401).json({
        message: "Patient authentication required",
      });
    }

    const consultations =
      await Consultation.find({
        patient: req.patient.id,
      }).populate("patient", "name email age phone address")
        .populate(
          "doctor",
          "name email"
        )
        .sort({
          createdAt: -1,
        });

    return res.status(200).json({
      consultations,
    });
  } catch (error) {
    console.error(
      "Get patient consultations error:",
      error
    );

    return res.status(500).json({
      message: "Server error",
      error: error.message,
    });
  }
};

// =====================================================
// GET DOCTOR CONSULTATIONS
// =====================================================

const getDoctorConsultations = async (
  req,
  res
) => {
  try {
    if (!req.doctor || !req.doctor.id) {
      return res.status(401).json({
        message: "Doctor authentication required",
      });
    }

    const consultations =
      await Consultation.find({
        doctor: req.doctor.id,
      })
        .populate(
          "patient",
          "name age email phone profileImage illnessHistory surgeryHistory"
        )
        .sort({
          createdAt: -1,
        });

    return res.status(200).json({
      consultations,
    });
  } catch (error) {
    console.error(
      "Get doctor consultations error:",
      error
    );

    return res.status(500).json({
      message: "Server error",
      error: error.message,
    });
  }
};

// =====================================================
// UPDATE / CREATE PRESCRIPTION
// =====================================================

const updatePrescription = async (
  req,
  res
) => {
  try {
    const { consultationId } = req.params;

    const {
      careToBeTaken,
      medicines,
    } = req.body || {};

    // -----------------------------
    // Required field
    // -----------------------------

    if (!careToBeTaken?.trim()) {
      return res.status(400).json({
        message:
          "Care to be taken is required",
      });
    }

    // Medicines optional according to assignment
    const medicineText =
      medicines?.trim() || "";

    // -----------------------------
    // Doctor authentication
    // -----------------------------

    if (!req.doctor || !req.doctor.id) {
      return res.status(401).json({
        message: "Doctor authentication required",
      });
    }

    // -----------------------------
    // Find consultation
    // -----------------------------

    const consultation =
      await Consultation.findById(
        consultationId
      )
        .populate(
          "patient",
          "name age email phone"
        )
        .populate(
          "doctor",
          "name specialty"
        );

    if (!consultation) {
      return res.status(404).json({
        message: "Consultation not found",
      });
    }

    // -----------------------------
    // Check doctor authorization
    // -----------------------------

    if (
      consultation.doctor._id.toString() !==
      req.doctor.id.toString()
    ) {
      return res.status(403).json({
        message:
          "You are not authorized to update this consultation",
      });
    }

    // =================================================
    // CREATE PRESCRIPTION FOLDER
    // =================================================

    const prescriptionFolder =
      path.join(
        __dirname,
        "../uploads/prescriptions"
      );

    if (
      !fs.existsSync(
        prescriptionFolder
      )
    ) {
      fs.mkdirSync(
        prescriptionFolder,
        {
          recursive: true,
        }
      );
    }

    // =================================================
    // GENERATE PDF
    // =================================================

    const fileName =
      `prescription-${consultationId}-${Date.now()}.pdf`;

    const filePath =
      path.join(
        prescriptionFolder,
        fileName
      );

    const pdfUrl =
      `/uploads/prescriptions/${fileName}`;

    const doc = new PDFDocument();

    const stream =
      fs.createWriteStream(
        filePath
      );

    doc.pipe(stream);

    // -----------------------------
    // PDF HEADER
    // -----------------------------

    doc
      .fontSize(22)
      .text(
        "ONLINE PRESCRIPTION",
        {
          align: "center",
        }
      );

    doc.moveDown();

    doc
      .fontSize(12)
      .text(
        "----------------------------------------"
      );

    doc.moveDown();

    // -----------------------------
    // Doctor Details
    // -----------------------------

    doc
      .fontSize(14)
      .text("Doctor Details");

    doc.moveDown(0.5);

    doc
      .fontSize(12)
      .text(
        `Doctor: ${consultation.doctor.name}`
      );

    doc.text(
      `Specialty: ${consultation.doctor.specialty ||
      "N/A"
      }`
    );

    doc.moveDown();

    // -----------------------------
    // Patient Details
    // -----------------------------

    doc
      .fontSize(14)
      .text("Patient Details");

    doc.moveDown(0.5);

    doc
      .fontSize(12)
      .text(
        `Patient: ${consultation.patient.name}`
      );

    doc.text(
      `Age: ${consultation.patient.age ||
      "N/A"
      }`
    );

    doc.text(
      `Email: ${consultation.patient.email ||
      "N/A"
      }`
    );

    doc.text(
      `Phone: ${consultation.patient.phone ||
      "N/A"
      }`
    );

    doc.moveDown();

    // -----------------------------
    // Medical History
    // -----------------------------

    doc
      .fontSize(14)
      .text(
        "Current Illness History"
      );

    doc.moveDown(0.5);

    doc
      .fontSize(12)
      .text(
        consultation.currentIllnessHistory ||
        "N/A"
      );

    doc.moveDown();

    // -----------------------------
    // Prescription
    // -----------------------------

    doc
      .fontSize(16)
      .text("Prescription");

    doc.moveDown();

    doc
      .fontSize(13)
      .text(
        "Care to be taken"
      );

    doc.moveDown(0.5);

    doc
      .fontSize(12)
      .text(
        careToBeTaken.trim()
      );

    doc.moveDown();

    doc
      .fontSize(13)
      .text(
        "Medicines"
      );

    doc.moveDown(0.5);

    doc
      .fontSize(12)
      .text(
        medicineText || "No medicines prescribed"
      );

    doc.moveDown();

    // -----------------------------
    // Date
    // -----------------------------

    doc.text(
      `Date: ${new Date().toLocaleDateString()}`
    );

    doc.moveDown(2);

    doc
      .fontSize(10)
      .text(
        "This prescription has been generated electronically."
      );

    // Finish PDF
    doc.end();

    // =================================================
    // WAIT FOR PDF
    // =================================================

    stream.on(
      "finish",
      async () => {
        try {
          // -----------------------------
          // Update prescription
          // -----------------------------

          consultation.prescription =
            consultation.prescription || {};

          consultation.prescription
            .careToBeTaken =
            careToBeTaken.trim();

          consultation.prescription
            .medicines =
            medicineText;

          consultation.prescription
            .pdfUrl =
            pdfUrl;

          consultation.prescription
            .sentToPatient =
            false;

          consultation.prescription
            .prescribedAt =
            new Date();

          consultation.status =
            "Prescription Written";

          await consultation.save();

          return res.status(200).json({
            message:
              "Prescription created successfully",

            consultation,
          });
        } catch (error) {
          console.error(
            "Prescription save error:",
            error
          );

          return res.status(500).json({
            message:
              "Prescription generated but database update failed",
            error: error.message,
          });
        }
      }
    );

    stream.on(
      "error",
      (error) => {
        console.error(
          "PDF stream error:",
          error
        );

        if (!res.headersSent) {
          return res.status(500).json({
            message:
              "Failed to generate prescription PDF",
            error: error.message,
          });
        }
      }
    );
  } catch (error) {
    console.error(
      "Update prescription error:",
      error
    );

    return res.status(500).json({
      message: "Server error",
      error: error.message,
    });
  }
};



const sendPrescription = async (req, res) => {
  try {
    const { consultationId } = req.params;

    const consultation =
      await Consultation.findById(consultationId);

    if (!consultation) {
      return res.status(404).json({
        message: "Consultation not found",
      });
    }

    // Check doctor authorization
    if (
      consultation.doctor.toString() !==
      req.doctor.id.toString()
    ) {
      return res.status(403).json({
        message:
          "You are not authorized to send this prescription",
      });
    }

    // Check prescription exists
    if (
      !consultation.prescription?.pdfUrl
    ) {
      return res.status(400).json({
        message:
          "Please create a prescription first",
      });
    }

    consultation.prescription.sentToPatient = true;

    consultation.status = "Completed";

    await consultation.save();

    res.status(200).json({
      message:
        "Prescription sent to patient successfully",
      consultation,
    });

  } catch (error) {
    console.error(
      "Send prescription error:",
      error
    );

    res.status(500).json({
      message: "Server error",
      error: error.message,
    });
  }
};

// =====================================================
// EXPORT
// =====================================================

module.exports = {
  createConsultation,
  getPatientConsultations,
  getDoctorConsultations,
  updatePrescription,
  sendPrescription

};