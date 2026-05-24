import {BrowserRouter, Routes , Route } from "react-router-dom"

import RegisterPage from "./components/RegisterPage";

// import LoginPage from "./components/LoginPage";

// import HomePage from "./components/HomePage";

// import Navbar from "./components/Navbar";

// import ProtectedRoute from "./components/ProtectedRoute";

// import { jwtDecode } from "jwt-decode";

import './app.css'


const App = () => (
  <BrowserRouter>
    
      <Routes>
        <Route path="/welcome_to_apollo_hospital" element={<RegisterPage />} />
    </Routes>
    </BrowserRouter>
  );

export default App;














/* <Route path="/home_page/*" element={
  <ProtectedRoute>
    <HomePage />
  </ProtectedRoute>
  }
/>
</Routes>
<Route path="/login_user" element={<LoginPage />} />
*/