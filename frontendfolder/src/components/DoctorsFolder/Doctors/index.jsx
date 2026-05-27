import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { jwtDecode } from "jwt-decode";
import api from "../../services/api";
import { FaUserDoctor } from "react-icons/fa6";
import "./index.css";

const Doctors = () => {
    const [doctorsList, setDoctorsList] = useState([]);
    const [errorMsg, setErrorMsg] = useState("");
    const navigate = useNavigate();
    
    const token = localStorage.getItem("token");
    const Decode = token ? jwtDecode(token) : null;
    const userRole = Decode?.userRole;
    const userId =
    Decode?.sub ||
    Decode?.admin_id ||
    Decode?.patient_id;
    
    useEffect(() => {
        if (!token) {
            navigate("/hospital_welcome");
            return;
        }

        api.get("/get_all_doctors", {
            headers: {
                Authorization: `Bearer ${token}`
            }
        })
        .then((response) => {
            setDoctorsList(response.data.Doctors_List || []);
        })
        .catch((error) => {
            setErrorMsg(error.response?.data?.detail || "Failed to fetch doctors");
        });
    }, [token, navigate]);

    if (!Decode) return null;

    const isAdmin = userRole === "Admin";
    const isDoctor = userRole === "Doctor";
    const isPatient = userRole === "Patient";

    const visibleDoctors = doctorsList.filter(doctor => {
        if (isDoctor) {
            return String(userId) === String(doctor.id);
        }
        return true;
    });

    const renderActionButton = (doctor) => {
        if (isAdmin) {
            return <button className="get-appointment-button" type="button" onClick={() => navigate(`/home_page/admin/view_doctor_schedule/${doctor.id}`)}>View Schedule</button>;
        }
        if (isDoctor) {
            return <button className="get-appointment-button" type="button" onClick={() => navigate("/home_page/doctor/patient_list")}>View Patients</button>;
        }
        if (isPatient) {
            return <button className="get-appointment-button" type="button" onClick={() => navigate(`/home_page/patient/bookappointment/doctor/${doctor.id}`)}>Book Appointment</button>;
        }
        return null;
    };

    return (
        <div className="patient-page-main-bg-container">
            {errorMsg ? (
                <p className="error-message">{errorMsg}</p>
            ) : (
                <ul className="doctors-cards-list-container">
                    {visibleDoctors.map((eachDoctor) => (
                        <li className="each-doctor-card" key={eachDoctor.id}>
                            <FaUserDoctor className="doctor-icon" />
                            
                            {isAdmin && (
                                <h1 className="doctor-name">
                                    Doctor ID: <strong>{eachDoctor.id}</strong>
                                </h1>
                            )}
                            
                            <h1 className="doctor-name">{eachDoctor.doctorName}</h1>
                            <h1 className="doctor-type">{eachDoctor.doctorSpecialization}</h1>
                            
                            {renderActionButton(eachDoctor)}
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
};

export default Doctors;
