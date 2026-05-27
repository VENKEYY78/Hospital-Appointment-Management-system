import { useEffect, useState } from "react";

import api from "../../services/api";

import "./index.css";

const PatientAppointments = () => {
    const [appointments, setAppointments] = useState([]);
    const [errorMsg, setErrorMsg] = useState("");
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        getPatientAppointments();
    }, []);

    const getPatientAppointments = async () => {
        try {
            const response = await api.get(
                "/patient_appointments/"
            );

            console.log(response.data.appointments)

            setAppointments(
                response.data.appointments
                
            );
        } catch (error) {
            const errorMessage =
                error.response?.data?.detail ||
                "Failed to fetch appointments.";

            setErrorMsg(errorMessage);
        } finally {
            setLoading(false);
        }
    };

    const formatTime = (seconds) => {
        const hours = Math.floor(seconds / 3600);
    
        const minutes = Math.floor(
            (seconds % 3600) / 60
        );
    
        const ampm =
            hours >= 12 ? "PM" : "AM";
    
        const formattedHours =
            hours % 12 || 12;
    
        const formattedMinutes =
            String(minutes).padStart(2, "0");
    
        return `${formattedHours}:${formattedMinutes} ${ampm}`;
    };

    return (
        <div className="patient-appointments-main-bg-container">
            <h1 className="appointments-page-heading">
                Your Appointments
            </h1>

            {loading ? (
                <p className="loading-text">
                    Loading...
                </p>
            ) : errorMsg ? (
                <p className="error-message">
                    {errorMsg}
                </p>
            ) : appointments.length === 0 ? (
                <p className="no-appointments-text">
                    No appointments found.
                </p>
            ) : (
                <div className="appointments-container">
                    {appointments.map(
                        (eachAppointment) => (
                            <div
                                key={eachAppointment.id}
                                className="appointment-card"
                            >
                                <h1 className="doctor-name">
                                    {
                                        eachAppointment.doctorName
                                    }
                                </h1>

                                <p className="appointment-detail">
                                    <span>
                                        Date:
                                    </span>{" "}
                                    {
                                        eachAppointment.appointment_date
                                    }
                                </p>

                                <p className="appointment-detail">
                                    <span>
                                        Time:
                                    </span>{" "}
                                    {formatTime(
                                        eachAppointment.appointment_time
                                    )}
                                </p>

                                <div className="confirmation-buttons-container ">
                                    <button
                                        className="cancel-appointment-button"
                                        type="button"
                                    >
                                        <span
                                            className={`appointment-status ${eachAppointment.appointment_status.toLowerCase()}`}
                                        >
                                            {eachAppointment.appointment_status}
                                        </span>
                                    </button>  
                                </div>
                            </div>
                            
                        )
                    )}
                </div>     
            )}
        </div>
    );
};

export default PatientAppointments;