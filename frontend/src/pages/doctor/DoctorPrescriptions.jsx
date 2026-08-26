import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function DoctorPrescriptions() {

	const navigate = useNavigate();

	const [consultations, setConsultations] = useState([]);
	const [loading, setLoading] = useState(true);

	const token = localStorage.getItem("doctorToken");

	const handleSendPrescription = async (consultationId) => {
		try {
			const token = localStorage.getItem("doctorToken");

			const response = await fetch(
				`${import.meta.env.VITE_API_URL}/api/consultations/${consultationId}/send-prescription`,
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

	const fetchConsultations = async () => {
		try {
			const response = await fetch(
				`${import.meta.env.VITE_API_URL}/api/consultations/doctor`,
				{
					headers: {
						Authorization: `Bearer ${token}`,
					},
				}
			);

			const data = await response.json();

			console.log("Doctor Consultations:", data);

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

	useEffect(() => {
		fetchConsultations();
	}, []);

	if (loading) {
		return (
			<div className="loading">
				Loading consultations...
			</div>
		);
	}

	return (
		<div className="prescription-page">

			<div className="prescription-header">
				<div>
					<h1>Consultations & Prescriptions</h1>
					<p>View patient consultations and manage prescriptions.</p>
				</div>
			</div>

			{consultations.length === 0 ? (
				<div className="empty-state">
					<h3>No consultations yet</h3>
					<p>Patient consultations will appear here.</p>
				</div>
			) : (
				<div className="consultation-list">

					{consultations.map((consultation) => (
						<div
							className="consultation-card"
							key={consultation._id}
						>

							{/* Patient Information */}

							<div className="patient-info">

								<div className="patient-avatar">
									{consultation.patient?.name
										?.charAt(0)
										?.toUpperCase()}
								</div>

								<div>
									<h2>
										{consultation.patient?.name || "Patient"}
									</h2>

									<p>
										{consultation.patient?.email}
									</p>
								</div>

							</div>


							{/* Consultation Details */}

							<div className="consultation-details">

								<div className="detail-box">
									<span>Age</span>
									<strong>
										{consultation.patient?.age || "-"}
									</strong>
								</div>

								<div className="detail-box">
									<span>Phone</span>
									<strong>
										{consultation.patient?.phone || "-"}
									</strong>
								</div>

								<div className="detail-box">
									<span>Status</span>
									<strong className="status">
										{consultation.status}
									</strong>
								</div>

							</div>


							{/* Medical History */}

							<div className="medical-section">

								<h3>Current Illness</h3>

								<p>
									{consultation.currentIllnessHistory ||
										"No information provided"}
								</p>

							</div>


							<div className="medical-grid">

								<div>
									<h4>Recent Surgery</h4>

									<p>
										{consultation.recentSurgery || "None"}
									</p>
								</div>


								<div>
									<h4>Surgery Time Span</h4>

									<p>
										{consultation.surgeryTimeSpan || "N/A"}
									</p>
								</div>


								<div>
									<h4>Diabetic Status</h4>

									<p>
										{consultation.diabeticStatus}
									</p>
								</div>


								<div>
									<h4>Allergies</h4>

									<p>
										{consultation.allergies || "None"}
									</p>
								</div>

							</div>


							{/* Prescription */}

							<div className="prescription-section">

								<h3>Prescription</h3>

								{consultation.prescription?.careToBeTaken ? (
									<div className="existing-prescription">

										<p>
											<strong>Care to be taken:</strong>
										</p>

										<p>
											{consultation.prescription.careToBeTaken}
										</p>

										<p>
											<strong>Medicines:</strong>
										</p>

										<p>
											{consultation.prescription.medicines ||
												"No medicines prescribed"}
										</p>

									</div>
								) : (
									<p className="no-prescription">
										Prescription not written yet.
									</p>
								)}

								<div className="prescription-actions">

									{consultation.prescription?.pdfUrl && (
										<button
											className="view-pdf-button"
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
											className="send-prescription-button"
											onClick={() =>
												handleSendPrescription(consultation._id)
											}
										>
											{consultation.prescription?.sentToPatient
												? "Sent to Patient"
												: "Send to Patient"}
										</button>
									)}

									{/* <button
										className="prescription-button"
										onClick={() =>
											navigate("/doctor/prescription", {
												state: { consultation },
											})
										}
									>
										{consultation.prescription?.careToBeTaken
											? "Edit Prescription"
											: "Write Prescription"}
									</button> */}
									<button
										className="done-button"
										onClick={() => navigate("/doctor/profile")}
									>
										Done
									</button>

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