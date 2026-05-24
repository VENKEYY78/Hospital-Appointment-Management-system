import { useState } from 'react';

import api from '../services/api';

import { useNavigate } from 'react-router-dom';

import './index.css'


const RegisterPage = () => {

    
    return (
        <>
            <div className='hospital-page-users-login-main-page'>
                <h1 className='login-page-main-heading'>Welcome To Apollo Hospital</h1>
                <div className='users-container'>
                    <div className='Admin-login-card-container'>
                        <h1 className='user-role-heading'>Admin Login</h1>
                        <p className='user-role-description'>Manage hospital staff data, doctor schedules, and oversee complete healthcare system operations.
                        </p>

                            <button className='login-button' type='button'>Click Login</button>
                    </div>
                    <div className='doctor-login-card-container'>
                        <h1 className='user-role-heading'>Admin Login</h1>
                        <p className='user-role-description'>Access your professional dashboard, check scheduled patient visits, and manage clinical updates.
</p>
                        <button className='login-button' type='button'>Click Login</button>
                    </div>
                    <div className='Patient-login-card-container'>
                        <h1 className='user-role-heading'>Admin Login</h1>
                        <p className='user-role-description'>Browse specialized medical experts, manage your calendar, and instantly book consultations.
</p>
                        <button className='login-button' type='button'>Click Login</button>
                    </div>
                </div>
                
            </div>
        </>
    );
};


export default RegisterPage;














/*
import { useState, } from "react";

import { useNavigate } from "react-router-dom";

import api from "../services/api";

import "./index.css"

const RegisterPage = () => {
    const [username, setUserName] = useState("")
    const [usermailId, setUsermailId] = useState("")
    const [userRole , setUserRole] = useState("")
    const [userpassword, setUserPassword] = useState("")
    const [reEnterUserPassword , setReEnterUserPassword] = useState("")
    const [passwordErrorMsg, setPasswordErrorMsg] = useState("")
    const [registerSuccess , setRegisterSuccess] = useState("")

    const navigate = useNavigate()

    const SubmitUserDetails = async (e) => {
        e.preventDefault()
        setPasswordErrorMsg("")
        setRegisterSuccess("")
        if (userpassword !== reEnterUserPassword) {
            setPasswordErrorMsg("Password Miss Match")
            return;
        }
        if ((username === "") || (usermailId === "") || (userRole === "")) {
            setPasswordErrorMsg("Please Fill All Details")
            return
        }
        if (userpassword.length < 6) {
            setPasswordErrorMsg("Password Is Too Short")
            return
        }
        const UserDetails = {
            username,
            usermailId,
            userRole,
            userpassword,
        }
       
        try {
            const response = await api.post("/register_user", UserDetails)
            setRegisterSuccess("User Registared Seccessfully")
            setUserName("")
            setUsermailId("")
            setUserRole("")
            setUserPassword("")
            setReEnterUserPassword("")
        } catch (error) {
            const msg = error.response.data.detail[0].msg || "User Registration Failed . Try Again.";
            setPasswordErrorMsg(msg)
        }
    } 



    return (
        <>
            <div className="hospital-register-page-main-bg-containerr">
                <h1 className="hospital-greet-welcome-heading">Welcome To Appolo Hospital Plese Register</h1>
                <form className="register-page-form-container" onSubmit={SubmitUserDetails}>
                    <div className="user-name-container">
                        <label className="user-name-label" htmlFor="username">username</label>
                        <input
                            type="text"
                            placeholder="Enter User Name"
                            className="user-name-input"
                            id="username"
                            value={username}
                            onChange={(e) => setUserName(e.target.value)}
                        />
                    </div>
                    <div className="user-mail-id-container">
                        <label className="user-email-label" htmlFor="usermail">Enter Mail ID</label>
                        <input
                            type="email"
                            placeholder="Enter Mail ID"
                            className="user-mail-id-input"
                            id="usermail"
                            value={usermailId}
                            onChange={(e) => setUsermailId(e.target.value)}
                        />
                    </div>
                    <div className="user-role-container">
                        <label className="user-role-laber" htmlFor="userrole">User Role</label>
                        <select className="select-role" value={userRole} onChange={(e) => setUserRole(e.target.value)}>
                            <option className="user-role-option" value="" disabled >Select Role</option>
                            <option className="user-role-option" value="Admin">Admin</option>
                            <option className="user-role-option" value="Doctor">Doctor</option>
                            <option className="user-role-option" value="Patient">Patient</option>
                        </select>
                    </div>
                    <div className="user-password-container">
                        <label className="password-label" htmlFor="password">Password</label>
                        <input
                            type="password"
                            placeholder="Enter Password"
                            className="password-input"
                            id="password"
                            value={userpassword}
                            onChange={(e) => setUserPassword(e.target.value)}
                        />
                    </div>
                    <div className="user-password-container">
                        <label className="password-label" htmlFor="password">Password</label>
                        <input
                            type="password"
                            placeholder="Re Enter Password"
                            className="password-input"
                            id="password"
                            value={reEnterUserPassword}
                            onChange={(e) => setReEnterUserPassword(e.target.value)}
                        />
                    </div>
                    <div className="register-button-container">
                        <p className="password-error">{passwordErrorMsg}</p>
                        <p className="registres-success">{ registerSuccess }</p>
                        <button className="register-button" type="submit">Register</button>
                        <h3 className="navigate-to-login-page">If You Already Registered Please <span className="navigate-login-button" onClick={() => navigate("/login_user")}>Login</span></h3>
                    </div>
                </form>
            </div>
        </>
    );
};

export default RegisterPage;

*/