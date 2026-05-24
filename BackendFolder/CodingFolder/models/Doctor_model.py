from pydantic import BaseModel, Field


class Doctors(BaseModel):
    doctorName: str = Field(..., min_length=3, max_length=100)
    doctorSpecialization: str = Field(..., min_length=3, max_length=100)
