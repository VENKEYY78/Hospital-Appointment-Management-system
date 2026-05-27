import { jwtDecode } from 'jwt-decode';

import { IoHome } from "react-icons/io5";


import { useNavigate } from 'react-router-dom';

import { FaHospital } from "react-icons/fa"; 

import "./index.css"

const Navbar = () => {

    const token = localStorage.getItem("token")
    const Decode = jwtDecode(token)

    const navigate = useNavigate()

    const LogoutUser = () => {
        localStorage.removeItem("token")
        navigate("/welcome_to_apollo_hospital")
    }
  
    

   

    return (
        <>
            <div className="navbar-main-bg-container">
                <div className='home-logo-container'>
                    <button className='home-button-logo' type='button' onClick={() => navigate("/home_page")}> <IoHome className='home-logo' /></button>
                <div className="hospital-logo-and-name-container">
                    <FaHospital className="hospital-logo" />
                    <h1 className='hospital-name'>Apollo Hospital</h1>
                </div>
                </div>
                
                <div className="user-container">
                    <h1 className='user-role'>{Decode.userRole}</h1>
                    <h1 className='user-name'>{ Decode.username}</h1>
                </div>
                {Decode.userRole === "Patient" && (
                    <div className='view-appointments-container'>
                        <button className='view-appointments-button' type='button' onClick={() => navigate("/home_page/patient/appointments") }>View Appointments</button>
                    </div>
                )}
                {Decode.userRole === "Admin" && (
                     <div className='view-appointments-container'>
                     <button className='view-appointments-button' type='button' onClick={() => navigate("/home_page/admin/addDoctors") } >Add Doctors</button>
                 </div>
                )}
                <div className='logout-button-container'>
                    <button className='logout-button' type='button' onClick={LogoutUser}>Logout</button>
                </div>
            </div>
        </>
    );
};
export default Navbar;






















