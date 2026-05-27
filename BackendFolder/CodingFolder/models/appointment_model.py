from pydantic import BaseModel, Field
from datetime import date, time


class Appointments(BaseModel):
    doctor_id: int
    appointment_date: date
    appointment_time: time
