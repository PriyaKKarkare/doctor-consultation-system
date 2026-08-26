import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../../services/api";

function DoctorSignup() {

  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    specialty: "",
    email: "",
    phone: "",
    experience: "",
    password: "",
    confirmPassword: "",
    profileImage: null,
  });

  const [loading, setLoading] = useState(false);

  const [error, setError] = useState("");

  const [success, setSuccess] = useState("");


  // ============================
  // INPUT CHANGE
  // ============================

  const handleChange = (e) => {

    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

  };


  // ============================
  // IMAGE CHANGE
  // ============================

  const handleImageChange = (e) => {

    const file = e.target.files[0];

    setFormData((prev) => ({
      ...prev,
      profileImage: file,
    }));

  };


  // ============================
  // SUBMIT
  // ============================

  const handleSubmit = async (e) => {

    e.preventDefault();

    setError("");

    setSuccess("");


    // Password check

    if (
      formData.password !==
      formData.confirmPassword
    ) {

      setError(
        "Passwords do not match"
      );

      return;
    }


    // Image check

    if (!formData.profileImage) {

      setError(
        "Please select profile picture"
      );

      return;
    }


    try {

      setLoading(true);


      // FormData

      const data = new FormData();

      data.append(
        "name",
        formData.name
      );

      data.append(
        "specialty",
        formData.specialty
      );

      data.append(
        "email",
        formData.email
      );

      data.append(
        "phone",
        formData.phone
      );

      data.append(
        "experience",
        formData.experience
      );

      data.append(
        "password",
        formData.password
      );

      data.append(
        "profileImage",
        formData.profileImage
      );


      // ============================
      // BACKEND CALL
      // ============================

      const response =
        await api.post(
          "/doctors/signup",
          data
        );


      console.log(
        "Signup response:",
        response.data
      );


      setSuccess(
        "Doctor account created successfully!"
      );


      // Redirect

      setTimeout(() => {

        navigate(
          "/doctor/login"
        );

      }, 1500);


    } catch (error) {

      console.error(
        "Signup error:",
        error
      );


      setError(
        error.response?.data?.message ||
        "Signup failed"
      );

    } finally {

      setLoading(false);

    }

  };


  return (

    <div className="auth-page">

      <div className="auth-card">

        <h1>
          Doctor Registration
        </h1>

        <p className="auth-subtitle">
          Create your doctor account
        </p>


        {/* SUCCESS */}

        {success && (

          <div className="success-message">
            {success}
          </div>

        )}


        {/* ERROR */}

        {error && (

          <div className="error-message">
            {error}
          </div>

        )}


        <form
          onSubmit={handleSubmit}
        >


          {/* PROFILE */}

          <div className="form-group">

            <label>
              Profile Picture
            </label>

            <input
              type="file"
              accept="image/jpeg,image/png,image/webp"
              onChange={handleImageChange}
              required
            />

          </div>


          {/* NAME */}

          <div className="form-group">

            <label>
              Full Name
            </label>

            <input
              type="text"
              name="name"
              placeholder="Dr. John Smith"
              value={formData.name}
              onChange={handleChange}
              required
            />

          </div>


          {/* SPECIALTY */}

          <div className="form-group">

            <label>
              Specialty
            </label>

            <input
              type="text"
              name="specialty"
              placeholder="Cardiologist"
              value={formData.specialty}
              onChange={handleChange}
              required
            />

          </div>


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


          {/* PHONE */}

          <div className="form-group">

            <label>
              Phone Number
            </label>

            <input
              type="tel"
              name="phone"
              placeholder="9876543210"
              value={formData.phone}
              onChange={handleChange}
              required
            />

          </div>


          {/* EXPERIENCE */}

          <div className="form-group">

            <label>
              Years of Experience
            </label>

            <input
              type="number"
              name="experience"
              placeholder="e.g. 5.5"
              min="0"
              step="0.1"
              value={formData.experience}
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
              placeholder="Enter password"
              value={formData.password}
              onChange={handleChange}
              required
            />

          </div>


          {/* CONFIRM PASSWORD */}

          <div className="form-group">

            <label>
              Confirm Password
            </label>

            <input
              type="password"
              name="confirmPassword"
              placeholder="Confirm password"
              value={formData.confirmPassword}
              onChange={handleChange}
              required
            />

          </div>


          {/* BUTTON */}

          <button
            type="submit"
            className="auth-button"
            disabled={loading}
          >

            {loading
              ? "Creating Account..."
              : "Create Account"}

          </button>

        </form>


        {/* LOGIN */}

        <p className="login-link">

          Already have an account?

          <Link to="/doctor/login">
            Login
          </Link>

        </p>

      </div>

    </div>

  );

}

export default DoctorSignup;