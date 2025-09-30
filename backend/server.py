from fastapi import FastAPI, APIRouter, HTTPException
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field, EmailStr
from typing import List, Optional
import uuid
from datetime import datetime
from enum import Enum


ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# Create the main app without a prefix
app = FastAPI(title="Shain85 API", description="API for Shain85 Website")

# Create a router with the /api prefix
api_router = APIRouter(prefix="/api")


# Enums
class ContactStatus(str, Enum):
    new = "new"
    read = "read" 
    replied = "replied"

class ProjectStatus(str, Enum):
    completed = "completed"
    in_progress = "in_progress"

class GameStatus(str, Enum):
    available = "available"
    coming_soon = "coming_soon"


# Database Models
class ContactSubmission(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    email: EmailStr
    subject: str
    service: Optional[str] = None
    message: str
    status: ContactStatus = ContactStatus.new
    created_at: datetime = Field(default_factory=datetime.utcnow)

class ContactSubmissionCreate(BaseModel):
    name: str
    email: EmailStr
    subject: str
    service: Optional[str] = None
    message: str

class Project(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    title: str
    description: str
    image_url: str
    category: str
    technologies: List[str]
    status: ProjectStatus
    url: Optional[str] = None
    client: Optional[str] = None
    featured: bool = False
    created_at: datetime = Field(default_factory=datetime.utcnow)

class ProjectCreate(BaseModel):
    title: str
    description: str
    image_url: str
    category: str
    technologies: List[str]
    status: ProjectStatus
    url: Optional[str] = None
    client: Optional[str] = None
    featured: bool = False

class Game(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    title: str
    description: str
    image_url: str
    genre: str
    platform: str
    rating: float = Field(ge=0, le=5)
    status: GameStatus
    play_url: Optional[str] = None
    download_url: Optional[str] = None
    featured: bool = False
    created_at: datetime = Field(default_factory=datetime.utcnow)

class GameCreate(BaseModel):
    title: str
    description: str
    image_url: str
    genre: str
    platform: str
    rating: float = Field(ge=0, le=5)
    status: GameStatus
    play_url: Optional[str] = None
    download_url: Optional[str] = None
    featured: bool = False

class LaTeXTemplate(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    title: str
    description: str
    image_url: str
    category: str
    pages: str
    features: List[str]
    downloads: int = 0
    download_url: str
    preview_url: Optional[str] = None
    featured: bool = False
    created_at: datetime = Field(default_factory=datetime.utcnow)

class LaTeXTemplateCreate(BaseModel):
    title: str
    description: str
    image_url: str
    category: str
    pages: str
    features: List[str]
    download_url: str
    preview_url: Optional[str] = None
    featured: bool = False

class DashboardStats(BaseModel):
    total_contacts: int
    new_contacts: int
    total_projects: int
    total_games: int
    total_templates: int
    template_downloads: int


# Basic Routes
@api_router.get("/")
async def root():
    return {"message": "Shain85 API is running"}

@api_router.get("/health")
async def health_check():
    return {"status": "healthy", "timestamp": datetime.utcnow()}

# Include the router in the main app
app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()
