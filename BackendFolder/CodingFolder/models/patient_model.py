from pydantic import BaseModel, Field, EmailStr


class Patients(BaseModel):
    patientName: str = Field(..., min_length=3, max_length=100)
    patientAge: int = Field(..., gt=0, lt=120)
    patientGender: str = Field(..., max_length=4)
    patientMailId: EmailStr = Field(...)
    patientPhoneNumber: str = Field(..., min_length=10, max_length=10)


class PatientLogin(BaseModel):
    patientName: str
    patientMailId: EmailStr
    patientPhoneNumber: str
