import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../../services/api";

function DoctorLogin() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // ============================
  // HANDLE INPUT
  // ============================

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // ============================
  // LOGIN
  // ============================

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");

    try {
      setLoading(true);

      const response = await api.post(
        "/doctors/login",
        {
          email: formData.email,
          password: formData.password,
        }
      );

      console.log(
        "Doctor Login Response:",
        response.data
      );

      // Save JWT token
      localStorage.setItem(
        "doctorToken",
        response.data.token
      );

      // Save doctor information
      localStorage.setItem(
        "doctor",
        JSON.stringify(response.data.doctor)
      );

      alert("Doctor login successful!");

      // Go to doctor profile
      navigate("/doctor/profile");

    } catch (error) {
      console.error(
        "Doctor login error:",
        error
      );

      setError(
        error.response?.data?.message ||
        "Invalid email or password"
      );

    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">

      <div className="auth-card">

        {/* HEADER */}

        <h1>
          Doctor Login
        </h1>

        <p className="auth-subtitle">
          Login to your doctor account
        </p>


        {/* ERROR */}

        {error && (
          <div className="error-message">
            {error}
          </div>
        )}


        {/* FORM */}

        <form onSubmit={handleSubmit}>

          {/* EMAIL */}

          <div className="form-group">

            <label>
              Email
            </label>

            <input
              type="email"
              name="email"
              placeholder="doctor@example.com"
              value={formData.email}
              onChange={handleChange}
              required
            />

          </div>


          {/* PASSWORD */}

          <div className="form-group">

            <label>
              Password
            </label>

            <input
              type="password"
              name="password"
              placeholder="Enter your password"
              value={formData.password}
              onChange={handleChange}
              required
            />

          </div>


          {/* LOGIN BUTTON */}

          <button
            type="submit"
            className="auth-button"
            disabled={loading}
          >

            {loading
              ? "Logging in..."
              : "Login"
            }

          </button>

        </form>


        {/* SIGNUP LINK */}

        <p className="login-link">

          Don't have an account?

          <Link to="/doctor/signup">
            Create Account
          </Link>

        </p>

      </div>

    </div>
  );
}

export default DoctorLogin;