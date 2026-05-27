
import { Routes, Route } from "react-router-dom";

import ProtectedRoute from "../ProtectedRoute";

import { jwtDecode } from "jwt-decode";

import Navbar from "../Navbar";

import Doctors from "../DoctorsFolder/Doctors";

import PatientAppointments from "../PatientFolder/PatientAppointments";

import DoctorPatients from "../DoctorsFolder/DoctorPatients";

import DoctorSchedule from "../DoctorsFolder/DoctorSchedule";

import BookAppointment from "../BookAppointment";

import AddDoctors from "../AddDoctors";

import "./index.css"



const HomePage = () => {
    
    const token = localStorage.getItem("token")
    const Decode = jwtDecode(token)


    return (
        <>
            <div className="homepage-layout-container">
                <div className="navbar-container">
                    <Navbar />
                </div>
                <div className="homepage-content-body">
                    <Routes>
                        {Decode.userRole === "Admin" && (
                            <>
                           
                                <Route path="/" element={
                                    <ProtectedRoute>
                                        <Doctors />
                                    </ProtectedRoute>
                                }
                                />

                                <Route path="admin/addDoctors" element={
                                    <ProtectedRoute>
                                        <AddDoctors />
                                    </ProtectedRoute>
                                }
                                />
                                <Route path="admin/view_doctor_schedule/:doctorId" element={
                                    <ProtectedRoute>
                                        <DoctorSchedule />  
                                    </ProtectedRoute>
                                }
                                />
                            </>
                        )}
                     
                     {Decode.userRole === "Doctor" && (
                            <>
                                <Route
                                    path="/"
                                    element={
                                        <ProtectedRoute>
                                            <Doctors />
                                        </ProtectedRoute>
                                    }
                                />

                                <Route
                                    path="doctor/patient_list"
                                    element={
                                        <ProtectedRoute>
                                            <DoctorPatients />
                                        </ProtectedRoute>
                                    }
                                />
                            </>
                        )}

                        {Decode.userRole === "Patient" && (
                            <>
                                <Route path="/" element={
                                    <ProtectedRoute>
                                        <Doctors />
                                    </ProtectedRoute>
                                    }
                                />
                                <Route path="patient/appointments" element={
                                    <ProtectedRoute>
                                        <PatientAppointments />
                                    </ProtectedRoute>
                                }
                                />
                                <Route path="patient/bookappointment/doctor/:doctorId" element={
                                    <ProtectedRoute>
                                        <BookAppointment/>
                                    </ProtectedRoute>
                                }
                                />
                            </>
                        )}
                    </Routes>
                </div>
            </div>
        </>
    );
};


export default HomePage;


/*



<div className="admin-page-cards-container">
                                <div className="view-all-doctors">
                                    <h1 className="doctors-heading">View All Doctors</h1>
                                    <p className="paragragh">click to view all doctors and thire Schedules</p>
                                    <button className="view-all-doctors-button" type="button">View All Doctors</button>
                                </div>
                                <div className="">


                                </div>
                            </div>

*/