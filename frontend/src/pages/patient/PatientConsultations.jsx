import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function PatientConsultations() {
  const navigate = useNavigate();

  const [consultations, setConsultations] =
    useState([]);

  const [loading, setLoading] =
    useState(true);

  useEffect(() => {
    fetchConsultations();
  }, []);

  const fetchConsultations = async () => {

    try {

      const token =
        localStorage.getItem(
          "patientToken"
        );

      const response = await fetch(
        "http://localhost:5000/api/consultations/patient",
        {
          headers: {
            Authorization:
              `Bearer ${token}`,
          },
        }
      );

      const data =
        await response.json();

      console.log(
        "Patient Consultations:",
        data
      );

      if (!response.ok) {

        alert(
          data.message ||
            "Failed to load consultations"
        );

        return;
      }

      setConsultations(
        data.consultations || []
      );

    } catch (error) {

      console.error(
        "Consultations error:",
        error
      );

    } finally {

      setLoading(false);

    }
  };

  if (loading) {

    return (
      <div className="loading">
        Loading consultations...
      </div>
    );

  }

  return (
    <div className="patient-consultations-page">

      <div className="page-header">

        <div>

          <h1>
            My Consultations
          </h1>

          <p>
            View your consultation history
            and prescriptions.
          </p>

        </div>

        <button
          className="back-button"
          onClick={() =>
            navigate("/patient/dashboard")
          }
        >
          Back
        </button>

      </div>

      {consultations.length === 0 ? (

        <div className="empty-state">

          <h3>
            No consultations yet
          </h3>

          <button
            className="consult-button"
            onClick={() =>
              navigate("/patient/doctors")
            }
          >
            Find a Doctor
          </button>

        </div>

      ) : (

        <div className="patient-consultations-list">

          {consultations.map(
            (consultation) => (

              <div
                className="patient-consultation-card"
                key={consultation._id}
              >

                {/* Doctor */}

                <div className="consultation-doctor">

                  <div className="doctor-small-avatar">

                    {consultation.doctor?.name
                      ?.charAt(0)
                      ?.toUpperCase()}

                  </div>

                  <div>

                    <h2>
                      Dr.{" "}
                      {consultation.doctor?.name}
                    </h2>

                    <p>
                      {
                        consultation.doctor
                          ?.specialty
                      }
                    </p>

                  </div>

                </div>

                {/* Status */}

                <div className="consultation-status">

                  <span>
                    Status
                  </span>

                  <strong>
                    {consultation.status}
                  </strong>

                </div>

                {/* Illness */}

                <div className="consultation-info">

                  <h3>
                    Current Illness
                  </h3>

                  <p>
                    {
                      consultation.currentIllnessHistory
                    }
                  </p>

                </div>

                {/* Surgery */}

                <div className="consultation-grid">

                  <div>

                    <span>
                      Recent Surgery
                    </span>

                    <p>
                      {consultation.recentSurgery ||
                        "None"}
                    </p>

                  </div>

                  <div>

                    <span>
                      Surgery Time Span
                    </span>

                    <p>
                      {consultation.surgeryTimeSpan ||
                        "N/A"}
                    </p>

                  </div>

                  <div>

                    <span>
                      Diabetic Status
                    </span>

                    <p>
                      {
                        consultation.diabeticStatus
                      }
                    </p>

                  </div>

                  <div>

                    <span>
                      Allergies
                    </span>

                    <p>
                      {consultation.allergies ||
                        "None"}
                    </p>

                  </div>

                </div>

                {/* Prescription */}

                {consultation.prescription
                  ?.careToBeTaken ? (

                  <div className="patient-prescription">

                    <h3>
                      Prescription
                    </h3>

                    <div>

                      <strong>
                        Care to be taken
                      </strong>

                      <p>
                        {
                          consultation
                            .prescription
                            .careToBeTaken
                        }
                      </p>

                    </div>

                    <div>

                      <strong>
                        Medicines
                      </strong>

                      <p>
                        {
                          consultation
                            .prescription
                            .medicines ||
                          "No medicines prescribed"
                        }
                      </p>

                    </div>

                    {consultation
                      .prescription
                      .pdfUrl && (

                      <a
                        href={`http://localhost:5000${consultation.prescription.pdfUrl}`}
                        target="_blank"
                        rel="noreferrer"
                        className="pdf-button"
                      >
                        View Prescription PDF
                      </a>

                    )}

                  </div>

                ) : (

                  <div className="waiting-prescription">

                    <p>
                      Doctor has not written
                      the prescription yet.
                    </p>

                  </div>

                )}

              </div>

            )
          )}

        </div>

      )}

    </div>
  );
}

export default PatientConsultations;