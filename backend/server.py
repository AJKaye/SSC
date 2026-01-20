from fastapi import FastAPI, APIRouter, HTTPException, Depends, Response
from fastapi.responses import StreamingResponse
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field, ConfigDict
from typing import List, Optional, Dict, Any
import uuid
from datetime import datetime, timezone
from io import BytesIO
from reportlab.lib.pagesizes import letter, A4
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.lib.colors import HexColor
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle, Image
from reportlab.lib.units import inch
from reportlab.lib import colors


ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# Create the main app without a prefix
app = FastAPI(title="AI Diagnostic Questionnaire API")

# Create a router with the /api prefix
api_router = APIRouter(prefix="/api")

# SS&C Brand Colors
SS_C_BLUE = HexColor('#0077C8')
SS_C_DARK = HexColor('#1a365d')
SS_C_LIGHT = HexColor('#e8f4fc')

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)


# ==================== MODELS ====================

class StatusCheck(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    client_name: str
    timestamp: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))


class StatusCheckCreate(BaseModel):
    client_name: str


class UserSession(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    session_token: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: Optional[str] = None
    email: Optional[str] = None
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))
    last_active: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))


class UserSessionCreate(BaseModel):
    name: Optional[str] = None
    email: Optional[str] = None


class AIRecommendation(BaseModel):
    id: str
    name: str
    category: str
    description: str
    score: int
    use_cases: List[str] = []


class AssessmentResults(BaseModel):
    data_readiness_score: int = 0
    priority_score: int = 0
    ai_opportunities_count: int = 0
    recommendations: List[AIRecommendation] = []
    time_spent_hours: int = 0
    error_cost: Optional[str] = None
    scalability: Optional[str] = None


class Assessment(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    session_id: Optional[str] = None
    process_name: str
    process_description: Optional[str] = None
    department: Optional[str] = None
    answers: Dict[str, Any] = {}
    results: Optional[AssessmentResults] = None
    status: str = "in_progress"  # in_progress, completed
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))
    updated_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))
    completed_at: Optional[datetime] = None


class AssessmentCreate(BaseModel):
    session_id: Optional[str] = None
    process_name: str
    process_description: Optional[str] = None
    department: Optional[str] = None


class AssessmentUpdate(BaseModel):
    process_name: Optional[str] = None
    process_description: Optional[str] = None
    department: Optional[str] = None
    answers: Optional[Dict[str, Any]] = None
    results: Optional[AssessmentResults] = None
    status: Optional[str] = None


class AssessmentComplete(BaseModel):
    answers: Dict[str, Any]
    results: AssessmentResults


# ==================== HELPER FUNCTIONS ====================

def serialize_datetime(obj):
    """Convert datetime objects to ISO strings for MongoDB storage"""
    if isinstance(obj, datetime):
        return obj.isoformat()
    elif isinstance(obj, dict):
        return {k: serialize_datetime(v) for k, v in obj.items()}
    elif isinstance(obj, list):
        return [serialize_datetime(item) for item in obj]
    return obj


def deserialize_datetime(obj, date_fields=['created_at', 'updated_at', 'completed_at', 'last_active', 'timestamp']):
    """Convert ISO strings back to datetime objects"""
    if isinstance(obj, dict):
        for field in date_fields:
            if field in obj and isinstance(obj[field], str):
                try:
                    obj[field] = datetime.fromisoformat(obj[field])
                except:
                    pass
        return {k: deserialize_datetime(v, date_fields) for k, v in obj.items()}
    return obj


# ==================== SESSION ROUTES ====================

@api_router.post("/sessions", response_model=UserSession)
async def create_session(input: UserSessionCreate):
    """Create a new user session"""
    session = UserSession(
        name=input.name,
        email=input.email
    )
    doc = serialize_datetime(session.model_dump())
    await db.sessions.insert_one(doc)
    logger.info(f"Created session: {session.id}")
    return session


@api_router.get("/sessions/{session_token}", response_model=UserSession)
async def get_session(session_token: str):
    """Get session by token"""
    doc = await db.sessions.find_one({"session_token": session_token}, {"_id": 0})
    if not doc:
        raise HTTPException(status_code=404, detail="Session not found")
    
    # Update last_active
    await db.sessions.update_one(
        {"session_token": session_token},
        {"$set": {"last_active": datetime.now(timezone.utc).isoformat()}}
    )
    
    return deserialize_datetime(doc)


# ==================== ASSESSMENT ROUTES ====================

@api_router.post("/assessments", response_model=Assessment)
async def create_assessment(input: AssessmentCreate):
    """Create a new assessment"""
    assessment = Assessment(
        session_id=input.session_id,
        process_name=input.process_name,
        process_description=input.process_description,
        department=input.department
    )
    doc = serialize_datetime(assessment.model_dump())
    await db.assessments.insert_one(doc)
    logger.info(f"Created assessment: {assessment.id} for process: {assessment.process_name}")
    return assessment


