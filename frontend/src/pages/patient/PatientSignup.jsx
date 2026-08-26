import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function PatientSignup() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    age: "",
    email: "",
    phone: "",
    illnessHistory: "",
    surgeryHistory: "",
    password: "",
    confirmPassword: "",
    profileImage: null,
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value, files } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: files ? files[0] : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    try {
      setLoading(true);

      const data = new FormData();

      data.append("name", formData.name);
      data.append("age", formData.age);
      data.append("email", formData.email);
      data.append("phone", formData.phone);
      data.append("illnessHistory", formData.illnessHistory);
      data.append("surgeryHistory", formData.surgeryHistory);
      data.append("password", formData.password);

      if (formData.profileImage) {
        data.append("profileImage", formData.profileImage);
      }

      const response = await fetch(
        `${import.meta.env.VITE_API_URL}/api/patients/signup`,
        {
          method: "POST",
          body: data,
        }
      );

      const result = await response.json();

      console.log("Patient Signup Response:", result);

      if (!response.ok) {
        alert(result.message || "Signup failed");
        return;
      }

      alert("Patient account created successfully");

      navigate("/patient/login");
    } catch (error) {
      console.error("Patient signup error:", error);
      alert("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">

      <div className="auth-card">

        <h1>Patient Registration</h1>

        <p className="auth-subtitle">
          Create your patient account
        </p>

        <form onSubmit={handleSubmit}>

          <div className="form-group">
            <label>Profile Picture</label>

            <input
              type="file"
              name="profileImage"
              accept="image/*"
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>Name</label>

            <input
              type="text"
              name="name"
              placeholder="Enter your name"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Age</label>

            <input
              type="number"
              name="age"
              placeholder="Enter your age"
              min="1"
              value={formData.age}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Email</label>

            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Phone Number</label>

            <input
              type="tel"
              name="phone"
              placeholder="Enter phone number"
              value={formData.phone}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>History of Illness</label>

            <textarea
              name="illnessHistory"
              placeholder="Example: Diabetes, Asthma, Migraine"
              value={formData.illnessHistory}
              onChange={handleChange}
              rows="4"
            />

            <small>
              Separate multiple illnesses using comma (,)
            </small>
          </div>

          <div className="form-group">
            <label>History of Surgery</label>

            <textarea
              name="surgeryHistory"
              placeholder="Example: Appendix surgery in 2022"
              value={formData.surgeryHistory}
              onChange={handleChange}
              rows="4"
            />
          </div>

          <div className="form-group">
            <label>Password</label>

            <input
              type="password"
              name="password"
              placeholder="Enter password"
              value={formData.password}
              onChange={handleChange}
              autoComplete="new-password"
              required
            />
          </div>

          <div className="form-group">
            <label>Confirm Password</label>

            <input
              type="password"
              name="confirmPassword"
              placeholder="Confirm password"
              value={formData.confirmPassword}
              onChange={handleChange}
              autoComplete="new-password"
              required
            />
          </div>

          <button
            type="submit"
            className="auth-button"
            disabled={loading}
          >
            {loading ? "Creating Account..." : "Create Account"}
          </button>

        </form>

        <p className="auth-footer">
          Already have an account?{" "}
          <Link to="/patient/login">
            Login
          </Link>
        </p>

      </div>

    </div>
  );
}

export default PatientSignup;