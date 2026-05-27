import { BrowserRouter, Routes, Route } from "react-router-dom"

import WelcomePage from "./components/WelcomePage";

import RegisterPage from "./components/RegisterPage";

import LoginPage from "./components/LoginPage";

import HomePage from "./components/HomePage";

import DoctorLoginPage from "./components/DoctorsFolder/DoctorLoginPage";

import PatientRegisterPage from "./components/PatientFolder/PatientRegisterPage";

import PatientLogin from "./components/PatientFolder/PatientLogin";

import ProtectedRoute from "./components/ProtectedRoute";


import './app.css'


const App = () => (
    <BrowserRouter>
      <Routes>
        <Route path="*" element={<WelcomePage />} />
        <Route path="/register_page" element={<RegisterPage />} />
        <Route path="/hospital_login_page" element={<LoginPage />} />
        <Route path="/doctor_login_page" element={<DoctorLoginPage />} />
        <Route path="/patient_register_page" element={<PatientRegisterPage />} />
        <Route path="/patient_login" element={<PatientLogin />} />
        <Route path="/home_page/*" element={
        <ProtectedRoute>
          <HomePage />
        </ProtectedRoute>
      }
      />
      </Routes>
    </BrowserRouter>
  );

export default App;














/* 
</Routes>

*/