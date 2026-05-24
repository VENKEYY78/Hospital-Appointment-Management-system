from fastapi import APIRouter, HTTPException, status, Depends
from Config.database import get_connection, Error
from models.Doctor_model import Doctors
from utils.jwt_handler import verify_token, oauth2_scheme

invaild_token = "Invalid Token or Token Expired"

access_denied = "Access Denied! Admin Only"

database_conn_error = "Database Connection Failed"

router = APIRouter()


# Adding Doctors To Doctors Table
@router.post("/add_doctors")
def adding_doctors(doctor: Doctors, token: str = Depends(oauth2_scheme)):
    conn = get_connection()
    if not conn:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Database Connection Failed",
        )
    cursor = conn.cursor()
    try:
        payload = verify_token(token)
        if not payload:
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="Invalid Token or Token Expired",
            )
        role = payload.get("userRole")
        if role != "Admin":
            raise HTTPException(
                status_code=status.HTTP_403_FORBIDDEN,
                detail="Access Denied! Admin Only",
            )
        cursor.execute(
            "INSERT INTO Doctors (doctorName ,doctorSpecialization) VALUES (%s , %s)",
            (doctor.doctorName, doctor.doctorSpecialization),
        )
        conn.commit()
        return {"Message": "Doctor Added Successfully"}
    finally:
        cursor.close()
        conn.close()


# Get All Doctors
@router.get("/get_all_doctors")
def getting_all_doctors(token: str = Depends(oauth2_scheme)):
    conn = get_connection()
    if not conn:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Database Connection Failed",
        )
    cursor = None
    try:
        paylod = verify_token(token)
        if not paylod:
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="Invalid Token or Token Expired",
            )
        cursor = conn.cursor(dictionary=True)
        cursor.execute("SELECT * FROM Doctors")
        doctors_list = cursor.fetchall()
        if not doctors_list:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND, detail="Doctors List Empty"
            )
        return {
            "Message": "Doctors List Fetched Successfully",
            "Doctors_List": doctors_list,
        }
    finally:
        cursor.close()
        conn.close()


# Get Single Doctor
@router.get("/get_single_doctor/{doctor_id}")
def get_single_doctor(doctor_id: int, token: str = Depends(oauth2_scheme)):
    conn = get_connection()
    if not conn:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Database Connection Failed",
        )
    cursor = None
    try:
        payload = verify_token(token)
        if not payload:
            raise HTTPException(
                status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
                detail="Invalid Token or Token Expired",
            )
        cursor = conn.cursor()
        cursor.execute("SELECT * FROM Doctors WHERE id = %s", (doctor_id,))
        doctor_details = cursor.fetchone()
        if not doctor_details:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Doctor Not Found Given Doctor ID",
            )
        return {"Message": "Doctor Details Fetched Successfully"}
    finally:
        cursor.close()
        conn.close()


# Update Doctor Details
@router.put("/update_doctor_detials/{doctor_id}")
def update_doctor_details(
    doctor_id: int, doctorSpecialization: str, token: str = Depends(oauth2_scheme)
):
    conn = get_connection()
    if not conn:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Database Connection Failed",
        )
    cursor = None
    try:
        payload = verify_token(token)
        if not payload:
            raise HTTPException(
                status_code=status.HTTP_500_INTERNAL_SERVER_ERROR, detail=invaild_token
            )
        role = payload.get("userRole")
        if role != "Admin":
            raise HTTPException(
                status_code=status.HTTP_403_FORBIDDEN,
                detail="Access Denied! Admin Only",
            )
        cursor = conn.cursor()
        cursor.execute(
            """
            UPDATE Doctors 
            SET doctorSpecialization = %s  
            WHERE id = %s
            """,
            (doctorSpecialization, doctor_id),
        )
        conn.commit()
        if cursor.rowcount == 0:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND, detail="Doctor Not Found"
            )
        return {"Message": "Doctor Details Updated Successfully"}
    except Error as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR, detail=str(e)
        )
    finally:
        if conn.is_connected():
            if cursor:
                cursor.close()
            conn.close()


# Delete Doctor
@router.delete("/delete_doctor/{doctor_id}")
def delete_doctor(doctor_id: int, token: str = Depends(oauth2_scheme)):
    conn = get_connection()
    if not conn:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Database Connection Failed",
        )
    cursor = None
    try:
        payload = verify_token(token)
        if not payload:
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED, detail=invaild_token
            )
        role = payload.get("userRole")
        if role != "Admin":
            raise HTTPException(
                status_code=status.HTTP_403_FORBIDDEN, detail=access_denied
            )
        cursor = conn.cursor()
        cursor.execute(
            """ 
            DELETE 
            FROM 
            Doctors 
            WHERE id = %s
            """,
            (doctor_id,),
        )
        conn.commit()
        if cursor.rowcount == 0:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Doctor Not Found By Given ID",
            )
        return {"Message": "Doctor Details Deleted Successfully"}
    except Error as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR, detail=str(e)
        )
    finally:
        if conn.is_connected():
            if cursor:
                cursor.close()
            conn.close()
