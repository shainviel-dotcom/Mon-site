# Shain85 Website - API Contracts

## Backend Implementation Plan

### 1. Database Models

#### Contact Submissions
```python
- id: str (UUID)
- name: str
- email: str  
- subject: str
- service: str (optional)
- message: str
- status: str ("new", "read", "replied")
- created_at: datetime
```

#### Projects (Workdesign Portfolio)
```python
- id: str (UUID)
- title: str
- description: str
- image_url: str
- category: str
- technologies: List[str]
- status: str ("completed", "in_progress")
- url: str (optional)
- client: str (optional)
- featured: bool
- created_at: datetime
```

#### Games Portfolio
```python
- id: str (UUID)
- title: str
- description: str
- image_url: str
- genre: str
- platform: str
- rating: float
- status: str ("available", "coming_soon")
- play_url: str (optional)
- download_url: str (optional)
- featured: bool
- created_at: datetime
```

#### LaTeX Templates
```python
- id: str (UUID)
- title: str
- description: str
- image_url: str (preview)
- category: str
- pages: str
- features: List[str]
- downloads: int
- download_url: str
- preview_url: str (optional)
- featured: bool
- created_at: datetime
```

### 2. API Endpoints

#### Contact Management
- `POST /api/contact` - Submit contact form
- `GET /api/contact` - Get all contact submissions (admin)
- `PUT /api/contact/{id}` - Update contact status (admin)

#### Projects Management  
- `GET /api/projects` - Get all projects (public)
- `GET /api/projects/{id}` - Get specific project
- `POST /api/projects` - Create project (admin)
- `PUT /api/projects/{id}` - Update project (admin)
- `DELETE /api/projects/{id}` - Delete project (admin)

#### Games Management
- `GET /api/games` - Get all games (public)
- `GET /api/games/{id}` - Get specific game
- `POST /api/games` - Create game (admin)
- `PUT /api/games/{id}` - Update game (admin)
- `DELETE /api/games/{id}` - Delete game (admin)

#### LaTeX Templates Management
- `GET /api/latex-templates` - Get all templates (public)
- `GET /api/latex-templates/{id}` - Get specific template
- `POST /api/latex-templates` - Create template (admin)
- `PUT /api/latex-templates/{id}` - Update template (admin)
- `DELETE /api/latex-templates/{id}` - Delete template (admin)
- `POST /api/latex-templates/{id}/download` - Track download

#### Admin Dashboard
- `GET /api/admin/dashboard` - Get dashboard stats
- `POST /api/admin/seed` - Seed database with sample data

### 3. Frontend Integration Changes

#### Remove Mock Data
- Delete imports from `mock.js` in all components
- Replace with API calls using axios

#### Update Components
- **HomePage**: Fetch featured items from APIs
- **WorkdesignPage**: Fetch projects from `/api/projects`
- **JeuxPage**: Fetch games from `/api/games`
- **LaTeXPage**: Fetch templates from `/api/latex-templates`
- **ContactPage**: Submit form to `/api/contact`

#### Add Admin Functionality
- Simple admin buttons that make API calls
- Success/error notifications using sonner
- Loading states for better UX

### 4. Key Integration Points

#### Contact Form Submission
```javascript
// OLD: Mock submission
const response = await submitContactForm(formData);

// NEW: Real API call
const response = await axios.post(`${API}/contact`, formData);
```

#### Portfolio Data Loading
```javascript
// OLD: Import from mock.js
import { mockProjects } from '../mock';

// NEW: API fetch
const response = await axios.get(`${API}/projects`);
const projects = response.data;
```

#### Admin Actions
```javascript
// Add new project
const handleAddProject = async (projectData) => {
  await axios.post(`${API}/projects`, projectData);
  // Reload projects list
};
```

### 5. Testing Strategy

#### Backend Testing
- Test all CRUD operations
- Verify contact form submission
- Check data validation
- Test error handling

#### Frontend Integration Testing
- Verify API calls work correctly
- Test form submissions
- Check portfolio data loading
- Test admin functionality
- Ensure proper error handling and user feedback

### 6. Sample Data Seeding

Create endpoint to populate database with current mock data for immediate functionality demonstration.