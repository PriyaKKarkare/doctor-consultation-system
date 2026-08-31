import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

function DoctorPrescriptionForm() {
  const location = useLocation();
  const navigate = useNavigate();

  const consultation = location.state?.consultation;

  const [doctor, setDoctor] = useState(null);

  const [careToBeTaken, setCareToBeTaken] = useState(
    consultation?.prescription?.careToBeTaken || ""
  );

  const [medicines, setMedicines] = useState(
    consultation?.prescription?.medicines || ""
  );

  const [loading, setLoading] = useState(false);
  const [doctorLoading, setDoctorLoading] = useState(true);

  // ================================
  // FETCH LOGGED-IN DOCTOR PROFILE
  // ================================

  useEffect(() => {
    const fetchDoctorProfile = async () => {
      try {
        const token = localStorage.getItem("doctorToken");

        if (!token) {
          navigate("/doctor/login");
          return;
        }

        const response = await fetch(
          `${import.meta.env.VITE_API_URL}/api/doctors/profile`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        const data = await response.json();

        if (!response.ok) {
          console.error("Doctor profile error:", data);
          return;
        }

        console.log("Doctor Profile:", data);

        setDoctor(data.doctor);
      } catch (error) {
        console.error("Fetch doctor profile error:", error);
      } finally {
        setDoctorLoading(false);
      }
    };

    fetchDoctorProfile();
  }, [navigate]);

  // ================================
  // NO CONSULTATION
  // ================================

  if (!consultation) {
    return (
      <div className="prescription-page">
        <div className="empty-state">
          <h3>Consultation not found</h3>

          <button
            className="prescription-button"
            onClick={() => navigate("/doctor/prescriptions")}
          >
            Back to Consultations
          </button>
        </div>
      </div>
    );
  }

  // ================================
  // SAVE / UPDATE PRESCRIPTION
  // ================================

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!careToBeTaken.trim()) {
      alert("Care to be taken is required");
      return;
    }

    try {
      setLoading(true);

      const token = localStorage.getItem("doctorToken");

      const response = await fetch(
        `${import.meta.env.VITE_API_URL}/api/consultations/${consultation._id}/prescription`,
        {
          method: "PUT",

          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },

          body: JSON.stringify({
            careToBeTaken,
            medicines,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        alert(data.message || "Failed to save prescription");
        return;
      }

      alert(
        consultation.prescription?.careToBeTaken
          ? "Prescription updated successfully"
          : "Prescription saved successfully"
      );

      navigate("/doctor/prescriptions");
    } catch (error) {
      console.error("Prescription error:", error);

      alert("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  // ================================
  // PATIENT NAME
  // ================================

  const patientName =
    consultation.patient?.name || "Patient";

  // ================================
  // DOCTOR NAME
  // ================================

  const doctorName =
    doctor?.name ||
    consultation.doctor?.name ||
    "Doctor";

  const doctorAddress =
    doctor?.address ||
    consultation.doctor?.address ||
    "Address not available";

  return (
    <div className="prescription-page">

      <div className="prescription-paper">

        {/* =================================
            PRESCRIPTION HEADER
        ================================= */}

        <div className="prescription-top">

          <div className="doctor-info">

            <h2>
              Dr. {doctorName}
            </h2>

            <div className="address-label">
              Address:
            </div>

            <div className="address">
              {doctorAddress}
            </div>

            {/* PATIENT NAME */}

            <div className="patient-prescription-name">
              <strong>Patient:</strong>{" "}
              {patientName}
            </div>

          </div>

          <div className="prescription-date">
            Date: {new Date().toLocaleDateString("en-GB")}
          </div>

        </div>


        {/* =================================
            BLUE LINE
        ================================= */}

        <div className="blue-line"></div>


        {/* =================================
            PRESCRIPTION FORM
        ================================= */}

        <form onSubmit={handleSubmit}>

          {/* CARE TO BE TAKEN */}

          <div className="prescription-field">

            <label>
              Care to be taken
            </label>

            <textarea
              value={careToBeTaken}
              onChange={(e) =>
                setCareToBeTaken(e.target.value)
              }
              placeholder="Enter care instructions..."
              required
            />

          </div>


          {/* MEDICINES */}

          <div className="prescription-field">

            <label>
              Medicine
            </label>

            <textarea
              value={medicines}
              onChange={(e) =>
                setMedicines(e.target.value)
              }
              placeholder="Enter medicines..."
            />

          </div>


          {/* =================================
              BLUE LINE
          ================================= */}

          <div className="blue-line bottom-line"></div>


          {/* =================================
              DOCTOR SIGNATURE
          ================================= */}

          <div className="doctor-signature">

            <div>
              <strong>
                Dr. {doctorName}
              </strong>

              <span>
                Doctor
              </span>
            </div>

          </div>


          {/* =================================
              BUTTONS
          ================================= */}

          <div className="prescription-actions">

            <button
              type="button"
              className="cancel-button"
              onClick={() =>
                navigate("/doctor/prescriptions")
              }
            >
              Cancel
            </button>

            <button
              type="submit"
              className="save-button"
              disabled={loading || doctorLoading}
            >
              {loading
                ? "Saving..."
                : consultation.prescription?.careToBeTaken
                ? "Update Prescription"
                : "Save Prescription"}
            </button>

          </div>

        </form>

      </div>

    </div>
  );
}

export default DoctorPrescriptionForm;