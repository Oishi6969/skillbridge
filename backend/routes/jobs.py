from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List, Optional
from database import get_db
from models import Job
from schemas import JobCreate, JobResponse

router = APIRouter()

SAMPLE_JOBS = [
    {"title": "Full Stack Web Developer", "description": "Looking for an experienced full-stack developer to build an e-commerce platform with React and Node.js. Must have experience with REST APIs and database design.", "skills_required": "React, Node.js, PostgreSQL, REST API, CSS", "budget": 50000, "budget_type": "fixed", "category": "Web Development", "duration": "2-3 months", "client_name": "TechStartup Co."},
    {"title": "Python Data Analyst", "description": "Need a data analyst to analyze sales data and create automated dashboards using Python. Experience with Pandas and data visualization required.", "skills_required": "Python, Pandas, Matplotlib, SQL, Excel", "budget": 800, "budget_type": "hourly", "category": "Data Science", "duration": "1 month", "client_name": "Analytics Corp"},
    {"title": "React Native Mobile Developer", "description": "Build a food delivery app for iOS and Android with real-time order tracking, push notifications, and maps integration.", "skills_required": "React Native, JavaScript, Firebase, Google Maps API, Push Notifications", "budget": 80000, "budget_type": "fixed", "category": "Mobile Development", "duration": "3-4 months", "client_name": "FoodDelivery Ltd"},
    {"title": "UI/UX Designer", "description": "Design a modern fintech app interface focusing on user experience, clean visuals, and intuitive flows for financial management.", "skills_required": "Figma, Adobe XD, Prototyping, User Research, Design Systems", "budget": 30000, "budget_type": "fixed", "category": "Design", "duration": "6 weeks", "client_name": "FinTech Solutions"},
    {"title": "DevOps Engineer", "description": "Set up CI/CD pipeline and cloud infrastructure on AWS for our growing SaaS platform. Experience with containerization required.", "skills_required": "AWS, Docker, Kubernetes, GitHub Actions, Terraform", "budget": 1200, "budget_type": "hourly", "category": "DevOps", "duration": "Ongoing", "client_name": "CloudBase Inc"},
    {"title": "Backend API Developer", "description": "Build scalable RESTful APIs for a logistics platform. Python or Node.js backend with PostgreSQL database.", "skills_required": "Python, FastAPI, PostgreSQL, Redis, Docker", "budget": 45000, "budget_type": "fixed", "category": "Web Development", "duration": "2 months", "client_name": "LogiTrack"},
    {"title": "WordPress Developer", "description": "Create a custom WordPress theme and plugins for a news media website with high traffic requirements.", "skills_required": "WordPress, PHP, JavaScript, HTML, CSS, MySQL", "budget": 20000, "budget_type": "fixed", "category": "Web Development", "duration": "3 weeks", "client_name": "MediaGroup TH"},
    {"title": "Machine Learning Engineer", "description": "Develop a recommendation engine for an e-commerce platform using collaborative filtering and deep learning.", "skills_required": "Python, TensorFlow, Scikit-learn, SQL, MLOps", "budget": 1500, "budget_type": "hourly", "category": "Data Science", "duration": "2 months", "client_name": "ShopSmart AI"},
]


@router.get("/", response_model=List[JobResponse])
def get_jobs(
    category: Optional[str] = None,
    search: Optional[str] = None,
    db: Session = Depends(get_db)
):
    query = db.query(Job).filter(Job.status == "open")
    if category and category != "All":
        query = query.filter(Job.category == category)
    if search:
        query = query.filter(
            Job.title.contains(search) |
            Job.description.contains(search) |
            Job.skills_required.contains(search)
        )
    return query.order_by(Job.created_at.desc()).all()


@router.post("/", response_model=JobResponse)
def create_job(job: JobCreate, db: Session = Depends(get_db)):
    db_job = Job(**job.model_dump())
    db.add(db_job)
    db.commit()
    db.refresh(db_job)
    return db_job


@router.get("/{job_id}", response_model=JobResponse)
def get_job(job_id: int, db: Session = Depends(get_db)):
    job = db.query(Job).filter(Job.id == job_id).first()
    if not job:
        raise HTTPException(status_code=404, detail="Job not found")
    return job


@router.delete("/{job_id}")
def delete_job(job_id: int, db: Session = Depends(get_db)):
    job = db.query(Job).filter(Job.id == job_id).first()
    if not job:
        raise HTTPException(status_code=404, detail="Job not found")
    db.delete(job)
    db.commit()
    return {"message": "Job deleted successfully"}


@router.post("/seed/init")
def seed_jobs(db: Session = Depends(get_db)):
    """Seed database with sample jobs for demo"""
    count = db.query(Job).count()
    if count > 0:
        return {"message": f"Database already has {count} jobs"}
    for job_data in SAMPLE_JOBS:
        db.add(Job(**job_data))
    db.commit()
    return {"message": f"Seeded {len(SAMPLE_JOBS)} sample jobs"}
