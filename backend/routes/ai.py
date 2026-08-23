import json
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from anthropic import Anthropic
from database import get_db
from models import Job
from schemas import AIMatchRequest, AIProposalRequest

router = APIRouter()
client = Anthropic()


@router.post("/match")
def ai_match_jobs(request: AIMatchRequest, db: Session = Depends(get_db)):
    """
    AI-powered job matching: analyzes freelancer skills and finds the best
    matching jobs from the database using Claude.
    """
    jobs = db.query(Job).filter(Job.status == "open").all()
    if not jobs:
        raise HTTPException(status_code=404, detail="No open jobs available")

    jobs_text = "\n\n".join([
        f"Job ID {job.id}:\nTitle: {job.title}\nSkills Required: {job.skills_required}\n"
        f"Budget: ฿{job.budget:,.0f} ({job.budget_type})\nCategory: {job.category}\n"
        f"Duration: {job.duration}"
        for job in jobs
    ])

    prompt = f"""You are an AI job matching assistant for a Thai freelance platform.

Freelancer's Skills: {request.skills}
{f"Experience: {request.experience}" if request.experience else ""}

Available Jobs:
{jobs_text}

Analyze the freelancer's skills and find the top 3 best matching jobs.
Return ONLY a valid JSON array (no markdown, no explanation):
[
  {{
    "job_id": <number>,
    "match_score": <0-100>,
    "match_reason": "<2-3 sentence explanation of why this is a good match>",
    "skill_gaps": "<skills they might want to learn, or 'None - you have all required skills'>"
  }}
]"""

    response = client.messages.create(
        model="claude-sonnet-4-6",
        max_tokens=1000,
        messages=[{"role": "user", "content": prompt}]
    )

    try:
        matches_data = json.loads(response.content[0].text)
    except json.JSONDecodeError:
        raise HTTPException(status_code=500, detail="AI response parsing error")

    # Enrich match data with full job details
    results = []
    for match in matches_data:
        job = next((j for j in jobs if j.id == match["job_id"]), None)
        if job:
            results.append({
                "job": {
                    "id": job.id,
                    "title": job.title,
                    "description": job.description,
                    "skills_required": job.skills_required,
                    "budget": job.budget,
                    "budget_type": job.budget_type,
                    "category": job.category,
                    "client_name": job.client_name,
                    "duration": job.duration,
                },
                "match_score": match["match_score"],
                "match_reason": match["match_reason"],
                "skill_gaps": match["skill_gaps"],
            })

    return {"matches": results, "skills_analyzed": request.skills}


@router.post("/proposal")
def ai_write_proposal(request: AIProposalRequest):
    """
    AI-powered proposal writer: generates a compelling, personalized proposal
    for a job based on the freelancer's skills and experience.
    """
    prompt = f"""You are an expert freelance proposal writer helping Thai freelancers win jobs.

Job Title: {request.job_title}
Job Description: {request.job_description}

Freelancer's Skills: {request.freelancer_skills}
{f"Experience: {request.freelancer_experience}" if request.freelancer_experience else ""}

Write a professional, winning proposal that:
1. Opens with a strong hook showing you understand the client's problem
2. Highlights the most relevant skills and experience
3. Proposes a clear approach or solution
4. Ends with a confident, friendly call to action

Rules:
- Keep it 200-280 words
- Sound human and confident, not robotic
- Be specific to THIS job, not generic
- Do NOT start with "I" — start with something engaging about the client's need"""

    response = client.messages.create(
        model="claude-sonnet-4-6",
        max_tokens=1000,
        messages=[{"role": "user", "content": prompt}]
    )

    return {
        "proposal": response.content[0].text,
        "job_title": request.job_title,
        "word_count": len(response.content[0].text.split())
    }
