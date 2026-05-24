from fastapi import APIRouter, HTTPException, status
from models.user_model import Users
from Config.database import get_connection
from utils.jwt_handler import create_access_token
from utils.password_hashing import hash_password, verify_password

router = APIRouter()


# Registation Router API
@router.post("/register_user")
def user_register(user: Users):
    conn = get_connection()
    if not conn:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Database Connection Failed",
        )
    cursor = conn.cursor()
    try:
        cursor.execute("SELECT * FROM Users WHERE usermailId = %s", (user.usermailId,))
        existing_user = cursor.fetchone()

        if existing_user:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="User Already Exists In Database",
            )
        hassed_password = hash_password(user.userpassword)
        cursor.execute(
            "INSERT INTO Users (username,usermailId,userpassword,userRole) VALUES (%s , %s , %s , %s)",
            (user.username, user.usermailId, hassed_password, user.userRole),
        )
        conn.commit()
        return {"Message": "User Registered Successfully"}

    finally:
        cursor.close()
        conn.close()


@router.post("/login_user")
def login_user(user: Users):
    conn = get_connection()
    if not conn:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Database Connection Failed",
        )

    cursor = conn.cursor(dictionary=True)

    try:
        cursor.execute(
            """
            SELECT 
            * 
            FROM Users 
            WHERE 
            usermailId = %s 
            AND
            userRole = %s
            AND 
            username = %s
            """,
            (user.usermailId, user.userRole, user.username),
        )
        db_user = cursor.fetchone()
        if not db_user:
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED, detail="Invalid User Details"
            )
        if not verify_password(user.userpassword, db_user["userpassword"]):
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="Please Enter Correct Password",
            )
        token = create_access_token(
            {
                "sub": user.usermailId,
                "username": user.username,
                "userRole": user.userRole,
                "user_id": db_user["id"],
            }
        )

        return {"token": token}
    finally:
        cursor.close()
        conn.close()
