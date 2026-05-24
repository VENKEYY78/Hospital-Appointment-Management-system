from pydantic import BaseModel, Field


class Patient(BaseModel):
    patientName: str = Field(..., min_length=3, max_length=100)
    patientAge: int = Field(..., gt=0, lt=120)
    patientGenter: str = Field(..., max_length=4)
    patientPhoneNumber: str = Field(..., min_length=10, max_length=10)
