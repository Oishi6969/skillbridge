from sqlalchemy import Column, Integer, String, Text, DateTime, Float
from sqlalchemy.sql import func
from database import Base


class Job(Base):
    __tablename__ = "jobs"

    id = Column(Integer, primary_key=True, index=True)
    title = Column(String(200), nullable=False)
    description = Column(Text, nullable=False)
    skills_required = Column(String(500), nullable=False)  # comma-separated
    budget = Column(Float, nullable=True)
    budget_type = Column(String(20), default="fixed")  # fixed or hourly
    category = Column(String(100), nullable=False)
    duration = Column(String(50), nullable=True)
    client_name = Column(String(100), nullable=False)
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    status = Column(String(20), default="open")  # open, in_progress, closed
