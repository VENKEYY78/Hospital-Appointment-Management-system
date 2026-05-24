import { jwtDecode } from 'jwt-decode';

import { useNavigate } from 'react-router-dom';

import { FaHospital } from "react-icons/fa"; 

import "./index.css"

const Navbar = () => {

    const token = localStorage.getItem("token")
    const Decode = jwtDecode(token)

    const navigate = useNavigate()

    const LogoutUser = () => {
        localStorage.removeItem("token")
        navigate("/login_user")
    }
  
    

   

    return (
        <>
            <div className="navbar-main-bg-container">
                <div className="hospital-logo-and-name-container">
                    <FaHospital className="hospital-logo" />
                    <h1 className='hospital-name'>Apollo Hospital</h1>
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
                <div className='logout-button-container'>
                    <button className='logout-button' type='button' onClick={LogoutUser}>Logout</button>
                </div>
            </div>
        </>
    );
};
export default Navbar;






















