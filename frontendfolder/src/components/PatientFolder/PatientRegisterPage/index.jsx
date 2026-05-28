import { useState } from "react";

import { useNavigate } from "react-router-dom";

import api from "../../services/api";

import "./index.css";

const PatientRegisterPage = () => {
    const [patientName, setPatientName] = useState("");
    const [patientAge, setPatientAge] = useState("");
    const [patientGender, setPatientGender] = useState("");
    const [patientMailId, setPatientMailId] = useState("");
    const [patientPhoneNumber, setPatientPhoneNumber] = useState("");
    const [registrationStatus, setRegistrationStatus] = useState("");
    const [errorMessage, setErrorMessage] = useState("");
    const navigate = useNavigate();

    const SubmitPatientRegisterDetails = async (e) => {
        e.preventDefault();
        setErrorMessage("");
        setRegistrationStatus("");
        if ((patientName==="" || patientAge === "" || patientGender === "" || patientMailId === "" || patientPhoneNumber === ""   )) {
            setErrorMessage("Please fill in all the fields.");
            return;
        }
        const patientData = {
            patientName,
            patientAge,
            patientGender,
            patientMailId,
            patientPhoneNumber
        };

        try {
            const response = await api.post("/patient_register", patientData);
            setRegistrationStatus(response.data.Message);
            setPatientName("");
            setPatientAge("");
            setPatientGender("");
            setPatientMailId("");
            setPatientPhoneNumber("");
           
        } catch (error) {
            const msg = error.response?.data?.detail?.[0].Message || "An error occurred during registration.";
            setErrorMessage(msg);}
    };


    return (
        <>
            <div className="patient-register-page-main-bg-container">
                <h2 className="patient-register-page-title">Patient Registration</h2>
                <p className="patient-register-page-description">Please fill in the form to register as a patient.</p>
                <p>
                    Go to<a href="/hospital_welcome"> Hospital Welcome Page</a>
                    </p>
                <form className="patient-register-form-container" onSubmit={SubmitPatientRegisterDetails} > 
                    <div className="patient-name-container">
                        <label className="patient-register-form-label" htmlFor="name">
                            Name:
                        </label>
                        <input
                            className="patient-register-form-name-input"
                            type="text"
                            id="name"
                            value={patientName  }
                            onChange={(e) => setPatientName(e.target.value)}
                        />
                    </div>
                    <div className="patient-age-container">
                        <label className="patient-register-form-label" htmlFor="age">
                            Age:
                        </label>
                        <input
                            className="patient-register-form-age-input"
                            type="number"
                            id="age"
                            value={patientAge}
                            onChange={(e) => setPatientAge(e.target.value)}
                        />
                    </div>
                    <div className="patient-gender-container">
                        <label className="patient-register-form-label" htmlFor="gender">
                            Gender:
                        </label>
                        <select
                            className="patient-register-form-gender-input"
                            id="gender"
                            value={patientGender}
                            onChange={(e) => setPatientGender(e.target.value)}
                        >
                            <option value="">Select Gender</option>
                            <option value="male">Male</option>
                            <option value="female">Female</option>
                            <option value="other">Other</option>
                        </select>
                    </div>
                    <div className="patient-email-container">
                        <label className="patient-register-form-label" htmlFor="email">
                            Email:
                        </label>
                        <input
                            className="patient-register-form-email-input"
                            type="email"
                            id="email"
                            value={patientMailId}
                            onChange={(e) => setPatientMailId   (e.target.value)}
                        />
                    </div>
                    <div className="patient-phone-number-container">
                        <label className="patient-register-form-label" htmlFor="phoneNumber">
                            Phone Number:
                        </label>
                        <input
                            className="patient-register-form-phone-number-input"
                            type="tel"
                            id="phoneNumber"
                            value={patientPhoneNumber}
                            onChange={(e) => setPatientPhoneNumber(e.target.value)}
                        />
                    </div>
                    <div className="patient-register-form-button-container">
                        {registrationStatus ?
                            <p className="patient-register-success-message">{registrationStatus}</p>
                            : <p className="patient-register-error-message">{errorMessage}</p> }
        
                        <button className="patient-register-form-button" type="submit">
                            Register
                        </button>
                        <p className="patient-register-form-instruction">
                            Already registered? <a href="/patient_login">Login here</a>
                        </p>
                    </div>
                </form>
            </div>
        </>
    );
};

export default PatientRegisterPage;
  




