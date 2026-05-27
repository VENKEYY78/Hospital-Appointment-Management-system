from fastapi import APIRouter, HTTPException, status, Depends

from Config.database import get_connection, Error

from utils.jwt_handler import verify_token, oauth2_scheme

from models.appointment_model import Appointments

from utils.messages import *

router = APIRouter()


@router.post("/book_appointment/")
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

        patient_id = payload.get("patient_id")

        doctor_id = appointment.doctor_id

        appointment_date = appointment.appointment_date

        appointment_time = appointment.appointment_time

        cursor = conn.cursor(dictionary=True, buffered=True)

        # Check Doctor Exists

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

        # Get Patient Details

        cursor.execute(
            """
            SELECT *
            FROM Patients
            WHERE id = %s
            """,
            (patient_id,),
        )

        patient = cursor.fetchone()

        if not patient:

            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND, detail="Patient Not Found"
            )

        # Check Slot Already Booked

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

        # Insert Appointment

        cursor.execute(
            """
            INSERT INTO Appointments (

                patient_id,

                doctor_id,

                patientName,

                doctorName,

                appointment_date,

                appointment_time

            )

            VALUES (%s, %s, %s, %s, %s, %s)
            """,
            (
                patient_id,
                doctor_id,
                patient["patientName"],
                doctor["doctorName"],
                appointment_date,
                appointment_time,
            ),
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


@router.get("/patient_appointments/")
def get_patient_appointments(token: str = Depends(oauth2_scheme)):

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
                status_code=status.HTTP_403_FORBIDDEN, detail="Only Patients Can Access"
            )

        patient_id = payload.get("patient_id")

        cursor = conn.cursor(dictionary=True, buffered=True)

        cursor.execute(
            """
            SELECT *
            FROM Appointments
            WHERE patient_id = %s
            ORDER BY appointment_date ASC,
            appointment_time ASC
            """,
            (patient_id,),
        )

        appointments = cursor.fetchall()

        return {"appointments": appointments}

    except Error as e:

        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR, detail=str(e)
        )

    finally:

        if conn.is_connected():

            if cursor:

                cursor.close()

            conn.close()


@router.get("/doctor_appointments/")
def get_doctor_appointments(token: str = Depends(oauth2_scheme)):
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

        if role != "Doctor":

            raise HTTPException(
                status_code=status.HTTP_403_FORBIDDEN, detail="Only Doctors Can Access"
            )

        doctor_id = payload.get("sub")

        cursor = conn.cursor(dictionary=True, buffered=True)

        cursor.execute(
            """
            SELECT *
            FROM Appointments
            WHERE doctor_id = %s
            ORDER BY appointment_date ASC,
            appointment_time ASC
            """,
            (doctor_id,),
        )

        appointments = cursor.fetchall()

        return {"appointments": appointments}

    except Error as e:

        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR, detail=str(e)
        )

    finally:

        if conn.is_connected():

            if cursor:

                cursor.close()

            conn.close()


@router.put("/update_appointment_status/{appointment_id}")
def update_appointment_status(
    appointment_id: int, status_data: dict, token: str = Depends(oauth2_scheme)
):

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

        if role != "Doctor":

            raise HTTPException(
                status_code=status.HTTP_403_FORBIDDEN,
                detail="Only Doctors Can Update Status",
            )

        appointment_status = status_data.get("appointment_status")

        cursor = conn.cursor(dictionary=True, buffered=True)

        cursor.execute(
            """
            UPDATE Appointments
            SET appointment_status = %s
            WHERE id = %s
            """,
            (appointment_status, appointment_id),
        )

        conn.commit()

        return {"message": "Appointment status updated successfully"}

    except Error as e:

        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR, detail=str(e)
        )

    finally:

        if conn.is_connected():

            if cursor:

                cursor.close()

            conn.close()


@router.get("/get_doctor_schedule/{doctor_id}")
def get_doctor_schedule(doctor_id: int, token: str = Depends(oauth2_scheme)):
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
        if role != "Admin":
            raise HTTPException(
                status_code=status.HTTP_403_FORBIDDEN,
                detail="Access Denied! Admin Only",
            )
        cursor = conn.cursor(dictionary=True, buffered=True)
        cursor.execute(
            """
            SELECT id ,appointment_date, appointment_time, appointment_status, patientName
            FROM Appointments
            WHERE doctor_id = %s
            ORDER BY appointment_date ASC,
            appointment_time ASC
            """,
            (doctor_id,),
        )
        schedule = cursor.fetchall()
        if not schedule:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND, detail="No Appointments Found"
            )
        return {
            "schedule": schedule,
            "Message": "Doctor Schedule Retrieved Successfully",
        }
    except Error as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR, detail=str(e)
        )
    finally:
        if conn.is_connected():
            if cursor:
                cursor.close()
            conn.close()
