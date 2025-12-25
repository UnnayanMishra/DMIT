from pydantic import BaseModel, EmailStr


class EnquiryRequest(BaseModel):
    name: str
    email: EmailStr
    phone: str
    age: int
    purpose: str
    message: str


class EnquiryResponse(BaseModel):
    success: bool
    message: str

