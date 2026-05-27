from fastapi import APIRouter, HTTPException, status, Depends
from models.patient_model import Patients, PatientLogin
from Config.database import get_connection, Error
from utils.jwt_handler import create_access_token
from utils.password_hashing import hash_password, verify_password

from utils.messages import *

router = APIRouter()


# Patient Register API
@router.post("/patient_register")
def patient_register(patient: Patients):
    conn = get_connection()
    if not conn:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=DATABASE_CONNECTION_ERROR,
        )
    cursor = None
    try:
        cursor = conn.cursor()
        cursor.execute(
            """
            SELECT * 
            FROM Patients
            WHERE 
            patientMailId = %s
            """,
            (patient.patientMailId,),
        )
        db_patient = cursor.fetchone()
        if db_patient:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST, detail=BAD_REQUEST_ERROR
            )
        cursor.execute(
            "INSERT INTO Patients (patientName , patientAge , patientGender ,patientMailId, patientPhoneNumber) VALUES (%s , %s , %s , %s , %s)",
            (
                patient.patientName,
                patient.patientAge,
                patient.patientGender,
                patient.patientMailId,
                patient.patientPhoneNumber,
            ),
        )
        conn.commit()
        return {"Message": "Patient Added Successfully"}
    except Error as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR, detail=str(e)
        )
    finally:
        if conn.is_connected():
            if cursor:
                cursor.close()
            conn.close()


# Patient Login API


@router.post("/patient_login")
def patient_login(patient: PatientLogin):
    conn = get_connection()
    if not conn:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=DATABASE_CONNECTION_ERROR,
        )
    cursor = None
    try:
        cursor = conn.cursor(dictionary=True, buffered=True)
        cursor.execute(
            """
            SELECT 
            *
            FROM Patients
            WHERE
            patientName = %s 
            AND
            patientMailId = %s
            AND
            patientPhoneNumber = %s
            """,
            (patient.patientName, patient.patientMailId, patient.patientPhoneNumber),
        )
        db_patient = cursor.fetchone()

        if not db_patient:
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="Invalid Patient Details! Please Enter Currect  Details",
            )
        token = create_access_token(
            {
                "patient_id": str(db_patient["id"]),
                "patientName": db_patient["patientName"],
                "patientMailId": db_patient["patientMailId"],
                "patientPhoneNumber": db_patient["patientPhoneNumber"],
                "patientGender": db_patient["patientGender"],
                "patientAge": db_patient["patientAge"],
                "userRole": db_patient["userRole"],
            }
        )
        return {"token": token}
    except Error as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR, detail=str(e)
        )
    finally:
        if conn.is_connected():
            if cursor:
                cursor.close()
            conn.close()
