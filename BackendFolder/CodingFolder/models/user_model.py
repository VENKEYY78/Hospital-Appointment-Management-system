from pydantic import BaseModel, Field, EmailStr


class Users(BaseModel):
    username: str = Field(..., min_length=3)
    usermailId: EmailStr = Field(...)
    userpassword: str = Field(..., min_length=6)
    userRole: str = Field(...)
