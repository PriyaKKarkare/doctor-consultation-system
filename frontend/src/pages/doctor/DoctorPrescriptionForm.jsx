import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

function DoctorPrescriptionForm() {
  const location = useLocation();
  const navigate = useNavigate();

  const consultation = location.state?.consultation;

  const [careToBeTaken, setCareToBeTaken] = useState(
    consultation?.prescription?.careToBeTaken || ""
  );

  const [medicines, setMedicines] = useState(
    consultation?.prescription?.medicines || ""
  );

  const [loading, setLoading] = useState(false);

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

      alert("Prescription saved successfully");

      navigate("/doctor/prescriptions");

    } catch (error) {
      console.error("Prescription error:", error);
      alert("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

 return (
  <div className="prescription-page">

    <div className="prescription-paper">

      {/* TOP SECTION */}
      <div className="prescription-top">

        <div>
          <strong>Dr. {consultation.doctor?.name || "patient name"}</strong>

          <div className="address-label">
            <strong>Address:</strong>
          </div>

          <div className="address">
            {consultation.doctor?.address || "address will go here"}
          </div>
        </div>

        <div className="prescription-date">
          Date: {new Date().toLocaleDateString()}
        </div>

      </div>


      {/* BLUE LINE */}
      <div className="blue-line"></div>


      {/* FORM CONTENT */}
      <form onSubmit={handleSubmit}>

        {/* CARE */}
        <div className="prescription-field">

          <label>Care to be taken</label>

          <textarea
            value={careToBeTaken}
            onChange={(e) => setCareToBeTaken(e.target.value)}
            required
          />

        </div>


        {/* MEDICINE */}
        <div className="prescription-field">

          <label>Medicine</label>

          <textarea
            value={medicines}
            onChange={(e) => setMedicines(e.target.value)}
          />

        </div>


        {/* BLUE LINE */}
        <div className="blue-line bottom-line"></div>


        {/* DOCTOR NAME */}
        <div className="doctor-signature">
          <span>
            {consultation.doctor?.name || "Name of doctor"}
          </span>
        </div>


        {/* BUTTONS */}
        <div className="prescription-actions">

          <button
            type="button"
            className="cancel-button"
            onClick={() => navigate("/doctor/prescriptions")}
          >
            Cancel
          </button>

          <button
            type="submit"
            className="save-button"
            disabled={loading}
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