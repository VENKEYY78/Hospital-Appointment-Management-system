from fastapi import APIRouter, HTTPException, status
from models.admin_model import AdminTable
from models.Doctor_model import Doctors
from Config.database import get_connection, Error
from utils.jwt_handler import create_access_token
from utils.password_hashing import hash_password, verify_password

router = APIRouter()


# Registation Router API
@router.post("/register_as_admin")
def user_register(admin: AdminTable):
    conn = get_connection()
    if not conn:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Database Connection Failed",
        )
    cursor = conn.cursor()
    try:
        cursor.execute(
            "SELECT * FROM AdminTable WHERE adminMailId = %s", (admin.adminMailId,)
        )
        existing_user = cursor.fetchone()

        if existing_user:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Admin Already Exists In Database",
            )
        hassed_password = hash_password(admin.adminPassword)

        cursor.execute(
            "INSERT INTO AdminTable (adminName,adminMailId,adminPassword,userRole) VALUES (%s , %s , %s , %s)",
            (admin.adminName, admin.adminMailId, hassed_password, admin.userRole),
        )
        conn.commit()
        return {"Message": "Admin Registered Successfully"}

    finally:
        cursor.close()
        conn.close()


@router.post("/login_user")
def login_user(admin: AdminTable):
    conn = get_connection()
    if not conn:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Database Connection Failed",
        )

    cursor = conn.cursor(dictionary=True, buffered=True)

    try:
        cursor.execute(
            """
            SELECT 
            * 
            FROM AdminTable 
            WHERE 
            adminMailId = %s 
            AND
            userRole = %s
            AND 
            adminName = %s
            """,
            (admin.adminMailId, admin.userRole, admin.adminName),
        )
        db_user = cursor.fetchone()
        if not db_user:
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED, detail="Invalid User Details"
            )
        if not verify_password(admin.adminPassword, db_user["adminPassword"]):
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="Please Enter Correct Password",
            )
        token = create_access_token(
            {
                "sub": admin.adminMailId,
                "adminName": admin.adminName,
                "userRole": admin.userRole,
                "admin_id": db_user["id"],
            }
        )

        return {"token": token}
    finally:
        cursor.close()
        conn.close()


# Doctor Login Router API
@router.post("/doctor_login")
def doctor_login(doctor: Doctors):
    conn = get_connection()
    if not conn:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Database Connection Failed",
        )
    cursor = conn.cursor(dictionary=True, buffered=True)
    try:
        cursor.execute(
            """
            SELECT
            * 
            FROM Doctors 
            WHERE
            doctorName = %s
            AND doctorSpecialization = %s
            """,
            (doctor.doctorName, doctor.doctorSpecialization),
        )
        db_doctor = cursor.fetchone()

        if not db_doctor:
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="Invalid Doctor Details",
            )
        token = create_access_token(
            {
                "sub": str(db_doctor["id"]),
                "doctorName": db_doctor["doctorName"],
                "doctorSpecialization": db_doctor["doctorSpecialization"],
                "userRole": db_doctor["userRole"],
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
