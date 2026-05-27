import { useState } from "react";

import api from "../services/api";

import "./index.css"

const AddDoctors = () => { 
    const [doctorName, setDoctorName] = useState("");
    const [doctorSpecialization, setDoctorSpecialization] = useState("")
    const [addingDoctorErrorMsg, setAddingDoctorErrorMsg] = useState("")
    const [doctorAddedSuccessMsg, setDoctorAddedSuccessMsg] = useState("")
    
    const AddingDoctorDetails = async (e) => {
        setAddingDoctorErrorMsg("")
        setDoctorAddedSuccessMsg("")
        e.preventDefault()
        if ((doctorName === "") || (doctorSpecialization === "")){
            setAddingDoctorErrorMsg("Please Fill All Details")
            return
        }
        const DoctorDetails = {
            doctorName,
            doctorSpecialization,
        }
        console.log(DoctorDetails)
        try {
            const response = await api.post("/add_doctors", DoctorDetails)
            setDoctorName("")
            setDoctorSpecialization("")
            setDoctorAddedSuccessMsg(response.data.Message)
        } catch (error) {
            const msg = Error.response?.data?.detail || "Adding Doctor Failed. Please Try Again"
            setAddingDoctorErrorMsg(msg)
        }
       
        
    }

    return (
    <>
        <div className="add-doctor-main-bg-container">
            <form className="add-doctors-form-container" onSubmit={AddingDoctorDetails}>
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
                <div className="add-doctor-button-container">
                        {doctorAddedSuccessMsg ? <p className="adding-doctor-error-msg success-msg">{doctorAddedSuccessMsg}</p> :
                         <p className="adding-doctor-error-msg">{addingDoctorErrorMsg}</p>
                        }
                    <button className="add-doctor-button" type="submit">Add Doctor</button>
                </div>
            </form>
        </div>
    </>
);
};

export default AddDoctors;


