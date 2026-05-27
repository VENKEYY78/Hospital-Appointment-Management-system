import { useParams } from "react-router-dom";
import { useState, useEffect } from "react";

import api from "../services/api";

import "./index.css";

const BookAppointment = () => {
    const { doctorId } = useParams();

    const [appointmentDate, setAppointmentDate] = useState("");
    const [slots, setSlots] = useState([]);
    const [selectedSlot, setSelectedSlot] = useState("");
    const [confirmationErrMsg, setConfirmationErrMsg] = useState("");
    const [confirmationSuccMsg, setConfirmationSuccMsg] = useState("");

    const today = new Date();

    const todayDate = `${today.getFullYear()}-${String(
        today.getMonth() + 1
    ).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;

    const selectedDate = appointmentDate
        ? new Date(appointmentDate)
        : null;

    const isToday =
        selectedDate &&
        today.toDateString() === selectedDate.toDateString();

    useEffect(() => {
        generateSlots();
    }, []);

    const generateSlots = () => {
        const startHour = 9;
        const endHour = 18;

        const generatedSlots = [];

        for (let hour = startHour; hour < endHour; hour++) {
            generatedSlots.push(
                `${String(hour).padStart(2, "0")}:00:00`
            );

            generatedSlots.push(
                `${String(hour).padStart(2, "0")}:30:00`
            );
        }

        setSlots(generatedSlots);
    };

    const onClickSelectSlot = (eachSlot) => {
        setSelectedSlot(eachSlot);
    };

    const OnSubmitBookAppointment = async (e) => {
        e.preventDefault();

        setConfirmationErrMsg("");
        setConfirmationSuccMsg("");

        if (!appointmentDate || !selectedSlot) {
            setConfirmationErrMsg(
                "Please select both date and time slot."
            );

            return;
        }

        const slotDetails = {
            doctor_id: Number(doctorId),
            appointment_date: appointmentDate,
            appointment_time: selectedSlot,
        };

        try {
            await api.post(
                "/book_appointment/",
                slotDetails
            );

            setAppointmentDate("");
            setSelectedSlot("");

            setConfirmationSuccMsg(
                "Appointment booked successfully!"
            );
        } catch (error) {
            console.log(error.response?.data);

            const errorMsg =
                error.response?.data?.detail?.[0]?.msg ||
                error.response?.data?.detail ||
                "Failed to book appointment. Please try again.";

            setConfirmationErrMsg(errorMsg);
        }
    };

    return (
        <div className="book-appointment-main-bg-container">
            <h1 className="book-appointment-heading">
                Book Appointment
            </h1>

            <p className="book-appointment-subheading">
                Thank you for choosing our service.
                Please select a date and time slot
                to book your appointment.
            </p>

            <form
                className="book-appointment-form"
                onSubmit={OnSubmitBookAppointment}
            >
                <div className="date-container">
                    <label
                        className="date-label"
                        htmlFor="appointment-date"
                    >
                        Select Date
                    </label>

                    <input
                        type="date"
                        min={todayDate}
                        className="date-input"
                        id="appointment-date"
                        value={appointmentDate}
                        onChange={(e) =>
                            setAppointmentDate(
                                e.target.value
                            )
                        }
                    />
                </div>

                <div className="slots-main-container">
                    <h1 className="slots-heading">
                        Available Slots
                    </h1>

                    <div className="slots-container">
                        {slots.map((eachSlot) => {
                            const [hour, minute] =
                                eachSlot.split(":");

                            const slotTime =
                                new Date();

                            slotTime.setHours(
                                Number(hour)
                            );

                            slotTime.setMinutes(
                                Number(minute)
                            );

                            slotTime.setSeconds(0);

                            const isPastSlot =
                                isToday &&
                                slotTime < today;

                            return (
                                <button
                                    key={eachSlot}
                                    type="button"
                                    disabled={isPastSlot}
                                    className={
                                        isPastSlot
                                            ? "disabled-slot-button"
                                            : selectedSlot ===
                                              eachSlot
                                            ? "selected-slot-button"
                                            : "slot-button"
                                    }
                                    onClick={() =>
                                        onClickSelectSlot(
                                            eachSlot
                                        )
                                    }
                                >
                                    {eachSlot}
                                </button>
                            );
                        })}
                    </div>
                </div>

                <div className="confirm-button-container">
                    <p className="confirmation-error-message">
                        {confirmationErrMsg}
                    </p>

                    <p className="confirmation-success-message">
                        {confirmationSuccMsg}
                    </p>

                    <button
                        className="confirm-appointment-button"
                        type="submit"
                    >
                        Confirm Appointment
                    </button>
                </div>
            </form>
        </div>
    );
};

export default BookAppointment;