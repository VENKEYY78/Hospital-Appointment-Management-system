
/*
import { Routes, Route } from "react-router-dom";

import ProtectedRoute from "../ProtectedRoute";

import { jwtDecode } from "jwt-decode";

import Navbar from "../Navbar";

import Doctors from "../Doctors";

import PatientAppointments from "../PatientAppointments";

import "./index.css"

import BookAppointment from "../BookAppointment";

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
                            <Route path="/" element={
                                <ProtectedRoute>
                                    <Doctors />
                                </ProtectedRoute>
                            }
                        />
                            )}
                {Decode.userRole === "Doctor" && (
                   <Route path="/" element={
                    <ProtectedRoute>
                        <Doctors />
                    </ProtectedRoute>
                }
            />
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
                                <Route path="patient/bookappointment" element={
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
*/
