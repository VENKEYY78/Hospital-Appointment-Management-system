from fastapi import APIRouter, HTTPException, status, Depends
from Config.database import get_connection
from utils.jwt_handler import verify_token, oauth2_scheme
from models.appointment_model import Appointments
from utils.messages import *

router = APIRouter()


@router.post("/bookappointment/")
def book_appointment(appointment: Appointments, token: str = Depends(oauth2_scheme)):
    conn = get_connection()
    if not conn:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=DATABASE_CONNECTION_ERROR,
        )
    cursor = None
    try:
        payload = verify_token(token)
        if not payload:
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED, detail=INVALID_TOKEN_ERROR
            )
        role = payload.get("userRole")

        if role != "Patient":
            raise HTTPException(
                status_code=status.HTTP_403_FORBIDDEN,
                detail="Only Patients Can Book Appointments",
            )
        patient_id = payload.get("id")
        doctor_id = appointment.doctor_id
        appointment_date = appointment.appointment_date
        appointment_time = appointment.appointment_time
        cursor = conn.cursor(dictionary=True)

        cursor.execute(
            """
            SELECT * 
            FROM Doctors
            WHERE id = %s
            """,
            (doctor_id,),
        )
        doctor = cursor.fetchone()
        if not doctor:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND, detail="Doctor Not Found"
            )

        cursor.execute(
            """
            SELECT * 
            FROM Appointments
            WHERE doctor_id = %s
            AND appointment_date = %s
            AND appointment_time = %s
            """,
            (doctor_id, appointment_date, appointment_time),
        )

        already_booked = cursor.fetchone()

        if already_booked:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST, detail="Slot Already Booked"
            )
        cursor.execute(
            """
            INSERT INTO Appointments (
                doctor_id,
                patient_id,
                appointment_date,
                appointment_time
            )
            VALUES (%s, %s, %s, %s)
            """,
            (doctor_id, patient_id, appointment_date, appointment_time),
        )
        conn.commit()

        return {"message": "Appointment Booked Successfully"}

    except Error as e:

        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR, detail=str(e)
        )

    finally:

        if conn.is_connected():

            if cursor:
                cursor.close()

            conn.close()
