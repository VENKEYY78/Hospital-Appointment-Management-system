import { useState } from "react";

import { useNavigate } from "react-router-dom";

import api from "../../services/api";

import "./index.css";

const PatientLogin = () => {
    const [patientName, setPatientName] = useState("");
    const [patientMailId, setPatientMailId] = useState("");
    const [patientPhoneNumber, setPatientPhoneNumber] = useState("");
    const [errorMessage, setErrorMessage] = useState("");
    const navigate = useNavigate();

    const SubmitPatientLoginDetails = async (e) => {
        e.preventDefault();
        setErrorMessage("");

        if (!patientMailId || !patientPhoneNumber) {
            setErrorMessage("Please fill in all the fields.");
            return;
        }

        const patientData = {
            patientName,
            patientMailId,
            patientPhoneNumber
        };
        try {
            const response = await api.post("/patient_login", patientData);
            localStorage.setItem("token", response.data.token);
            setPatientName("");
            setPatientMailId("");
            setPatientPhoneNumber("");
            navigate("/home_page");
        } catch (error) {
            const msg = error.response?.data?.detail?.[0].Message || "An error occurred during login.";
            setErrorMessage(msg);
        }
    };

    return (
        <>
            <div className="patient-login-page-main-bg-container">
                <h2 className="patient-login-page-title">Patient Login</h2>
                <form className="patient-login-form-container" onSubmit={SubmitPatientLoginDetails}>
                    <div className="patient-name-container">
                        <label className="patient-login-form-label" htmlFor="name">
                            Name:
                        </label>
                        <input
                            className="patient-login-form-name-input"
                            type="text"
                            id="name"
                            value={patientName}
                            onChange={(e) => setPatientName(e.target.value)}
                        />
                    </div>
                    <div className="patient-email-container">
                        <label className="patient-login-form-label" htmlFor="email">
                            Email:
                        </label>
                        <input
                            className="patient-login-form-email-input"
                            type="email"
                            id="email"
                            value={patientMailId}
                            onChange={(e) => setPatientMailId(e.target.value)}
                        />
                    </div>
                    <div className="patient-phone-container">
                        <label className="patient-login-form-label" htmlFor="phone">
                            Phone Number:
                        </label>
                        <input
                            className="patient-login-form-phone-input"  
                            type="tel"
                            id="phone"
                            value={patientPhoneNumber}
                            onChange={(e) => setPatientPhoneNumber(e.target.value)}
                        />
                    </div>
                    {errorMessage && <p className="error-message">{errorMessage}</p>}
                    <button type="submit" className="patient-login-form-submit-button">
                        Login
                    </button>
                    <button type="button" className="patient-login-form-register-button" onClick={() => navigate("/patient_register_page")}>
                        Register
                    </button>
                    <p className="login_page_login_paragraph">
                    Go to<a href="/hospital_welcome"> Hospital Welcome Page</a>
                    </p>
                </form>
            </div>
        </>
    );
};

export default PatientLogin;