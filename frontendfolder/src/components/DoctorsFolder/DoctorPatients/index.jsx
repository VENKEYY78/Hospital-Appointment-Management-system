import { useEffect, useState } from "react";

import api from "../../services/api";

import "./index.css";

const DoctorPatients = () => {
    const [patients, setPatients] = useState([]);
    const [errorMsg, setErrorMsg] = useState("");
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const token = localStorage.getItem("token");

        if (!token) {
            window.location.href =
                "/hospital_welcome";

            return;
        }

        api.get("/doctor_appointments/")
            .then((response) => {
                console.log(
                    "Doctor's Patients:",
                    response.data
                );

                setPatients(
                    response.data.appointments
                );

                setLoading(false);
            })
            .catch((error) => {
                console.error(
                    "Error fetching doctor's patients:",
                    error
                );

                const errorMessage =
                    error.response?.data?.detail ||
                    "Error fetching doctor's patients";

                setErrorMsg(errorMessage);

                setLoading(false);
            });
    }, []);

    const formatTime = (seconds) => {
        const hours = Math.floor(
            seconds / 3600
        );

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

    const updateAppointmentStatus = async (
        appointmentId,
        status
    ) => {
    
        try {
    
            await api.put(
                `/update_appointment_status/${appointmentId}`,
                {
                    appointment_status: status
                }
            );
    
            setPatients((prevPatients) =>
                prevPatients.map((patient) =>
                    patient.id === appointmentId
                        ? {
                              ...patient,
                              appointment_status: status
                          }
                        : patient
                )
            );
    
        } catch (error) {
    
            console.log(error);
    
        }
    };



    return (
        <div className="doctor-patients-main-bg-container">
            <h1 className="doctor-patients-heading">
                Your Patients
            </h1>

            {loading ? (
                <p className="loading-text">
                    Loading...
                </p>
            ) : errorMsg ? (
                <p className="error-msg">
                    {errorMsg}
                </p>
            ) : patients.length === 0 ? (
                <p className="no-patients-text">
                    No patients found.
                </p>
            ) : (
                <ul className="patients-list">
                    {patients.map((patient) => (
                        <li
                            key={patient.id}
                            className="patient-item"
                        >
                            <h3 className="patient-name">
                                {
                                    patient.patientName
                                }
                            </h3>

                            <p className="patient-detail">
                                Date:{" "}
                                {
                                    patient.appointment_date
                                }
                            </p>

                            <p className="patient-detail">
                                Time:{" "}
                                {formatTime(
                                    patient.appointment_time
                                )}
                            </p>
                                <select
                                    className={`status-select ${String(patient.appointment_status).toLowerCase()}`}
                                    value={patient.appointment_status}
                                    onChange={(e) =>
                                        updateAppointmentStatus(
                                            patient.id,
                                            e.target.value
                                        )
                                    }
                                >

                                <option value="Pending">
                                    Pending
                                </option>

                                <option value="Confirmed">
                                    Confirmed
                                </option>

                                <option value="Completed">
                                    Completed
                                </option>

                                <option value="Cancelled">
                                    Cancelled
                                </option>
                            </select>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
};

export default DoctorPatients;