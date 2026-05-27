import { useState } from 'react';

import api from '../services/api';

import { useNavigate } from 'react-router-dom';

import './index.css'


const WelcomePage = () => {

    const navigate = useNavigate()
    
    return (
        <>
            <div className='hospital-page-users-login-main-page'>
                <h1 className='login-page-main-heading'>Welcome To Apollo Hospital</h1>
                <div className='users-container'>
                    <div className='Admin-login-card-container'>
                        <h1 className='user-role-heading'>Admin Login</h1>
                        <p className='user-role-description'>Manage hospital staff data, doctor schedules, and oversee complete healthcare system operations.</p>
                        <button className='login-button' type='button' onClick={() => navigate("/hospital_login_page")} >Click To Login</button>
                    </div>
                    <div className='doctor-login-card-container'>
                        <h1 className='user-role-heading'>Doctor Login</h1>
                        <p className='user-role-description'>Access your professional dashboard, check scheduled patient visits, and manage clinical updates.</p>
                        <button className='login-button' type='button' onClick={() => navigate("/doctor_login_page")}>Click To Login</button>
                    </div>
                    <div className='Patient-login-card-container'>
                        <h1 className='user-role-heading'>Patient Login</h1>
                        <p className='user-role-description'>Browse specialized medical experts, manage your calendar, and instantly book consultations.</p>
                        <button className='login-button' type='button' onClick={() => navigate("/patient_register_page")}>Click To Login</button>
                    </div>
                </div>
            </div>
        </>
    );
};


export default WelcomePage;