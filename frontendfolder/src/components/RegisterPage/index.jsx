import { useState, } from "react";

import { useNavigate , useLocation } from "react-router-dom";

import api from "../services/api";

import "./index.css"

const RegisterPage = () => {
    const location = useLocation();
    const seletedRole = location.state?.userRole || "Patient";
    const [adminName, setAdminName] = useState("");
    const [adminMailId, setAdminMailId] = useState("");
    const [userRole, setUserRole] = useState("");
    const [adminPassword, setAdminPassword] = useState("");
    const [reEnterAdminPassword, setReEnterAdminPassword] = useState("");
    const [passwordErrorMsg, setPasswordErrorMsg] = useState("");
    const [registerSuccess, setRegisterSuccess] = useState("");

    const navigate = useNavigate()

    const SubmitUserDetails = async (e) => {
        e.preventDefault()
        setPasswordErrorMsg("")
        setRegisterSuccess("")
        if (adminPassword !== reEnterAdminPassword) {
            setPasswordErrorMsg("Password Miss Match")
            return;
        }
        if ((adminName === "") || (adminMailId === "") || (userRole === "")) {
            setPasswordErrorMsg("Please Fill All Details")
            return
        }
        if (adminPassword.length < 6) {
            setPasswordErrorMsg("Password Is Too Short")
            return
        }
        const UserDetails = {
            adminName,
            adminMailId,
            userRole,
            adminPassword,
        }
       
        try {
            const response = await api.post("/register_as_admin", UserDetails)
            setRegisterSuccess("User Registared Seccessfully")
            setAdminName("")
            setAdminMailId("")
            setUserRole("")
            setAdminPassword("")
            setReEnterAdminPassword("")
            
        } catch (error) {
            const msg = error.response.data.detail[0].msg || "Admin Registration Failed . Try Again.";
            setPasswordErrorMsg(msg)
        }
    } 



    return (
        <>
            <div className="hospital-register-page-main-bg-containerr">
                <h1 className="hospital-greet-welcome-heading">Welcome To Appolo Hospital Plese Register</h1>
                <p>
                    Go to<a href="/hospital_welcome"> Hospital Welcome Page</a>
                    </p>
                <form className="register-page-form-container" onSubmit={SubmitUserDetails}>
                    <div className="user-name-container">
                        <label className="user-name-label" htmlFor="username">Admin Name</label>
                        <input
                            type="text"
                            placeholder="Enter Admin Name"
                            className="user-name-input"
                            id="username"
                            value={adminName}
                            onChange={(e) => setAdminName(e.target.value)}
                        />
                    </div>
                    <div className="user-mail-id-container">
                        <label className="user-email-label" htmlFor="usermail">Admin Mail ID</label>
                        <input
                            type="email"
                            placeholder="Admin Mail ID"
                            className="user-mail-id-input"
                            id="usermail"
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
                    <div className="user-password-container">
                        <label className="password-label" htmlFor="password">Re Enter Password</label>
                        <input
                            type="password"
                            placeholder="Re Enter Password"
                            className="password-input"
                            id="password"
                            value={reEnterAdminPassword}
                            onChange={(e) => setReEnterAdminPassword(e.target.value)}
                        />
                    </div>
                    <div className="register-button-container">
                        <p className="password-error">{passwordErrorMsg}</p>
                        <p className="registres-success">{ registerSuccess }</p>
                        <button className="register-button" type="submit">Register</button>
                        <h3 className="navigate-to-login-page">If You Already Registered Please <span className="navigate-login-button" onClick={() => navigate("/hospital_login_page")}>Login</span></h3>
                    </div>
                </form>
            </div>
        </>
    );
};

export default RegisterPage;

