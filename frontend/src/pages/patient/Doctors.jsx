import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function Doctors() {
  const navigate = useNavigate();

  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDoctors();
  }, []);

  const fetchDoctors = async () => {
    try {
      const response = await fetch(
        `${import.meta.env.VITE_API_URL}/api/doctors`
      );

      const data = await response.json();

      console.log("Doctors:", data);

      if (!response.ok) {
        alert(data.message || "Failed to load doctors");
        return;
      }

      setDoctors(data.doctors || data);

    } catch (error) {
      console.error("Doctors error:", error);
      alert("Unable to load doctors");
    } finally {
      setLoading(false);
    }
  };

  const handleConsult = (doctor) => {
    navigate(
      `/patient/consultation/${doctor._id}`,
      {
        state: {
          doctor,
        },
      }
    );
  };

  if (loading) {
    return (
      <div className="loading">
        Loading doctors...
      </div>
    );
  }

  return (
    <div className="doctors-page">

      <div className="page-header">

        <div>
          <h1>Find a Doctor</h1>

          <p>
            Choose a doctor and start your consultation.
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

      {doctors.length === 0 ? (

        <div className="empty-state">
          <h3>No doctors available</h3>
        </div>

      ) : (

        <div className="doctor-grid">

          {doctors.map((doctor) => (

            <div
              className="doctor-card"
              key={doctor._id}
            >

              <div className="doctor-image-wrapper">

                {doctor.profileImage ? (

                  <img
                    src={`${import.meta.env.VITE_API_URL}${doctor.profileImage}`}
                    alt={doctor.name}
                    className="doctor-image"
                  />

                ) : (

                  <div className="doctor-avatar">
                    {doctor.name
                      ?.charAt(0)
                      ?.toUpperCase()}
                  </div>

                )}

              </div>

              <h2>
                Dr. {doctor.name}
              </h2>

              <p className="doctor-specialty">
                {doctor.specialty}
              </p>

              <p className="doctor-experience">
                {doctor.experience} years experience
              </p>

              <button
                className="consult-button"
                onClick={() =>
                  navigate(`/patient/consultation/${doctor._id}`, {
                    state: { doctor },
                  })}
              >
                Consult
              </button>

            </div>

          ))}

        </div>

      )
      }

    </div >
  );
}

export default Doctors;