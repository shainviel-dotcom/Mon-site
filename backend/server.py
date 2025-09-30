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

# Contact Management Endpoints
@api_router.post("/contact", response_model=ContactSubmission)
async def submit_contact(contact_data: ContactSubmissionCreate):
    """Submit a contact form"""
    try:
        contact = ContactSubmission(**contact_data.dict())
        await db.contacts.insert_one(contact.dict())
        return contact
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Failed to submit contact: {str(e)}")

@api_router.get("/contact", response_model=List[ContactSubmission])
async def get_contacts():
    """Get all contact submissions (admin)"""
    try:
        contacts = await db.contacts.find().sort("created_at", -1).to_list(1000)
        return [ContactSubmission(**contact) for contact in contacts]
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Failed to fetch contacts: {str(e)}")

@api_router.put("/contact/{contact_id}")
async def update_contact_status(contact_id: str, status: ContactStatus):
    """Update contact status (admin)"""
    try:
        result = await db.contacts.update_one(
            {"id": contact_id},
            {"$set": {"status": status.value}}
        )
        if result.matched_count == 0:
            raise HTTPException(status_code=404, detail="Contact not found")
        return {"message": "Contact status updated"}
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Failed to update contact: {str(e)}")


# Projects Management Endpoints
@api_router.get("/projects", response_model=List[Project])
async def get_projects():
    """Get all projects (public)"""
    try:
        projects = await db.projects.find().sort("created_at", -1).to_list(1000)
        return [Project(**project) for project in projects]
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Failed to fetch projects: {str(e)}")

@api_router.get("/projects/{project_id}", response_model=Project)
async def get_project(project_id: str):
    """Get specific project"""
    try:
        project = await db.projects.find_one({"id": project_id})
        if not project:
            raise HTTPException(status_code=404, detail="Project not found")
        return Project(**project)
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Failed to fetch project: {str(e)}")

@api_router.post("/projects", response_model=Project)
async def create_project(project_data: ProjectCreate):
    """Create project (admin)"""
    try:
        project = Project(**project_data.dict())
        await db.projects.insert_one(project.dict())
        return project
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Failed to create project: {str(e)}")

@api_router.put("/projects/{project_id}", response_model=Project)
async def update_project(project_id: str, project_data: ProjectCreate):
    """Update project (admin)"""
    try:
        result = await db.projects.update_one(
            {"id": project_id},
            {"$set": project_data.dict()}
        )
        if result.matched_count == 0:
            raise HTTPException(status_code=404, detail="Project not found")
        
        updated_project = await db.projects.find_one({"id": project_id})
        return Project(**updated_project)
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Failed to update project: {str(e)}")

@api_router.delete("/projects/{project_id}")
async def delete_project(project_id: str):
    """Delete project (admin)"""
    try:
        result = await db.projects.delete_one({"id": project_id})
        if result.deleted_count == 0:
            raise HTTPException(status_code=404, detail="Project not found")
        return {"message": "Project deleted successfully"}
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Failed to delete project: {str(e)}")


# Games Management Endpoints
@api_router.get("/games", response_model=List[Game])
async def get_games():
    """Get all games (public)"""
    try:
        games = await db.games.find().sort("created_at", -1).to_list(1000)
        return [Game(**game) for game in games]
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Failed to fetch games: {str(e)}")

@api_router.get("/games/{game_id}", response_model=Game)
async def get_game(game_id: str):
    """Get specific game"""
    try:
        game = await db.games.find_one({"id": game_id})
        if not game:
            raise HTTPException(status_code=404, detail="Game not found")
        return Game(**game)
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Failed to fetch game: {str(e)}")

@api_router.post("/games", response_model=Game)
async def create_game(game_data: GameCreate):
    """Create game (admin)"""
    try:
        game = Game(**game_data.dict())
        await db.games.insert_one(game.dict())
        return game
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Failed to create game: {str(e)}")

@api_router.put("/games/{game_id}", response_model=Game)
async def update_game(game_id: str, game_data: GameCreate):
    """Update game (admin)"""
    try:
        result = await db.games.update_one(
            {"id": game_id},
            {"$set": game_data.dict()}
        )
        if result.matched_count == 0:
            raise HTTPException(status_code=404, detail="Game not found")
        
        updated_game = await db.games.find_one({"id": game_id})
        return Game(**updated_game)
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Failed to update game: {str(e)}")

@api_router.delete("/games/{game_id}")
async def delete_game(game_id: str):
    """Delete game (admin)"""
    try:
        result = await db.games.delete_one({"id": game_id})
        if result.deleted_count == 0:
            raise HTTPException(status_code=404, detail="Game not found")
        return {"message": "Game deleted successfully"}
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Failed to delete game: {str(e)}")


