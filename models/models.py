from sqlalchemy import Column, ForeignKey, Integer, String, DateTime, Text
from sqlalchemy.orm import relationship
from database.database import Base
import datetime

class Member(Base):
    __tablename__ = "members"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, index=True)
    email = Column(String, unique=True, index=True)
    phone = Column(String)
    password = Column(String)
    created_at = Column(DateTime, default=datetime.datetime.now(datetime.timezone.utc))

    schedules = relationship("Schedule", back_populates="member")

class Class(Base):
    __tablename__ = "classes"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, index=True)
    description = Column(Text, nullable=True)

    schedules = relationship("Schedule", back_populates="class_")

class Schedule(Base):
    __tablename__ = "schedules"

    id = Column(Integer, primary_key=True, index=True)
    class_id = Column(Integer, ForeignKey("classes.id"))
    member_id = Column(Integer, ForeignKey("members.id"))
    scheduled_time = Column(DateTime)

    class_ = relationship("Class", back_populates="schedules")
    member = relationship("Member", back_populates="schedules")