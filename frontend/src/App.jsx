import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import "./App.css";

// Doctor Pages
import DoctorSignup from "./pages/doctor/DoctorSignup";
import DoctorLogin from "./pages/doctor/DoctorLogin";
import DoctorProfile from "./pages/doctor/DoctorProfile";
import DoctorPrescriptions from "./pages/doctor/DoctorPrescriptions";
import DoctorPrescriptionForm from "./pages/doctor/DoctorPrescriptionForm";

// Patient Pages
import PatientSignup from "./pages/patient/PatientSignup";
import PatientLogin from "./pages/patient/PatientLogin";
import Doctors from "./pages/patient/Doctors";
import Consultation from "./pages/patient/Consultation";
import PatientConsultations from "./pages/patient/PatientConsultations";
import PatientDashboard from "./pages/patient/patientDashboard";

function App() {
  return (
    <BrowserRouter>

      <Routes>

        {/* ================= HOME ================= */}

        <Route
          path="/"
          element={<Home />}
        />


        {/* ================= DOCTOR ================= */}

        <Route
          path="/doctor/signup"
          element={<DoctorSignup />}
        />

        <Route
          path="/doctor/login"
          element={<DoctorLogin />}
        />

        <Route
          path="/doctor/profile"
          element={<DoctorProfile />}
        />

        <Route
          path="/doctor/prescriptions"
          element={<DoctorPrescriptions />}
        />

        <Route
          path="/doctor/prescription/"
          element={<DoctorPrescriptionForm />}
        />


        {/* ================= PATIENT ================= */}

        <Route
          path="/patient/signup"
          element={<PatientSignup />}
        />

        <Route
          path="/patient/login"
          element={<PatientLogin />}
        />

        <Route
          path="/patient/dashboard"
          element={<PatientDashboard />}
        />

        <Route
          path="/patient/doctors"
          element={<Doctors />}
        />

        <Route
          path="/patient/consultation/:doctorId"
          element={<Consultation />}
        />

        <Route
          path="/patient/consultations"
          element={<PatientConsultations />}
        />

      </Routes>

    </BrowserRouter>
  );
}

export default App;