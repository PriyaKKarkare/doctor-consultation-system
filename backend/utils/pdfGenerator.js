const PDFDocument = require("pdfkit");
const fs = require("fs");
const path = require("path");

const generatePrescriptionPDF = ({
  consultation,
  doctor,
  patient,
  careToBeTaken,
  medicines,
  filePath,
}) => {
  return new Promise((resolve, reject) => {
    try {
      const doc = new PDFDocument({
        size: "A4",
        margin: 50,
      });

      const stream = fs.createWriteStream(filePath);

      doc.pipe(stream);

      // =========================
      // HEADER
      // =========================

      doc
        .fontSize(24)
        .font("Helvetica-Bold")
        .text("Healthyfy", {
          align: "center",
        });

      doc.moveDown(0.5);

      doc
        .fontSize(18)
        .font("Helvetica-Bold")
        .text("Medical Prescription", {
          align: "center",
        });

      doc.moveDown();

      doc
        .moveTo(50, doc.y)
        .lineTo(545, doc.y)
        .stroke();

      doc.moveDown(1);


      // =========================
      // DOCTOR DETAILS
      // =========================

      doc
        .fontSize(14)
        .font("Helvetica-Bold")
        .text("Doctor Details");

      doc.moveDown(0.4);

      doc
        .fontSize(11)
        .font("Helvetica")
        .text(`Name: ${doctor?.name || "N/A"}`)
        .text(`Specialty: ${doctor?.specialty || "N/A"}`)
        .text(`Email: ${doctor?.email || "N/A"}`)
        .text(`Phone: ${doctor?.phone || "N/A"}`);

      doc.moveDown();


      // =========================
      // PATIENT DETAILS
      // =========================

      doc
        .fontSize(14)
        .font("Helvetica-Bold")
        .text("Patient Details");

      doc.moveDown(0.4);

      doc
        .fontSize(11)
        .font("Helvetica")
        .text(`Name: ${patient?.name || "N/A"}`)
        .text(`Age: ${patient?.age || "N/A"}`)
        .text(`Email: ${patient?.email || "N/A"}`)
        .text(`Phone: ${patient?.phone || "N/A"}`);

      doc.moveDown();


      // =========================
      // CONSULTATION DETAILS
      // =========================

      doc
        .fontSize(14)
        .font("Helvetica-Bold")
        .text("Consultation Details");

      doc.moveDown(0.4);

      doc
        .fontSize(11)
        .font("Helvetica")
        .text(
          `Current Illness: ${
            consultation?.currentIllnessHistory || "N/A"
          }`
        )
        .text(
          `Recent Surgery: ${
            consultation?.recentSurgery || "None"
          }`
        )
        .text(
          `Surgery Time Span: ${
            consultation?.surgeryTimeSpan || "N/A"
          }`
        )
        .text(
          `Diabetic Status: ${
            consultation?.diabeticStatus || "N/A"
          }`
        )
        .text(
          `Allergies: ${
            consultation?.allergies || "None"
          }`
        );

      doc.moveDown();


      // =========================
      // PRESCRIPTION
      // =========================

      doc
        .fontSize(14)
        .font("Helvetica-Bold")
        .text("Prescription");

      doc.moveDown(0.5);

      doc
        .fontSize(12)
        .font("Helvetica-Bold")
        .text("Care to be taken");

      doc.moveDown(0.3);

      doc
        .fontSize(11)
        .font("Helvetica")
        .text(careToBeTaken || "N/A");

      doc.moveDown();


      doc
        .fontSize(12)
        .font("Helvetica-Bold")
        .text("Medicines");

      doc.moveDown(0.3);

      doc
        .fontSize(11)
        .font("Helvetica")
        .text(medicines || "No medicines prescribed");

      doc.moveDown(2);


      // =========================
      // DATE
      // =========================

      doc
        .fontSize(10)
        .font("Helvetica")
        .text(
          `Prescription Date: ${new Date().toLocaleDateString()}`
        );


      doc.moveDown(2);

      doc
        .fontSize(11)
        .font("Helvetica-Bold")
        .text("Doctor Signature");

      doc.moveDown(1);

      doc.text(
        doctor?.name || "Doctor"
      );


      // Finish PDF

      doc.end();


      stream.on("finish", () => {
        resolve();
      });

      stream.on("error", (error) => {
        reject(error);
      });

    } catch (error) {
      reject(error);
    }
  });
};

module.exports = generatePrescriptionPDF;