@api_router.get("/assessments", response_model=List[Assessment])
async def list_assessments(session_id: Optional[str] = None, status: Optional[str] = None):
    """List assessments with optional filters"""
    query = {}
    if session_id:
        query["session_id"] = session_id
    if status:
        query["status"] = status
    
    assessments = await db.assessments.find(query, {"_id": 0}).sort("updated_at", -1).to_list(100)
    return [deserialize_datetime(a) for a in assessments]


@api_router.get("/assessments/{assessment_id}", response_model=Assessment)
async def get_assessment(assessment_id: str):
    """Get a specific assessment by ID"""
    doc = await db.assessments.find_one({"id": assessment_id}, {"_id": 0})
    if not doc:
        raise HTTPException(status_code=404, detail="Assessment not found")
    return deserialize_datetime(doc)


@api_router.put("/assessments/{assessment_id}", response_model=Assessment)
async def update_assessment(assessment_id: str, input: AssessmentUpdate):
    """Update an existing assessment"""
    # Get current assessment
    existing = await db.assessments.find_one({"id": assessment_id}, {"_id": 0})
    if not existing:
        raise HTTPException(status_code=404, detail="Assessment not found")
    
    # Prepare update
    update_data = input.model_dump(exclude_unset=True)
    update_data["updated_at"] = datetime.now(timezone.utc).isoformat()
    
    # Handle nested objects
    if "results" in update_data and update_data["results"]:
        update_data["results"] = update_data["results"] if isinstance(update_data["results"], dict) else update_data["results"].model_dump()
    
    await db.assessments.update_one(
        {"id": assessment_id},
        {"$set": serialize_datetime(update_data)}
    )
    
    updated = await db.assessments.find_one({"id": assessment_id}, {"_id": 0})
    logger.info(f"Updated assessment: {assessment_id}")
    return deserialize_datetime(updated)


@api_router.post("/assessments/{assessment_id}/complete", response_model=Assessment)
async def complete_assessment(assessment_id: str, input: AssessmentComplete):
    """Mark assessment as complete with final answers and results"""
    existing = await db.assessments.find_one({"id": assessment_id}, {"_id": 0})
    if not existing:
        raise HTTPException(status_code=404, detail="Assessment not found")
    
    now = datetime.now(timezone.utc).isoformat()
    update_data = {
        "answers": input.answers,
        "results": input.results.model_dump() if hasattr(input.results, 'model_dump') else input.results,
        "status": "completed",
        "updated_at": now,
        "completed_at": now
    }
    
    await db.assessments.update_one(
        {"id": assessment_id},
        {"$set": serialize_datetime(update_data)}
    )
    
    updated = await db.assessments.find_one({"id": assessment_id}, {"_id": 0})
    logger.info(f"Completed assessment: {assessment_id}")
    return deserialize_datetime(updated)


@api_router.delete("/assessments/{assessment_id}")
async def delete_assessment(assessment_id: str):
    """Delete an assessment"""
    result = await db.assessments.delete_one({"id": assessment_id})
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Assessment not found")
    logger.info(f"Deleted assessment: {assessment_id}")
    return {"message": "Assessment deleted successfully"}


# ==================== PDF EXPORT ====================

