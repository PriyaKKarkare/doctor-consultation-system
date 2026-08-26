import { useState } from "react";
import {
	useLocation,
	useNavigate,
} from "react-router-dom";

function Consultation() {
	const location = useLocation();
	const navigate = useNavigate();

	const doctor = location.state?.doctor;

	const [step, setStep] = useState(1);

	const [formData, setFormData] = useState({
		currentIllnessHistory: "",
		recentSurgery: "",
		surgeryTimeSpan: "",
		diabeticStatus: "",
		allergies: "",
		others: "",
		transactionId: "",
	});

	const [loading, setLoading] = useState(false);

	if (!doctor) {
		return (
			<div className="empty-state">

				<h3>Doctor information not found</h3>

				<button
					className="consult-button"
					onClick={() =>
						navigate("/patient/doctors")
					}
				>
					Back to Doctors
				</button>

			</div>
		);
	}

	const handleChange = (e) => {
		const { name, value } = e.target;

		setFormData((prev) => ({
			...prev,
			[name]: value,
		}));
	};

	const nextStep = () => {

		if (step === 1) {

			if (
				!formData.currentIllnessHistory.trim()
			) {
				alert(
					"Current illness history is required"
				);
				return;
			}

		}

		if (step === 2) {

			if (!formData.diabeticStatus) {
				alert(
					"Please select diabetic status"
				);
				return;
			}

		}

		setStep(step + 1);
	};

	const previousStep = () => {
		setStep(step - 1);
	};

	const handleSubmit = async (e) => {
		e.preventDefault();

		// Transaction ID validation
		if (!formData.transactionId.trim()) {
			alert("Transaction ID is required");
			return;
		}

		try {
			setLoading(true);

			const token = localStorage.getItem("patientToken");

			console.log("Patient Token:", token);
			console.log("Doctor ID:", doctor._id);
			console.log("Form Data:", formData);

			if (!token) {
				alert("Patient is not logged in. Please login again.");
				navigate("/patient/login");
				return;
			}

			const response = await fetch(
				`${import.meta.env.VITE_API_URL}/api/consultations`,
				{
					method: "POST",

					headers: {
						"Content-Type": "application/json",
						Authorization: `Bearer ${token}`,
					},

					body: JSON.stringify({
						doctorId: doctor._id,

						currentIllnessHistory:
							formData.currentIllnessHistory,

						recentSurgery:
							formData.recentSurgery,

						surgeryTimeSpan:
							formData.surgeryTimeSpan,

						diabeticStatus:
							formData.diabeticStatus,

						allergies:
							formData.allergies,

						others:
							formData.others,

						transactionId:
							formData.transactionId,
					}),
				}
			);

			console.log(
				"Consultation API status:",
				response.status
			);

			// IMPORTANT:
			// First read response as text
			const responseText = await response.text();

			console.log(
				"Consultation API response:",
				responseText
			);

			let data = {};

			try {
				data = responseText
					? JSON.parse(responseText)
					: {};
			} catch (jsonError) {
				console.error(
					"Response is not JSON:",
					responseText
				);

				alert(
					"Server returned an invalid response. Check backend console."
				);

				return;
			}

			// API error
			if (!response.ok) {
				console.error(
					"Consultation API error:",
					data
				);

				alert(
					data.message ||
					`Failed to submit consultation (${response.status})`
				);

				return;
			}

			console.log(
				"Consultation created successfully:",
				data
			);

			alert("Consultation submitted successfully");

			// IMPORTANT
			navigate("/patient/consultations");

		} catch (error) {

			console.error(
				"Consultation submit error:",
				error
			);

			alert(
				"Unable to submit consultation. Check backend server."
			);

		} finally {

			setLoading(false);

		}
	};

	return (
		<div className="consultation-page">

			<div className="consultation-card">

				<div className="consultation-header">

					<h1>
						Consultation with Dr.{" "}
						{doctor.name}
					</h1>

					<p>
						{doctor.specialty}
					</p>

				</div>

				{/* STEP INDICATOR */}

				<div className="step-indicator">

					<div
						className={
							step >= 1
								? "step active"
								: "step"
						}
					>
						<span>1</span>
						Medical History
					</div>

					<div
						className={
							step >= 2
								? "step active"
								: "step"
						}
					>
						<span>2</span>
						Family History
					</div>

					<div
						className={
							step >= 3
								? "step active"
								: "step"
						}
					>
						<span>3</span>
						Payment
					</div>

				</div>

				<form onSubmit={handleSubmit}>

					{/* STEP 1 */}

					{step === 1 && (

						<div className="consultation-step">

							<h2>
								Step 1 — Medical History
							</h2>

							<div className="form-group">

								<label>
									Current Illness History *
								</label>

								<textarea
									name="currentIllnessHistory"
									value={
										formData.currentIllnessHistory
									}
									onChange={handleChange}
									placeholder="Describe your current illness..."
									rows="6"
									required
								/>

							</div>

							<div className="form-group">

								<label>
									Recent Surgery
								</label>

								<input
									type="text"
									name="recentSurgery"
									value={
										formData.recentSurgery
									}
									onChange={handleChange}
									placeholder="Example: Appendix surgery"
								/>

							</div>

							<div className="form-group">

								<label>
									Surgery Time Span
								</label>

								<input
									type="text"
									name="surgeryTimeSpan"
									value={
										formData.surgeryTimeSpan
									}
									onChange={handleChange}
									placeholder="Example: 2 years ago"
								/>

							</div>

							<div className="consultation-actions">

								<button
									type="button"
									className="consult-button"
									onClick={nextStep}
								>
									Next
								</button>

							</div>

						</div>

					)}

					{/* STEP 2 */}

					{step === 2 && (

						<div className="consultation-step">

							<h2>
								Step 2 — Family Medical History
							</h2>

							<div className="form-group">

								<label>
									Diabetic Status *
								</label>

								<div className="radio-group">

									<label>
										<input
											type="radio"
											name="diabeticStatus"
											value="Diabetic"
											checked={
												formData.diabeticStatus ===
												"Diabetic"
											}
											onChange={handleChange}
										/>

										Diabetic
									</label>

									<label>
										<input
											type="radio"
											name="diabeticStatus"
											value="Non-Diabetic"
											checked={
												formData.diabeticStatus ===
												"Non-Diabetic"
											}
											onChange={handleChange}
										/>

										Non-Diabetic
									</label>

								</div>

							</div>

							<div className="form-group">

								<label>
									Any Allergies
								</label>

								<input
									type="text"
									name="allergies"
									value={
										formData.allergies
									}
									onChange={handleChange}
									placeholder="Example: Dust allergy"
								/>

							</div>

							<div className="form-group">

								<label>
									Others
								</label>

								<textarea
									name="others"
									value={
										formData.others
									}
									onChange={handleChange}
									placeholder="Any other medical information..."
									rows="4"
								/>

							</div>

							<div className="consultation-actions">

								<button
									type="button"
									className="cancel-button"
									onClick={previousStep}
								>
									Back
								</button>

								<button
									type="button"
									className="consult-button"
									onClick={nextStep}
								>
									Next
								</button>

							</div>

						</div>

					)}

					{/* STEP 3 */}

					{step === 3 && (

						<div className="consultation-step">

							<h2>
								Step 3 — Payment
							</h2>

							<div className="payment-box">

								<h3>
									Consultation Fee
								</h3>

								<p>
									Scan the QR code below
									to make the payment.
								</p>

								<div className="qr-placeholder">

									<p>
										PAYMENT QR CODE
									</p>

									<span>
										Scan to Pay
									</span>

								</div>

							</div>

							<div className="form-group">

								<label>
									Transaction ID *
								</label>

								<input
									type="text"
									name="transactionId"
									value={
										formData.transactionId
									}
									onChange={handleChange}
									placeholder="Enter payment transaction ID"
									required
								/>

							</div>

							<div className="consultation-actions">

								<button
									type="button"
									className="cancel-button"
									onClick={previousStep}
								>
									Back
								</button>

								<button
									type="submit"
									className="consult-button"
									disabled={loading}
								>
									{loading
										? "Submitting..."
										: "Submit Consultation"}
								</button>

							</div>

						</div>

					)}

				</form>

			</div>

		</div>
	);
}

export default Consultation;