# LaTeX Templates Management Endpoints
@api_router.get("/latex-templates", response_model=List[LaTeXTemplate])
async def get_latex_templates():
    """Get all LaTeX templates (public)"""
    try:
        templates = await db.latex_templates.find().sort("created_at", -1).to_list(1000)
        return [LaTeXTemplate(**template) for template in templates]
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Failed to fetch templates: {str(e)}")

@api_router.get("/latex-templates/{template_id}", response_model=LaTeXTemplate)
async def get_latex_template(template_id: str):
    """Get specific LaTeX template"""
    try:
        template = await db.latex_templates.find_one({"id": template_id})
        if not template:
            raise HTTPException(status_code=404, detail="Template not found")
        return LaTeXTemplate(**template)
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Failed to fetch template: {str(e)}")

@api_router.post("/latex-templates", response_model=LaTeXTemplate)
async def create_latex_template(template_data: LaTeXTemplateCreate):
    """Create LaTeX template (admin)"""
    try:
        template = LaTeXTemplate(**template_data.dict())
        await db.latex_templates.insert_one(template.dict())
        return template
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Failed to create template: {str(e)}")

@api_router.put("/latex-templates/{template_id}", response_model=LaTeXTemplate)
async def update_latex_template(template_id: str, template_data: LaTeXTemplateCreate):
    """Update LaTeX template (admin)"""
    try:
        result = await db.latex_templates.update_one(
            {"id": template_id},
            {"$set": template_data.dict()}
        )
        if result.matched_count == 0:
            raise HTTPException(status_code=404, detail="Template not found")
        
        updated_template = await db.latex_templates.find_one({"id": template_id})
        return LaTeXTemplate(**updated_template)
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Failed to update template: {str(e)}")

@api_router.delete("/latex-templates/{template_id}")
async def delete_latex_template(template_id: str):
    """Delete LaTeX template (admin)"""
    try:
        result = await db.latex_templates.delete_one({"id": template_id})
        if result.deleted_count == 0:
            raise HTTPException(status_code=404, detail="Template not found")
        return {"message": "Template deleted successfully"}
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Failed to delete template: {str(e)}")

@api_router.post("/latex-templates/{template_id}/download")
async def track_template_download(template_id: str):
    """Track template download"""
    try:
        result = await db.latex_templates.update_one(
            {"id": template_id},
            {"$inc": {"downloads": 1}}
        )
        if result.matched_count == 0:
            raise HTTPException(status_code=404, detail="Template not found")
        return {"message": "Download tracked"}
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Failed to track download: {str(e)}")


# Admin Dashboard Endpoints
@api_router.get("/admin/dashboard", response_model=DashboardStats)
async def get_dashboard_stats():
    """Get dashboard statistics (admin)"""
    try:
        total_contacts = await db.contacts.count_documents({})
        new_contacts = await db.contacts.count_documents({"status": "new"})
        total_projects = await db.projects.count_documents({})
        total_games = await db.games.count_documents({})
        total_templates = await db.latex_templates.count_documents({})
        
        # Sum all template downloads
        pipeline = [{"$group": {"_id": None, "total": {"$sum": "$downloads"}}}]
        template_downloads_result = await db.latex_templates.aggregate(pipeline).to_list(1)
        template_downloads = template_downloads_result[0]["total"] if template_downloads_result else 0
        
        return DashboardStats(
            total_contacts=total_contacts,
            new_contacts=new_contacts,
            total_projects=total_projects,
            total_games=total_games,
            total_templates=total_templates,
            template_downloads=template_downloads
        )
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Failed to fetch dashboard stats: {str(e)}")

