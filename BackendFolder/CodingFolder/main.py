from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from routes.auth_route import router as auth_route
from routes.Doctor_route import router as doctor_route
from routes.appointment_route import router as appointment_route
from routes.Patient_route import router as patient_route

app = FastAPI(debug=True)

origins = ["http://localhost:5173"]


app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth_route)
app.include_router(doctor_route)
app.include_router(appointment_route)
app.include_router(patient_route)
