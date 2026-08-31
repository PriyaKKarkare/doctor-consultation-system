import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function PatientLogin() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.email || !formData.password) {
      alert("Please enter email and password");
      return;
    }

    try {
      setLoading(true);

      const response = await fetch(
        `${import.meta.env.VITE_API_URL}/api/patients/login`,
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json",
          },

          body: JSON.stringify(formData),
        }
      );

      const data = await response.json();

      console.log("Patient Login Response:", data);

      if (!response.ok) {
        alert(data.message || "Login failed");
        return;
      }

      // Save patient token
      localStorage.setItem("patientToken", data.token);

      // Save patient information
      if (data.patient) {
        localStorage.setItem(
          "patient",
          JSON.stringify(data.patient)
        );
      }

      alert("Login successful");

      // Go to doctors list
      navigate("/patient/dashboard");

    } catch (error) {
      console.error("Patient login error:", error);

      alert("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">

      <div className="auth-card">

        <h1>Patient Login</h1>

        <p className="auth-subtitle">
          Login to your patient account
        </p>

        <form onSubmit={handleSubmit}>

          {/* Email */}

          <div className="form-group">

            <label>Email</label>

            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              value={formData.email}
              onChange={handleChange}
              autoComplete="email"
              required
            />

          </div>

          {/* Password */}

          <div className="form-group">

            <label>Password</label>

            <input
              type="password"
              name="password"
              placeholder="Enter your password"
              value={formData.password}
              onChange={handleChange}
              autoComplete="current-password"
              required
            />

          </div>

          {/* Login button */}

          <button
            type="submit"
            className="auth-button"
            disabled={loading}
          >
            {loading ? "Logging in..." : "Login"}
          </button>

        </form>

        <p className="auth-footer">

          Don't have an account?{" "}

          <Link to="/patient/signup">
            Create Account
          </Link>

        </p>

      </div>

    </div>
  );
}

export default PatientLogin;