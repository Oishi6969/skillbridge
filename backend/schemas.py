from pydantic import BaseModel
from datetime import datetime
from typing import Optional


class JobCreate(BaseModel):
    title: str
    description: str
    skills_required: str
    budget: Optional[float] = None
    budget_type: str = "fixed"
    category: str
    duration: Optional[str] = None
    client_name: str


class JobResponse(BaseModel):
    id: int
    title: str
    description: str
    skills_required: str
    budget: Optional[float]
    budget_type: str
    category: str
    duration: Optional[str]
    client_name: str
    created_at: datetime
    status: str

    class Config:
        from_attributes = True


class AIMatchRequest(BaseModel):
    skills: str
    experience: Optional[str] = None


class AIProposalRequest(BaseModel):
    job_title: str
    job_description: str
    freelancer_skills: str
    freelancer_experience: Optional[str] = None
