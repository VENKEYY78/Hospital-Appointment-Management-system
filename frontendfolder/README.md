






hospital-appointment-management-system/
│
├── backend/
│   │
│   ├── app/
│   │   │
│   │   ├── main.py
│   │   │
│   │   ├── config/
│   │   │   ├── database.py
│   │   │   ├── settings.py
│   │   │   └── security.py
│   │   │
│   │   ├── models/
│   │   │   ├── user_model.py
│   │   │   ├── doctor_model.py
│   │   │   ├── patient_model.py
│   │   │   └── appointment_model.py
│   │   │
│   │   ├── schemas/
│   │   │   ├── user_schema.py
│   │   │   ├── doctor_schema.py
│   │   │   ├── patient_schema.py
│   │   │   ├── appointment_schema.py
│   │   │   └── auth_schema.py
│   │   │
│   │   ├── routes/
│   │   │   ├── auth_route.py
│   │   │   ├── doctor_route.py
│   │   │   ├── patient_route.py
│   │   │   ├── appointment_route.py
│   │   │   └── admin_route.py
│   │   │
│   │   ├── services/
│   │   │   ├── auth_service.py
│   │   │   ├── doctor_service.py
│   │   │   ├── patient_service.py
│   │   │   └── appointment_service.py
│   │   │
│   │   ├── middleware/
│   │   │   └── auth_middleware.py
│   │   │
│   │   ├── utils/
│   │   │   ├── response.py
│   │   │   ├── validators.py
│   │   │   └── helpers.py
│   │   │
│   │   └── dependencies/
│   │       └── role_checker.py
│   │
│   ├── requirements.txt
│   ├── .env
│   └── README.md
│
├── frontend/
│   │
│   ├── public/
│   │
│   ├── src/
│   │   │
│   │   ├── api/
│   │   │   └── axios.js
│   │   │
│   │   ├── assets/
│   │   │
│   │   ├── components/
│   │   │   ├── Navbar.jsx
│   │   │   ├── Sidebar.jsx
│   │   │   ├── AppointmentCard.jsx
│   │   │   └── ProtectedRoute.jsx
│   │   │
│   │   ├── pages/
│   │   │   ├── Login.jsx
│   │   │   ├── Register.jsx
│   │   │   ├── Dashboard.jsx
│   │   │   ├── Doctors.jsx
│   │   │   ├── BookAppointment.jsx
│   │   │   ├── MyAppointments.jsx
│   │   │   └── AdminPanel.jsx
│   │   │
│   │   ├── layouts/
│   │   │   └── MainLayout.jsx
│   │   │
│   │   ├── context/
│   │   │   └── AuthContext.jsx
│   │   │
│   │   ├── routes/
│   │   │   └── AppRoutes.jsx
│   │   │
│   │   ├── styles/
│   │   │
│   │   ├── App.jsx
│   │   └── main.jsx
│   │
│   ├── package.json
│   └── vite.config.js
│
└── database/
    └── hospital_management.sql