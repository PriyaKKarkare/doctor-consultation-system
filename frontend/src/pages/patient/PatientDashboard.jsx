import { Link, useNavigate } from "react-router-dom";

function PatientDashboard() {
	const navigate = useNavigate();

	const patient = JSON.parse(
		localStorage.getItem("patient")
	);

	const handleLogout = () => {

		// Clear patient session
		localStorage.removeItem("patientToken");
		localStorage.removeItem("patient");

		// Go directly to Home Page
		window.location.replace("/");
	};

	return (
		<div className="dashboard-page">

			<nav className="dashboard-navbar">

				<h2>Healthyfy</h2>

				<button
					className="logout-button"
					onClick={handleLogout}
				>
					Logout
				</button>

			</nav>

			<main className="dashboard-content">

				<div className="welcome-section">

					<h1>
						Welcome, {patient?.name || "Patient"}
					</h1>

					<p>
						Manage your consultations and prescriptions.
					</p>

				</div>

				<div className="dashboard-cards">

					<Link
						to="/patient/doctors"
						className="dashboard-card"
					>
						<div className="dashboard-icon">
							👨‍⚕️
						</div>

						<h2>Find a Doctor</h2>

						<p>
							Browse doctors and consult with a specialist.
						</p>
					</Link>

					<Link
						to="/patient/consultations"
						className="dashboard-card"
					>
						<div className="dashboard-icon">
							📋
						</div>

						<h2>My Consultations</h2>

						<p>
							View your consultations and prescriptions.
						</p>
					</Link>

				</div>

			</main>

		</div>
	);
}

export default PatientDashboard;