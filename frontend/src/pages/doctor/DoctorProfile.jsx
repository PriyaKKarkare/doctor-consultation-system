import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../services/api";

function DoctorProfile() {
  const navigate = useNavigate();

  const [doctor, setDoctor] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchDoctorProfile = async () => {
      try {
        const token = localStorage.getItem("doctorToken");

        if (!token) {
          navigate("/doctor/login");
          return;
        }

        const response = await api.get(
          "/doctors/profile",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        console.log("Doctor Profile:", response.data);

        setDoctor(response.data.doctor);

      } catch (error) {
        console.error(
          "Profile error:",
          error
        );

        setError(
          error.response?.data?.message ||
          "Unable to load doctor profile"
        );

        if (
          error.response?.status === 401
        ) {
          localStorage.removeItem(
            "doctorToken"
          );

          localStorage.removeItem(
            "doctor"
          );

          navigate("/doctor/login");
        }

      } finally {
        setLoading(false);
      }
    };

    fetchDoctorProfile();
  }, [navigate]);


  // ============================
  // LOGOUT
  // ============================

  const handleLogout = () => {
    localStorage.removeItem("doctorToken");
    localStorage.removeItem("doctor");

    // Logout → Home Page
    navigate("/");
  };


  if (loading) {
    return (
      <div className="profile-page">
        <div className="profile-card">
          <h2>Loading profile...</h2>
        </div>
      </div>
    );
  }


  if (error) {
    return (
      <div className="profile-page">
        <div className="profile-card">

          <p className="error-message">
            {error}
          </p>

          <button
            className="auth-button"
            onClick={() =>
              navigate("/doctor/login")
            }
          >
            Go to Login
          </button>

        </div>
      </div>
    );
  }


  return (
    <div className="profile-page">

      {/* NAVBAR */}

      <nav className="profile-navbar">

        <h2>
          Healthyfy
        </h2>

        <button
          className="logout-button"
          onClick={handleLogout}
        >
          Logout
        </button>

      </nav>


      {/* PROFILE */}

      <main className="profile-container">

        <div className="profile-card">

          <div className="profile-header">

            {doctor?.profileImage ? (
              <img
                src={`${import.meta.env.VITE_API_URL}${doctor.profileImage}`}
                alt={doctor.name}
                className="profile-image"
              />
            ) : (
              <div className="profile-placeholder">
                {doctor?.name
                  ?.charAt(0)
                  ?.toUpperCase()}
              </div>
            )}

            <div>

              <h1>
                Dr. {doctor?.name}
              </h1>

              <p>
                {doctor?.specialty}
              </p>

            </div>

          </div>


          {/* DETAILS */}

          <div className="profile-details">

            <div className="detail-item">
              <span>Email</span>
              <strong>
                {doctor?.email}
              </strong>
            </div>

            <div className="detail-item">
              <span>Phone</span>
              <strong>
                {doctor?.phone}
              </strong>
            </div>

            <div className="detail-item">
              <span>Specialty</span>
              <strong>
                {doctor?.specialty}
              </strong>
            </div>

            <div className="detail-item">
              <span>Experience</span>
              <strong>
                {doctor?.experience} years
              </strong>
            </div>

          </div>


          {/* PRESCRIPTION BUTTON */}

          <button
            className="prescription-button"
            onClick={() =>
              navigate(
                "/doctor/prescriptions"
              )
            }
          >
            View Consultations & Prescriptions
          </button>

        </div>

      </main>

    </div>
  );
}

export default DoctorProfile;