import mysql.connector
from mysql.connector import Error


def get_connection():
    try:
        conn = mysql.connector.connect(
            host="localhost",
            user="root",
            password="Jvenkatesh78@",
            database="Hospital_Appointment_Management_System",
            port=3306,
        )
        if conn.is_connected():
            print("Hospital Appointment Management Database Is Connected")
            return conn

    except Error as e:
        print("Hospital Database Is Failed", e)
        return None