def generate_pdf_report(assessment: dict) -> BytesIO:
    """Generate a PDF report for an assessment"""
    buffer = BytesIO()
    doc = SimpleDocTemplate(buffer, pagesize=A4, topMargin=0.5*inch, bottomMargin=0.5*inch)
    
    # Styles
    styles = getSampleStyleSheet()
    
    title_style = ParagraphStyle(
        'CustomTitle',
        parent=styles['Title'],
        fontSize=24,
        textColor=SS_C_BLUE,
        spaceAfter=20,
        fontName='Helvetica-Bold'
    )
    
    heading_style = ParagraphStyle(
        'CustomHeading',
        parent=styles['Heading2'],
        fontSize=14,
        textColor=SS_C_DARK,
        spaceBefore=15,
        spaceAfter=10,
        fontName='Helvetica-Bold'
    )
    
    subheading_style = ParagraphStyle(
        'CustomSubheading',
        parent=styles['Heading3'],
        fontSize=12,
        textColor=SS_C_BLUE,
        spaceBefore=10,
        spaceAfter=5,
        fontName='Helvetica-Bold'
    )
    
    body_style = ParagraphStyle(
        'CustomBody',
        parent=styles['Normal'],
        fontSize=10,
        textColor=colors.black,
        spaceAfter=8,
        leading=14
    )
    
    elements = []
    
    # Title
    elements.append(Paragraph("AI Opportunity Assessment Report", title_style))
    elements.append(Paragraph("SS&C Technologies - AI Diagnostic Tool", body_style))
    elements.append(Spacer(1, 20))
    
    # Process Info
    process_name = assessment.get('process_name', 'Unnamed Process')
    elements.append(Paragraph(f"<b>Process:</b> {process_name}", heading_style))
    
    if assessment.get('process_description'):
        elements.append(Paragraph(f"<b>Description:</b> {assessment['process_description']}", body_style))
    
    if assessment.get('department'):
        dept_labels = {
            'finance': 'Finance & Accounting',
            'operations': 'Operations',
            'sales': 'Sales & Marketing',
            'hr': 'Human Resources',
            'it': 'IT & Technology',
            'legal': 'Legal & Compliance',
            'customerService': 'Customer Service',
            'supply': 'Supply Chain',
            'other': 'Other'
        }
        dept = dept_labels.get(assessment['department'], assessment['department'])
        elements.append(Paragraph(f"<b>Department:</b> {dept}", body_style))
    
    # Assessment Date
    created_at = assessment.get('created_at', '')
    if created_at:
        if isinstance(created_at, str):
            date_str = created_at.split('T')[0]
        else:
            date_str = created_at.strftime('%Y-%m-%d')
        elements.append(Paragraph(f"<b>Assessment Date:</b> {date_str}", body_style))
    
    elements.append(Spacer(1, 20))
    
    # Results Summary
    results = assessment.get('results', {})
    if results:
        elements.append(Paragraph("Executive Summary", heading_style))
        
        # Score Table
        score_data = [
            ['Metric', 'Score', 'Rating'],
            ['Data Readiness', f"{results.get('data_readiness_score', 0)}/100", get_score_rating(results.get('data_readiness_score', 0))],
            ['Implementation Priority', f"{results.get('priority_score', 0)}/100", get_score_rating(results.get('priority_score', 0))],
            ['AI Opportunities Identified', str(results.get('ai_opportunities_count', 0)), '-']
        ]
        
        score_table = Table(score_data, colWidths=[2.5*inch, 1.5*inch, 1.5*inch])
        score_table.setStyle(TableStyle([
            ('BACKGROUND', (0, 0), (-1, 0), SS_C_BLUE),
            ('TEXTCOLOR', (0, 0), (-1, 0), colors.white),
            ('ALIGN', (0, 0), (-1, -1), 'CENTER'),
            ('FONTNAME', (0, 0), (-1, 0), 'Helvetica-Bold'),
            ('FONTSIZE', (0, 0), (-1, 0), 11),
            ('BOTTOMPADDING', (0, 0), (-1, 0), 12),
            ('BACKGROUND', (0, 1), (-1, -1), SS_C_LIGHT),
            ('GRID', (0, 0), (-1, -1), 1, colors.white),
            ('FONTSIZE', (0, 1), (-1, -1), 10),
            ('TOPPADDING', (0, 1), (-1, -1), 8),
            ('BOTTOMPADDING', (0, 1), (-1, -1), 8),
        ]))
        elements.append(score_table)
        elements.append(Spacer(1, 20))
        
        # Impact Metrics
        if results.get('time_spent_hours') or results.get('error_cost'):
            elements.append(Paragraph("Impact Assessment", subheading_style))
            if results.get('time_spent_hours'):
                elements.append(Paragraph(f"• Weekly time investment: {results['time_spent_hours']} hours/week", body_style))
            if results.get('error_cost'):
                error_labels = {'critical': 'Critical', 'high': 'High', 'moderate': 'Moderate', 'low': 'Low'}
                elements.append(Paragraph(f"• Error cost level: {error_labels.get(results['error_cost'], results['error_cost'])}", body_style))
            if results.get('scalability'):
                scale_labels = {'rapid': 'Rapid Growth Expected', 'moderate': 'Moderate Growth', 'stable': 'Stable'}
                elements.append(Paragraph(f"• Scalability: {scale_labels.get(results['scalability'], results['scalability'])}", body_style))
            elements.append(Spacer(1, 15))
        
        # AI Recommendations
        recommendations = results.get('recommendations', [])
        if recommendations:
            elements.append(Paragraph("AI Method Recommendations", heading_style))
            elements.append(Paragraph("Based on your assessment responses, the following AI methods are recommended:", body_style))
            elements.append(Spacer(1, 10))
            
            for i, rec in enumerate(recommendations[:5], 1):
                if isinstance(rec, dict):
                    rec_name = rec.get('name', 'Unknown Method')
                    rec_category = rec.get('category', 'general')
                    rec_desc = rec.get('description', '')
                    rec_score = rec.get('score', 0)
                    rec_use_cases = rec.get('use_cases', [])
                else:
                    continue
                
                category_labels = {
                    'supervised': 'Supervised Learning',
                    'unsupervised': 'Unsupervised Learning',
                    'generative': 'Generative AI'
                }
                
                elements.append(Paragraph(f"<b>{i}. {rec_name}</b> ({category_labels.get(rec_category, rec_category)})", subheading_style))
                if rec_desc:
                    elements.append(Paragraph(f"{rec_desc}", body_style))
                elements.append(Paragraph(f"Relevance Score: {rec_score}", body_style))
                if rec_use_cases:
                    use_cases_str = ", ".join(rec_use_cases[:3])
                    elements.append(Paragraph(f"<i>Use Cases: {use_cases_str}</i>", body_style))
                elements.append(Spacer(1, 8))
    
    # Footer
    elements.append(Spacer(1, 30))
    elements.append(Paragraph("─" * 60, body_style))
    elements.append(Paragraph("Generated by SS&C AI Diagnostic Tool", body_style))
    elements.append(Paragraph(f"Report generated on: {datetime.now(timezone.utc).strftime('%Y-%m-%d %H:%M UTC')}", body_style))
    
    doc.build(elements)
    buffer.seek(0)
    return buffer


