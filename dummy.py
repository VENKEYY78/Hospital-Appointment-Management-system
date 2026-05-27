/*
import { useState, useEffect } from "react"

import api from "../services/api"

import { useLocation } from "react-router-dom"

import "./index.css"

const BookAppointment = () => {

    const location = useLocation()

    const doctor = location.state

    const token = localStorage.getItem("token")

    const [slots, setSlots] = useState([])

    const [selectedSlot, setSelectedSlot] = useState("")

    const [appointmentDate, setAppointmentDate] = useState("")


    useEffect(() => {

        generateSlots()

    }, [])


    const generateSlots = () => {

        const startHour = 9

        const endHour = 21

        const generatedSlots = []

        for (let hour = startHour; hour < endHour; hour++) {

            generatedSlots.push(`${hour}:00`)

            generatedSlots.push(`${hour}:30`)
        }

        setSlots(generatedSlots)
    }


    const onClickSelectSlot = (slot) => {
        setSelectedSlot(slot)
    }


    const onClickConfirmAppointment = async () => {

        if (!appointmentDate || !selectedSlot) {

            alert("Please Select Date And Slot")

            return
        }

        try {

            const appointmentData = {

                doctor_id: doctor.id,

                appointment_date: appointmentDate,

                appointment_time: selectedSlot
            }

            const response = await api.post(

                "/bookappointment/",

                appointmentData,

                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            )

            alert(response.data.message)
        }

        catch (error) {
            alert(error.response.data.detail)
        }
    }


    return (

        <div className="book-appointment-main-container">

            <h1 className="book-appointment-heading">

                {doctor.doctorName}

            </h1>


            <div className="date-container">

                <label className="date-label">
                    Select Date
                </label>

                <input
                    type="date"
                    className="date-input"
                    value={appointmentDate}
                    onChange={(e) =>
                        setAppointmentDate(e.target.value)
                    }
                />

            </div>


            <div className="slots-main-container">

                <h1 className="slots-heading">
                    Available Slots
                </h1>

                <div className="slots-container">

                    {
                        slots.map(eachSlot => (

                            <button

                                key={eachSlot}

                                className={
                                    selectedSlot === eachSlot
                                        ? "selected-slot-button"
                                        : "slot-button"
                                }

                                type="button"

                                onClick={() =>
                                    onClickSelectSlot(eachSlot)
                                }
                            >

                                {eachSlot}

                            </button>
                        ))
                    }

                </div>

            </div>


            <button
                className="confirm-appointment-button"
                type="button"
                onClick={onClickConfirmAppointment}
            >
                Confirm Appointment
            </button>

        </div>
    )
}

export default BookAppointment */