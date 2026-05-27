import { useState } from "react";

import { useNavigate } from "react-router-dom";

import api from "../services/api";

import "./index.css"

const LoginPage = () => {
    const [adminName, setAdminName] = useState("");
    const [adminMailId, setAdminMailId] = useState("");
    const [userRole, setUserRole] = useState("");
    const [adminPassword, setAdminPassword] = useState("");
    const [loginErrorMsg, setLoginErrorMsg] = useState("")
    
    const navigate = useNavigate()

    const UserLoginDetails = async (e) => {
        setLoginErrorMsg("")
        e.preventDefault()
        if ((adminName === "") || (adminMailId === "") || (userRole === "") || (adminPassword === "")) {
            setLoginErrorMsg("Please Fill All Details")
            return
        }
        const LoginDetails = {
            adminName,
            adminMailId,
            userRole,
            adminPassword
        }
        try {
            const response = await api.post("/login_user", LoginDetails)
            localStorage.setItem("token", response.data.token)
            setAdminName("")
            setAdminMailId("")
            setUserRole("")
            setAdminPassword("")
            navigate("/home_page")
        } catch (error) {
            const msg = error.response?.data?.detail?.[0]?.msg || error.response?.data?.detail || "User Login Failed Please Try Again"
            setLoginErrorMsg(msg)
        }
    }
    

    return (
        <>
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
                            value={adminName}
                            onChange={(e) => setAdminName(e.target.value)}
                        />
                    </div>
                    <div className='user-mail-container'>
                        <label className='label-mail' htmlFor='usermail'>Enter Mail ID</label>
                        <input
                            type='email'
                            placeholder='Enter Mail ID'
                            className='email-id-input'
                            id='usermail'
                            value={adminMailId}
                            onChange={(e) => setAdminMailId(e.target.value)}
                        />
                    </div>
                    <div className="user-role-container">
                        <label className="user-role-laber" htmlFor="userrole">User Role</label>
                        <select className="select-role" value={userRole} onChange={(e) => setUserRole(e.target.value)}>
                            <option className="user-role-option" value="" disabled >Select Role</option>
                            <option className="user-role-option" value="Admin">Admin</option>
                        </select>
                    </div>
                    <div className="user-password-container">
                        <label className="password-label" htmlFor="password">Password</label>
                        <input
                            type="password"
                            placeholder="Enter Password"
                            className="password-input"
                            id="password"
                            value={adminPassword}
                            onChange={(e) => setAdminPassword(e.target.value)}
                        />
                    </div>
                    <div className='login-page-login-button-ccontainer'>
                        <p className='login-failed-msg'>{ loginErrorMsg }</p>
                        <button className='login-button' type='submit' >Login</button>
                        <h3 className="navigate-to-login-page">If You Are Not Registered Please <span className="navigate-login-button" onClick={() => navigate("/register_page")}>Sign In</span></h3>
                    </div>
                </form>
           </div>
        </>
    );
};



export default LoginPage;




