def get_score_rating(score: int) -> str:
    """Convert score to rating text"""
    if score >= 80:
        return 'Excellent'
    elif score >= 60:
        return 'Good'
    elif score >= 40:
        return 'Fair'
    elif score >= 20:
        return 'Needs Improvement'
    else:
        return 'Low'


@api_router.get("/assessments/{assessment_id}/export/pdf")
async def export_assessment_pdf(assessment_id: str):
    """Export assessment as PDF"""
    doc = await db.assessments.find_one({"id": assessment_id}, {"_id": 0})
    if not doc:
        raise HTTPException(status_code=404, detail="Assessment not found")
    
    assessment = deserialize_datetime(doc)
    
    # Generate PDF
    pdf_buffer = generate_pdf_report(assessment)
    
    # Create filename
    process_name = assessment.get('process_name', 'Assessment')
    safe_name = "".join(c for c in process_name if c.isalnum() or c in (' ', '-', '_')).strip()
    safe_name = safe_name.replace(' ', '_')[:50]
    date_str = datetime.now().strftime('%Y%m%d')
    filename = f"{safe_name}_AI_Assessment_{date_str}.pdf"
    
    logger.info(f"Exporting PDF for assessment: {assessment_id}")
    
    return StreamingResponse(
        pdf_buffer,
        media_type="application/pdf",
        headers={"Content-Disposition": f"attachment; filename={filename}"}
    )


@api_router.get("/assessments/{assessment_id}/export/json")
async def export_assessment_json(assessment_id: str):
    """Export assessment as JSON"""
    doc = await db.assessments.find_one({"id": assessment_id}, {"_id": 0})
    if not doc:
        raise HTTPException(status_code=404, detail="Assessment not found")
    
    assessment = deserialize_datetime(doc)
    
    # Create filename
    process_name = assessment.get('process_name', 'Assessment')
    safe_name = "".join(c for c in process_name if c.isalnum() or c in (' ', '-', '_')).strip()
    safe_name = safe_name.replace(' ', '_')[:50]
    date_str = datetime.now().strftime('%Y%m%d')
    filename = f"{safe_name}_AI_Assessment_{date_str}.json"
    
    logger.info(f"Exporting JSON for assessment: {assessment_id}")
    
    import json
    json_content = json.dumps(assessment, default=str, indent=2)
    
    return Response(
        content=json_content,
        media_type="application/json",
        headers={"Content-Disposition": f"attachment; filename={filename}"}
    )


# ==================== LEGACY ROUTES ====================

@api_router.get("/")
async def root():
    return {"message": "AI Diagnostic Questionnaire API", "version": "1.0.0"}


@api_router.post("/status", response_model=StatusCheck)
async def create_status_check(input: StatusCheckCreate):
    status_dict = input.model_dump()
    status_obj = StatusCheck(**status_dict)
    doc = status_obj.model_dump()
    doc['timestamp'] = doc['timestamp'].isoformat()
    _ = await db.status_checks.insert_one(doc)
    return status_obj


@api_router.get("/status", response_model=List[StatusCheck])
async def get_status_checks():
    status_checks = await db.status_checks.find({}, {"_id": 0}).to_list(1000)
    for check in status_checks:
        if isinstance(check['timestamp'], str):
            check['timestamp'] = datetime.fromisoformat(check['timestamp'])
    return status_checks


# Include the router in the main app
app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()
