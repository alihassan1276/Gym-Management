from fastapi import FastAPI, HTTPException, Depends
from sqlalchemy.orm import Session
from database.database import SessionLocal, engine, get_db, create_tables
from models.models import Member, Class, Schedule
from schemas.schemas import MemberCreate, MemberResponse, ClassCreate, ClassResponse, ScheduleCreate, ScheduleResponse
from fastapi.middleware.cors import CORSMiddleware

create_tables()

app = FastAPI()
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.post("/members/", response_model=MemberResponse)
def create_member(member: MemberCreate, db: Session = Depends(get_db)):
    db_member = Member(**member.model_dump())
    db.add(db_member)
    db.commit()
    db.refresh(db_member)
    return db_member

@app.get("/members/", response_model=list[MemberResponse])
def get_all_members(db: Session = Depends(get_db)):
    members = db.query(Member).all()
    return members

@app.get("/members/{member_id}", response_model=MemberResponse)
def read_member(member_id: int, db: Session = Depends(get_db)):
    member = db.query(Member).filter(Member.id == member_id).first()
    if member is None:
        raise HTTPException(status_code=404, detail="Member not found")
    return member

@app.post("/classes/", response_model=ClassResponse)
def create_class(class_: ClassCreate, db: Session = Depends(get_db)):
    db_class = Class(**class_.model_dump())
    db.add(db_class)
    db.commit()
    db.refresh(db_class)
    return db_class

@app.get("/classes/", response_model=list[ClassResponse])
def get_all_classes(db: Session = Depends(get_db)):
    classes = db.query(Class).all()
    return classes

@app.get("/classes/{class_id}", response_model=ClassResponse)
def read_class(class_id: int, db: Session = Depends(get_db)):
    class_ = db.query(Class).filter(Class.id == class_id).first()
    if class_ is None:
        raise HTTPException(status_code=404, detail="Class not found")
    return class_

@app.post("/schedules/", response_model=ScheduleResponse)
def create_schedule(schedule: ScheduleCreate, db: Session = Depends(get_db)):
    db_schedule = Schedule(**schedule.model_dump())
    db.add(db_schedule)
    db.commit()
    db.refresh(db_schedule)
    return db_schedule

# Update your get_all_schedules function to include class and member names
@app.get("/schedules/", response_model=list[ScheduleResponse])
def get_all_schedules(db: Session = Depends(get_db)):
    # Join with Member and Class tables to get their names
    schedules_with_details = []
    schedules = db.query(Schedule).all()
    
    for schedule in schedules:
        # Get the associated class and member
        class_ = db.query(Class).filter(Class.id == schedule.class_id).first()
        member = db.query(Member).filter(Member.id == schedule.member_id).first()
        
        # Create a dictionary with all needed information
        schedule_dict = {
            "id": schedule.id,
            "class_id": schedule.class_id,
            "member_id": schedule.member_id,
            "scheduled_time": schedule.scheduled_time,
            "class_name": class_.name if class_ else "Unknown Class",
            "member_name": member.name if member else "Unknown Member"
        }
        schedules_with_details.append(schedule_dict)
    
    return schedules_with_details

@app.get("/schedules/{schedule_id}", response_model=ScheduleResponse)
def read_schedule(schedule_id: int, db: Session = Depends(get_db)):
    schedule = db.query(Schedule).filter(Schedule.id == schedule_id).first()
    if schedule is None:
        raise HTTPException(status_code=404, detail="Schedule not found")
    return schedule