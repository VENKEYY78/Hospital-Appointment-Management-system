import { useEffect, useState } from "react";

import { useNavigate, useParams } from "react-router-dom";

import api from "../../services/api";

import "./index.css";

const DoctorSchedule = () => {
    const [appointments, setAppointments] = useState([]);
    const [doctorName, setDoctorName] = useState("");
    const [errorMsg, setErrorMsg] = useState("");
    const [loading, setLoading] = useState(true);

    const { doctorId } = useParams();

    useEffect(() => {
        getDoctorSchedule();
    }, []);

    const getDoctorSchedule = async () => {
        try {
            const response = await api.get(
                `/get_doctor_schedule/${doctorId}`
            );

            setAppointments(
                response.data.schedule
            );

            if (
                response.data.schedule.length > 0
            ) {
                setDoctorName(
                    response.data.schedule
                        .doctorName
                );
            }

            setLoading(false);
        } catch (error) {
            const errorMessage =
                error.response?.data?.detail ||
                "Failed to fetch doctor schedule.";

            setErrorMsg(errorMessage);

            setLoading(false);
        }
    };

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

    return (
        <div className="doctor-schedule-main-bg-container">
            <h1 className="doctor-schedule-page-heading">
                Dr. {doctorName} Schedule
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
                <p className="no-schedule-text">
                    No schedule found.
                </p>
            ) : (
                <div className="schedule-container">
                    {appointments.map(
                        (appointment) => (
                            <div
                                key={appointment.id}
                                className="schedule-card"
                            >
                                <h3 className="patient-name">
                                    {
                                        appointment.patientName
                                    }
                                </h3>

                                <p className="schedule-detail">
                                    Date:{" "}
                                    {
                                        appointment.appointment_date
                                    }
                                </p>

                                <p className="schedule-detail">
                                    Time:{" "}
                                    {formatTime(
                                        appointment.appointment_time
                                    )}
                                </p>

                                <p className="schedule-detail">
                                    Status:{" "}
                                    <span
                                        className={`appointment-status ${appointment.appointment_status.toLowerCase()}`}
                                    >
                                        {
                                            appointment.appointment_status
                                        }
                                    </span>
                                </p>
                            </div>
                        )
                    )}
                </div>
            )}
        </div>
    );
};

export default DoctorSchedule;