@api_router.post("/admin/seed")
async def seed_database():
    """Seed database with sample data"""
    try:
        # Sample projects
        sample_projects = [
            {
                "id": str(uuid.uuid4()),
                "title": "Site E-commerce Mode",
                "description": "Boutique en ligne moderne avec système de paiement intégré",
                "image_url": "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=300&fit=crop",
                "category": "E-commerce",
                "technologies": ["React", "Node.js", "Stripe"],
                "status": "completed",
                "url": "https://example.com",
                "client": "Boutique Fashion",
                "featured": True,
                "created_at": datetime.utcnow()
            },
            {
                "id": str(uuid.uuid4()),
                "title": "Portfolio Architecte",
                "description": "Site vitrine élégant pour cabinet d'architecture",
                "image_url": "https://images.unsplash.com/photo-1517180102446-f3ece451e9d8?w=400&h=300&fit=crop",
                "category": "Vitrine",
                "technologies": ["HTML", "CSS", "JavaScript"],
                "status": "completed",
                "url": "https://example.com",
                "client": "Cabinet Architecture",
                "featured": False,
                "created_at": datetime.utcnow()
            },
            {
                "id": str(uuid.uuid4()),
                "title": "Plateforme SaaS",
                "description": "Application web complexe avec tableau de bord",
                "image_url": "https://images.unsplash.com/photo-1551650975-87deedd944c3?w=400&h=300&fit=crop",
                "category": "SaaS",
                "technologies": ["Vue.js", "Laravel", "MySQL"],
                "status": "in_progress",
                "client": "Startup Tech",
                "featured": True,
                "created_at": datetime.utcnow()
            }
        ]

        # Sample games
        sample_games = [
            {
                "id": str(uuid.uuid4()),
                "title": "Puzzle Quest",
                "description": "Jeu de puzzle addictif avec plus de 100 niveaux",
                "image_url": "https://images.unsplash.com/photo-1511512578047-dfb367046420?w=400&h=300&fit=crop",
                "genre": "Puzzle",
                "platform": "Web",
                "rating": 4.5,
                "status": "available",
                "play_url": "/games/puzzle-quest",
                "download_url": "/downloads/puzzle-quest.zip",
                "featured": True,
                "created_at": datetime.utcnow()
            },
            {
                "id": str(uuid.uuid4()),
                "title": "Space Runner",
                "description": "Course spatiale avec obstacles et power-ups",
                "image_url": "https://images.unsplash.com/photo-1538481199705-c710c4e965fc?w=400&h=300&fit=crop",
                "genre": "Action",
                "platform": "Web",
                "rating": 4.2,
                "status": "available",
                "play_url": "/games/space-runner",
                "download_url": "/downloads/space-runner.zip",
                "featured": False,
                "created_at": datetime.utcnow()
            },
            {
                "id": str(uuid.uuid4()),
                "title": "Word Master",
                "description": "Jeu de mots pour améliorer votre vocabulaire",
                "image_url": "https://images.unsplash.com/photo-1606092195730-5d7b9af1efc5?w=400&h=300&fit=crop",
                "genre": "Éducatif",
                "platform": "Web",
                "rating": 4.8,
                "status": "coming_soon",
                "featured": True,
                "created_at": datetime.utcnow()
            }
        ]

        # Sample LaTeX templates
        sample_templates = [
            {
                "id": str(uuid.uuid4()),
                "title": "Thèse de Doctorat - Sciences",
                "description": "Template complet pour thèse scientifique avec bibliographie automatique",
                "image_url": "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=400&h=300&fit=crop",
                "category": "Thèse",
                "pages": "150+ pages",
                "features": ["Bibliographie", "Index", "Tables", "Figures"],
                "downloads": 45,
                "download_url": "/downloads/these-sciences.zip",
                "preview_url": "/previews/these-sciences.pdf",
                "featured": True,
                "created_at": datetime.utcnow()
            },
            {
                "id": str(uuid.uuid4()),
                "title": "Mémoire Master - Lettres",
                "description": "Format adapté aux mémoires en sciences humaines et littéraires",
                "image_url": "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=400&h=300&fit=crop",
                "category": "Mémoire",
                "pages": "80+ pages",
                "features": ["Citations", "Annexes", "Glossaire"],
                "downloads": 32,
                "download_url": "/downloads/memoire-lettres.zip",
                "preview_url": "/previews/memoire-lettres.pdf",
                "featured": False,
                "created_at": datetime.utcnow()
            },
            {
                "id": str(uuid.uuid4()),
                "title": "Rapport de Stage - Entreprise",
                "description": "Template professionnel pour rapports de stage et projets",
                "image_url": "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=300&fit=crop",
                "category": "Rapport",
                "pages": "50+ pages",
                "features": ["Graphiques", "Tableaux", "Logo entreprise"],
                "downloads": 67,
                "download_url": "/downloads/rapport-stage.zip",
                "preview_url": "/previews/rapport-stage.pdf",
                "featured": True,
                "created_at": datetime.utcnow()
            }
        ]

        # Clear existing data
        await db.projects.delete_many({})
        await db.games.delete_many({})
        await db.latex_templates.delete_many({})

        # Insert sample data
        await db.projects.insert_many(sample_projects)
        await db.games.insert_many(sample_games)
        await db.latex_templates.insert_many(sample_templates)

        return {
            "message": "Database seeded successfully",
            "inserted": {
                "projects": len(sample_projects),
                "games": len(sample_games),
                "templates": len(sample_templates)
            }
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Failed to seed database: {str(e)}")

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
