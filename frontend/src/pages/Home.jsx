import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="home-page">

      {/* ================= NAVBAR ================= */}

      <nav className="navbar">

        {/* LOGO */}
        <Link to="/" className="brand-logo">

          <div className="logo-icon">
            <span>✚</span>
          </div>

          <div className="logo-text">
            Healthy<span>fy</span>
          </div>

        </Link>

        {/* NAV LINKS */}
        <div className="nav-links">

          <Link to="/doctor/login">
            Doctor Login
          </Link>

          <Link to="/patient/login">
            Patient Login
          </Link>

        </div>

      </nav>


      {/* ================= HERO ================= */}

      <section className="hero">

        {/* Decorative background */}
        <div className="hero-circle circle-one"></div>
        <div className="hero-circle circle-two"></div>

        <div className="hero-content">

          {/* BADGE */}

          <div className="hero-badge">
            <span className="badge-dot"></span>
            SECURE ONLINE HEALTHCARE
          </div>


          {/* HEADING */}

          <h1>
            Healthcare made
            <span>simple & accessible.</span>
          </h1>


          {/* DESCRIPTION */}

          <p>
            Connect with qualified doctors, share your medical
            history and receive prescriptions securely from
            anywhere.
          </p>


          {/* BUTTONS */}

          <div className="hero-buttons">

            <Link
              to="/doctor/signup"
              className="primary-btn"
            >
              <span>Doctor Portal</span>
              <span className="button-arrow">→</span>
            </Link>

            <Link
              to="/patient/signup"
              className="secondary-btn"
            >
              <span>Patient Portal</span>
              <span className="button-arrow">→</span>
            </Link>

          </div>


          {/* TRUST SECTION */}

          <div className="trust-section">

            <div className="trust-item">

              <div className="trust-icon">
                ✓
              </div>

              <div>
                <strong>Secure</strong>
                <span>Your data is protected</span>
              </div>

            </div>


            <div className="trust-divider"></div>


            <div className="trust-item">

              <div className="trust-icon">
                ✓
              </div>

              <div>
                <strong>Easy Access</strong>
                <span>Consult from anywhere</span>
              </div>

            </div>


            <div className="trust-divider"></div>


            <div className="trust-item">

              <div className="trust-icon">
                ✓
              </div>

              <div>
                <strong>Digital Rx</strong>
                <span>Get prescriptions online</span>
              </div>

            </div>

          </div>

        </div>

      </section>

    </div>
  );
}

export default Home;