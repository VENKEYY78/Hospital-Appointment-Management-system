from pydantic import BaseModel, Field, EmailStr


class AdminTable(BaseModel):
    adminName: str = Field(..., min_length=3)
    adminMailId: EmailStr = Field(...)
    adminPassword: str = Field(..., min_length=6)
    userRole: str = Field(...)
