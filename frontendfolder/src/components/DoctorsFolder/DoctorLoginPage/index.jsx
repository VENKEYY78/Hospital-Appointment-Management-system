import { useState } from "react";

import { useNavigate } from "react-router-dom";

import api from "../../services/api";

import "./index.css"



const DoctorLoginPage = () => {
    const [doctorName, setDoctorName] = useState("");
    const [doctorSpecialization, setDoctorSpecialization] = useState("");
    const [doctorLoginErrorMsg, setDoctorLoginErrorMsg] = useState("");

    const navigate = useNavigate()

    const SubmitDoctorLoginDetails = async (e) => {
        e.preventDefault()
        setDoctorLoginErrorMsg("")
        if ( (doctorName === "") || (doctorSpecialization === "")) {
            setDoctorLoginErrorMsg("Please Fill All Details")
            return;

        }
        const DoctorLoginDetails = {
            doctorName,
            doctorSpecialization,
        }
        try {
            const response = await api.post("/doctor_login", DoctorLoginDetails)
            localStorage.setItem(
                "token",
                response.data.token
            )
            setDoctorName("")
            setDoctorSpecialization("")
            navigate("/home_page")
        } catch (error) {
            const msg = error.response?.data?.detail || "Login Failed Please Try Again"
            setDoctorLoginErrorMsg(msg)
        }
    }
    


    return (
        <>
            <div className="doctor-login-page">
                <h1 className="welcome-doctor">Hello Doctor Please Login Your Details</h1>
                <form className="doctor-login-form-container" onSubmit={SubmitDoctorLoginDetails}>
                    <div className="doctor-name-container">
                    <label className="doctor-name-label" htmlFor="doctorName">Doctor Name</label>
                    <input
                        type="text"
                        placeholder="Enter Doctor Name"
                        className="doctor-name-input"
                        value={doctorName}
                        onChange={(e) => setDoctorName(e.target.value)}
                    />
                    </div>
                    <div className="doctor-specialization-container">
                        <label className="doctor-specialization-label" htmlFor="doctorSpecialization">Doctor Specialization</label> 
                        <input
                            type="text"
                            placeholder="Enter Doctor Specialization"
                            className="doctor-specialization-input"
                            value={doctorSpecialization}
                            onChange={(e) => setDoctorSpecialization(e.target.value)}
                        /> 
                    </div>
                    <div className="doctor-login-button-container">
                        <p className="adding-doctor-error-msg">{doctorLoginErrorMsg}</p>
                        <button className="doctor-login-button" type="submit">Login Doctor</button>                       
                        <h3 className="navigate-to-login-page">  Go to<a href="/hospital_welcome"> Hospital Welcome Page</a></h3>
                    </div>
                </form>
            </div>
        </>

    );
};

export default DoctorLoginPage;

