import { useState } from 'react';

import api from '../services/api';

import { useNavigate } from 'react-router-dom';

import './index.css'


const LoginPage = () => {

    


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


export default LoginPage;



/*
    const [username, setUserName] = useState("")
    const [usermailId, setUsermailId] = useState("")
    const [userRole, setUserRole] = useState("")
    const [userpassword, setUserPassword] = useState("")
    const [loginErrorMsg, setLoginErrorMsg] = useState("")
    
    const navigate = useNavigate("")

    const UserLoginDetails = async (e) => {
        setLoginErrorMsg("")
        e.preventDefault()
        if ((username === "") || (usermailId === "") || (userRole === "") || (userpassword === "")) {
            setLoginErrorMsg("Please Fill All Details")
            return
        }
        const LoginDetails = {
            username,
            usermailId,
            userRole,
            userpassword,
        }
        try {
            const response = await api.post("/login_user", LoginDetails)
            localStorage.setItem("token", response.data.token)
            setUserName("")
            setUsermailId("")
            setUserPassword("")
            setUserRole("")
            navigate("/home_page")
        } catch (error) {
            const msg = error.response?.data?.detail?.[0]?.msg || error.response?.data?.detail || "User Login Failed Please Try Again"
            setLoginErrorMsg(msg)
        }
    }
    */





/*

<div className='hospital-login-page-main-bg-container'>
                <h1>Login Your Registered Deatails</h1>
                <form className='login-page-user-login-form' onSubmit={UserLoginDetails}>
                    <div className='login-user-name-container'>
                        <label className='login-user-name' htmlFor='username'>Username</label>
                        <input
                            type='text'
                            placeholder='Enter User Name'
                            className='input-user-name'
                            id='username'
                            value={username}
                            onChange={(e) => setUserName(e.target.value)}
                        />
                    </div>
                    <div className='user-mail-container'>
                        <label className='label-mail' htmlFor='usermail'>Enter Mail ID</label>
                        <input
                            type='email'
                            placeholder='Enter Mail ID'
                            className='email-id-input'
                            id='usermail'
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
                    <div className='login-page-login-button-ccontainer'>
                        <p className='login-failed-msg'>{ loginErrorMsg }</p>
                        <button className='login-button' type='submit' >Login</button>
                        <h3 className="navigate-to-login-page">If You Are Not Registered Please <span className="navigate-login-button" onClick={() => navigate("/register_user")}>Sign In</span></h3>
                    </div>
                </form>
           </div>
        </>

        */