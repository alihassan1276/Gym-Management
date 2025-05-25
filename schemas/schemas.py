from pydantic import BaseModel
from typing import Optional
from datetime import datetime

class MemberBase(BaseModel):
    name: str
    email: str
    phone: str

class MemberCreate(MemberBase):
    password: str

class MemberResponse(MemberBase):
    id: int
    created_at: datetime

    class Config:
        from_attributes = True

class ClassBase(BaseModel):
    name: str
    description: Optional[str] = None

class ClassCreate(ClassBase):
    pass

class ClassResponse(ClassBase):
    id: int

    class Config:
        from_attributes = True

class ScheduleBase(BaseModel):
    class_id: int
    member_id: int
    scheduled_time: datetime

class ScheduleCreate(ScheduleBase):
    pass

class ScheduleResponse(BaseModel):
    id: int
    class_id: int
    member_id: int
    scheduled_time: datetime
    class_name: Optional[str] = None
    member_name: Optional[str] = None

    class Config:
        from_attributes = True