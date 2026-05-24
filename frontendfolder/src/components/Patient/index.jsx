import { useState, useEffect } from "react";

import { useNavigate } from "react-router-dom";

import { jwtDecode } from "jwt-decode";

import api from "../services/api";

import BookAppointment from "../BookAppointment";

import { FaUserDoctor } from "react-icons/fa6";


import "./index.css"


const Doctors = () => {
    const [doctorsList, setDoctorsList] = useState([])
    const [errorMsg, setErrorMsg] = useState("")
    const token = localStorage.getItem("token")
    const Decode = jwtDecode(token)
    const navigate = useNavigate()



    useEffect(() => {
        api.get("/get_all_doctors", {
            headers: {
                Authorization:`Bearer ${token}`
            }
        })
            .then((response) => {
                setDoctorsList(response.data.Doctors_List)
            })
            .catch((error) => {
                setErrorMsg(error.response.data.detail)
        })
    }, [])
    
   

    

    return (
        <div className="patient-page-main-bg-container">
            <ul className="doctors-cards-list-container">
                {doctorsList && doctorsList.map(eachDoctor => (
                    <li className="each-doctor-card" key={eachDoctor.id}>
                        <FaUserDoctor className="doctor-icon"/>
                        <h1 className="doctor-name">{eachDoctor.doctorName}</h1>
                        <h1 className="doctor-type">{eachDoctor.doctorSpecialization}</h1>

                        {Decode.userRole === "Admin" && (
                            <button className="get-appointment-button" type="button">
                                View Schedule
                            </button>
                        )}
                        {}
                       
                        {Decode.userRole === "Patient" && (
                            <button className="get-appointment-button" type="button">
                                Book Appointment
                            </button>
                        )}
                    </li>
                ))}
            </ul>
        </div>
    );
};






export default Doctors;

