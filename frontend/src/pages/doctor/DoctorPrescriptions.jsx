
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
// import "./DoctorPrescriptions.css";

function DoctorPrescriptions() {
	const navigate = useNavigate();

	const [consultations, setConsultations] = useState([]);
	const [loading, setLoading] = useState(true);

	const token = localStorage.getItem("doctorToken");

	const fetchConsultations = async () => {
		try {
			const response = await fetch(
				`${import.meta.env.VITE_API_URL}/consultations/doctor`,
				{
					headers: {
						Authorization: `Bearer ${token}`,
					},
				}
			);

			const data = await response.json();

			if (response.ok) {
				setConsultations(data.consultations || []);
			} else {
				alert(data.message || "Failed to fetch consultations");
			}
		} catch (error) {
			console.error("Fetch consultations error:", error);
		} finally {
			setLoading(false);
		}
	};

	const handleSendPrescription = async (consultationId) => {
		try {
			const response = await fetch(
				`${import.meta.env.VITE_API_URL}/consultations/${consultationId}/send-prescription`,
				{
					method: "PUT",
					headers: {
						Authorization: `Bearer ${token}`,
					},
				}
			);

			const data = await response.json();

			if (!response.ok) {
				alert(data.message || "Failed to send prescription");
				return;
			}

			alert("Prescription sent to patient successfully");
			fetchConsultations();
		} catch (error) {
			console.error("Send prescription error:", error);
			alert("Something went wrong");
		}
	};

	useEffect(() => {
		fetchConsultations();
	}, []);

	if (loading) {
		return (
			<div className="doctor-prescription-page">
				<div className="doctor-prescription-loading">
					Loading consultations...
				</div>
			</div>
		);
	}

	return (
		<div className="doctor-prescription-page">

			{/* Page Header */}
			<div className="doctor-prescription-header">
				<h1>Consultations & Prescriptions</h1>
				<p>View patient consultations and manage prescriptions.</p>
			</div>

			{/* Empty State */}
			{consultations.length === 0 ? (
				<div className="doctor-prescription-empty">
					<div className="doctor-empty-icon">📋</div>
					<h3>No consultations yet</h3>
					<p>Patient consultations will appear here.</p>
				</div>
			) : (

				/* Consultation List */
				<div className="doctor-prescription-list">

					{consultations.map((consultation) => (
						<div
							className="doctor-prescription-card"
							key={consultation._id}
						>

							{/* Patient Information */}
							<div className="doctor-patient-info">
								<div className="doctor-patient-avatar">
									{consultation.patient?.name?.charAt(0)?.toUpperCase()}
								</div>

								<div>
									<h2>{consultation.patient?.name || "Patient"}</h2>
									<p>{consultation.patient?.email}</p>
								</div>
							</div>

							{/* Consultation Details */}
							<div className="doctor-consultation-details">

								<div className="doctor-detail-box">
									<span>Age</span>
									<strong>{consultation.patient?.age || "-"}</strong>
								</div>

								<div className="doctor-detail-box">
									<span>Phone</span>
									<strong>{consultation.patient?.phone || "-"}</strong>
								</div>

								<div className="doctor-detail-box">
									<span>Status</span>
									<strong className="doctor-consultation-status">
										{consultation.status}
									</strong>
								</div>

							</div>

							{/* Medical History */}
							<div className="doctor-medical-section">
								<h3>Current Illness</h3>
								<p>
									{consultation.currentIllnessHistory ||
										"No information provided"}
								</p>
							</div>

							{/* Medical Information */}
							<div className="doctor-medical-grid">

								<div>
									<h4>Recent Surgery</h4>
									<p>{consultation.recentSurgery || "None"}</p>
								</div>

								<div>
									<h4>Surgery Time Span</h4>
									<p>{consultation.surgeryTimeSpan || "N/A"}</p>
								</div>

								<div>
									<h4>Diabetic Status</h4>
									<p>{consultation.diabeticStatus || "N/A"}</p>
								</div>

								<div>
									<h4>Allergies</h4>
									<p>{consultation.allergies || "None"}</p>
								</div>

							</div>

							{/* Prescription */}
							<div className="doctor-prescription-section">
								<h3>Prescription</h3>

								{consultation.prescription?.careToBeTaken ? (
									<div className="doctor-existing-prescription">

										<p><strong>Care to be taken:</strong></p>
										<p>{consultation.prescription.careToBeTaken}</p>

										<p><strong>Medicines:</strong></p>
										<p>
											{consultation.prescription.medicines ||
												"No medicines prescribed"}
										</p>

									</div>
								) : (
									<p className="doctor-no-prescription">
										Prescription not written yet.
									</p>
								)}

								{/* Actions */}
								<div className="doctor-prescription-actions">

									{consultation.prescription?.pdfUrl && (
										<button
											className="doctor-view-pdf-btn"
											onClick={() =>
												window.open(
													`${import.meta.env.VITE_API_URL}${consultation.prescription.pdfUrl}`,
													"_blank"
												)
											}
										>
											View PDF
										</button>
									)}

									{consultation.prescription?.pdfUrl && (
										<button
											className="doctor-send-prescription-btn"
											disabled={consultation.prescription?.sentToPatient}
											onClick={() =>
												handleSendPrescription(consultation._id)
											}
										>
											{consultation.prescription?.sentToPatient
												? "Sent to Patient"
												: "Send to Patient"}
										</button>
									)}

									<button
										className="doctor-write-prescription-btn"
										onClick={() =>
											navigate("/doctor/prescription", {
												state: { consultation },
											})
										}
									>
										{consultation.prescription?.careToBeTaken
											? "Edit Prescription"
											: "Write Prescription"}
									</button>
									{/* Done Button */}
									{/* <div className="doctor-prescription-done"> */}
										<button
											onClick={() => navigate("/doctor/profile")}
											className="doctor-done-btn"
										>
											Done
										</button>
									{/* </div> */}

								</div>
							</div>

						</div>
					))}

				</div>
			)}

		</div>
	);
}

export default DoctorPrescriptions;
