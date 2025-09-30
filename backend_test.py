#!/usr/bin/env python3
"""
Backend API Testing Suite for Shain85 Website
Tests all CRUD operations and endpoints
"""

import requests
import json
import sys
from datetime import datetime
import uuid

# Configuration
BASE_URL = "https://pro-sites-gaming.preview.emergentagent.com/api"
TIMEOUT = 30

class BackendTester:
    def __init__(self):
        self.test_results = []
        self.failed_tests = []
        
    def log_test(self, test_name, success, message="", response_data=None):
        """Log test result"""
        result = {
            "test": test_name,
            "success": success,
            "message": message,
            "timestamp": datetime.now().isoformat()
        }
        if response_data:
            result["response"] = response_data
        
        self.test_results.append(result)
        
        status = "✅ PASS" if success else "❌ FAIL"
        print(f"{status} {test_name}: {message}")
        
        if not success:
            self.failed_tests.append(test_name)
    
    def test_health_check(self):
        """Test basic API health"""
        try:
            response = requests.get(f"{BASE_URL}/health", timeout=TIMEOUT)
            if response.status_code == 200:
                data = response.json()
                self.log_test("Health Check", True, f"API is healthy - {data.get('status')}")
                return True
            else:
                self.log_test("Health Check", False, f"Status code: {response.status_code}")
                return False
        except Exception as e:
            self.log_test("Health Check", False, f"Connection error: {str(e)}")
            return False
    
    def test_contact_form_submission(self):
        """Test contact form submission endpoint"""
        test_contact = {
            "name": "Marie Dubois",
            "email": "marie.dubois@example.com",
            "subject": "Demande de devis site web",
            "service": "Développement Web",
            "message": "Bonjour, je souhaiterais obtenir un devis pour la création d'un site vitrine pour mon cabinet d'avocat. Merci."
        }
        
        try:
            # Test POST /api/contact
            response = requests.post(f"{BASE_URL}/contact", json=test_contact, timeout=TIMEOUT)
            
            if response.status_code == 200:
                data = response.json()
                contact_id = data.get('id')
                
                # Verify response structure
                required_fields = ['id', 'name', 'email', 'subject', 'message', 'status', 'created_at']
                missing_fields = [field for field in required_fields if field not in data]
                
                if missing_fields:
                    self.log_test("Contact Form Submission", False, f"Missing fields: {missing_fields}")
                    return False
                
                # Verify email validation worked
                if data['email'] != test_contact['email']:
                    self.log_test("Contact Form Submission", False, "Email validation failed")
                    return False
                
                # Verify default status
                if data['status'] != 'new':
                    self.log_test("Contact Form Submission", False, f"Expected status 'new', got '{data['status']}'")
                    return False
                
                self.log_test("Contact Form Submission", True, f"Contact created with ID: {contact_id}")
                
                # Test GET /api/contact to verify storage
                get_response = requests.get(f"{BASE_URL}/contact", timeout=TIMEOUT)
                if get_response.status_code == 200:
                    contacts = get_response.json()
                    if any(c['id'] == contact_id for c in contacts):
                        self.log_test("Contact Storage Verification", True, "Contact found in database")
                    else:
                        self.log_test("Contact Storage Verification", False, "Contact not found in database")
                else:
                    self.log_test("Contact Storage Verification", False, f"Failed to retrieve contacts: {get_response.status_code}")
                
                return True
            else:
                self.log_test("Contact Form Submission", False, f"Status code: {response.status_code}, Response: {response.text}")
                return False
                
        except Exception as e:
            self.log_test("Contact Form Submission", False, f"Error: {str(e)}")
            return False
    
    def test_projects_crud(self):
        """Test Projects CRUD operations"""
        test_project = {
            "title": "Site Web Restaurant Le Gourmet",
            "description": "Site vitrine moderne avec système de réservation en ligne et menu interactif",
            "image_url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=400&h=300&fit=crop",
            "category": "Restaurant",
            "technologies": ["React", "Node.js", "MongoDB"],
            "status": "completed",
            "url": "https://restaurant-legourmet.fr",
            "client": "Restaurant Le Gourmet",
            "featured": True
        }
        
        project_id = None
        
        try:
            # Test GET /api/projects (initial)
            response = requests.get(f"{BASE_URL}/projects", timeout=TIMEOUT)
            if response.status_code == 200:
                initial_projects = response.json()
                self.log_test("Projects GET (Initial)", True, f"Retrieved {len(initial_projects)} projects")
            else:
                self.log_test("Projects GET (Initial)", False, f"Status code: {response.status_code}")
                return False
            
            # Test POST /api/projects
            response = requests.post(f"{BASE_URL}/projects", json=test_project, timeout=TIMEOUT)
            if response.status_code == 200:
                data = response.json()
                project_id = data.get('id')
                
                # Verify response structure
                required_fields = ['id', 'title', 'description', 'category', 'technologies', 'status', 'created_at']
                missing_fields = [field for field in required_fields if field not in data]
                
                if missing_fields:
                    self.log_test("Projects POST", False, f"Missing fields: {missing_fields}")
                    return False
                
                self.log_test("Projects POST", True, f"Project created with ID: {project_id}")
            else:
                self.log_test("Projects POST", False, f"Status code: {response.status_code}, Response: {response.text}")
                return False
            
            # Test GET /api/projects/{id}
            if project_id:
                response = requests.get(f"{BASE_URL}/projects/{project_id}", timeout=TIMEOUT)
                if response.status_code == 200:
                    data = response.json()
                    if data['title'] == test_project['title']:
                        self.log_test("Projects GET by ID", True, f"Retrieved project: {data['title']}")
                    else:
                        self.log_test("Projects GET by ID", False, "Project data mismatch")
                        return False
                else:
                    self.log_test("Projects GET by ID", False, f"Status code: {response.status_code}")
                    return False
            
            # Test PUT /api/projects/{id}
            if project_id:
                updated_project = test_project.copy()
                updated_project['title'] = "Site Web Restaurant Le Gourmet - Version 2.0"
                updated_project['featured'] = False
                
                response = requests.put(f"{BASE_URL}/projects/{project_id}", json=updated_project, timeout=TIMEOUT)
                if response.status_code == 200:
                    data = response.json()
                    if data['title'] == updated_project['title'] and data['featured'] == False:
                        self.log_test("Projects PUT", True, "Project updated successfully")
                    else:
                        self.log_test("Projects PUT", False, "Update verification failed")
                        return False
                else:
                    self.log_test("Projects PUT", False, f"Status code: {response.status_code}")
                    return False
            
            # Test DELETE /api/projects/{id}
            if project_id:
                response = requests.delete(f"{BASE_URL}/projects/{project_id}", timeout=TIMEOUT)
                if response.status_code == 200:
                    self.log_test("Projects DELETE", True, "Project deleted successfully")
                    
                    # Verify deletion
                    verify_response = requests.get(f"{BASE_URL}/projects/{project_id}", timeout=TIMEOUT)
                    if verify_response.status_code == 404:
                        self.log_test("Projects DELETE Verification", True, "Project not found after deletion")
                    else:
                        self.log_test("Projects DELETE Verification", False, "Project still exists after deletion")
                else:
                    self.log_test("Projects DELETE", False, f"Status code: {response.status_code}")
                    return False
            
            return True
            
        except Exception as e:
            self.log_test("Projects CRUD", False, f"Error: {str(e)}")
            return False
    
    def test_games_crud(self):
        """Test Games CRUD operations"""
        test_game = {
            "title": "Aventure Mystique",
            "description": "Jeu d'aventure captivant dans un monde fantastique avec quêtes épiques",
            "image_url": "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=400&h=300&fit=crop",
            "genre": "Aventure",
            "platform": "PC/Web",
            "rating": 4.7,
            "status": "available",
            "play_url": "/games/aventure-mystique",
            "download_url": "/downloads/aventure-mystique.zip",
            "featured": True
        }
        
        game_id = None
        
        try:
            # Test GET /api/games
            response = requests.get(f"{BASE_URL}/games", timeout=TIMEOUT)
            if response.status_code == 200:
                games = response.json()
                self.log_test("Games GET", True, f"Retrieved {len(games)} games")
            else:
                self.log_test("Games GET", False, f"Status code: {response.status_code}")
                return False
            
            # Test POST /api/games
            response = requests.post(f"{BASE_URL}/games", json=test_game, timeout=TIMEOUT)
            if response.status_code == 200:
                data = response.json()
                game_id = data.get('id')
                
                # Verify rating validation
                if data['rating'] != test_game['rating']:
                    self.log_test("Games POST", False, "Rating validation failed")
                    return False
                
                self.log_test("Games POST", True, f"Game created with ID: {game_id}")
            else:
                self.log_test("Games POST", False, f"Status code: {response.status_code}, Response: {response.text}")
                return False
            
            # Test GET /api/games/{id}
            if game_id:
                response = requests.get(f"{BASE_URL}/games/{game_id}", timeout=TIMEOUT)
                if response.status_code == 200:
                    data = response.json()
                    self.log_test("Games GET by ID", True, f"Retrieved game: {data['title']}")
                else:
                    self.log_test("Games GET by ID", False, f"Status code: {response.status_code}")
                    return False
            
            # Test PUT /api/games/{id}
            if game_id:
                updated_game = test_game.copy()
                updated_game['rating'] = 4.9
                updated_game['status'] = "coming_soon"
                
                response = requests.put(f"{BASE_URL}/games/{game_id}", json=updated_game, timeout=TIMEOUT)
                if response.status_code == 200:
                    data = response.json()
                    if data['rating'] == 4.9 and data['status'] == "coming_soon":
                        self.log_test("Games PUT", True, "Game updated successfully")
                    else:
                        self.log_test("Games PUT", False, "Update verification failed")
                        return False
                else:
                    self.log_test("Games PUT", False, f"Status code: {response.status_code}")
                    return False
            
            # Test DELETE /api/games/{id}
            if game_id:
                response = requests.delete(f"{BASE_URL}/games/{game_id}", timeout=TIMEOUT)
                if response.status_code == 200:
                    self.log_test("Games DELETE", True, "Game deleted successfully")
                else:
                    self.log_test("Games DELETE", False, f"Status code: {response.status_code}")
                    return False
            
            return True
            
        except Exception as e:
            self.log_test("Games CRUD", False, f"Error: {str(e)}")
            return False
    
    def test_latex_templates_crud(self):
        """Test LaTeX Templates CRUD operations"""
        test_template = {
            "title": "Rapport de Projet - Ingénierie",
            "description": "Template professionnel pour rapports de projets d'ingénierie avec diagrammes et calculs",
            "image_url": "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=400&h=300&fit=crop",
            "category": "Rapport",
            "pages": "75+ pages",
            "features": ["Diagrammes", "Calculs", "Annexes techniques", "Bibliographie"],
            "download_url": "/downloads/rapport-ingenierie.zip",
            "preview_url": "/previews/rapport-ingenierie.pdf",
            "featured": True
        }
        
        template_id = None
        
        try:
            # Test GET /api/latex-templates
            response = requests.get(f"{BASE_URL}/latex-templates", timeout=TIMEOUT)
            if response.status_code == 200:
                templates = response.json()
                self.log_test("LaTeX Templates GET", True, f"Retrieved {len(templates)} templates")
            else:
                self.log_test("LaTeX Templates GET", False, f"Status code: {response.status_code}")
                return False
            
            # Test POST /api/latex-templates
            response = requests.post(f"{BASE_URL}/latex-templates", json=test_template, timeout=TIMEOUT)
            if response.status_code == 200:
                data = response.json()
                template_id = data.get('id')
                
                # Verify downloads field initialized to 0
                if data.get('downloads', -1) != 0:
                    self.log_test("LaTeX Templates POST", False, f"Expected downloads=0, got {data.get('downloads')}")
                    return False
                
                self.log_test("LaTeX Templates POST", True, f"Template created with ID: {template_id}")
            else:
                self.log_test("LaTeX Templates POST", False, f"Status code: {response.status_code}, Response: {response.text}")
                return False
            
            # Test download tracking
            if template_id:
                response = requests.post(f"{BASE_URL}/latex-templates/{template_id}/download", timeout=TIMEOUT)
                if response.status_code == 200:
                    self.log_test("LaTeX Template Download Tracking", True, "Download tracked successfully")
                    
                    # Verify download count increased
                    verify_response = requests.get(f"{BASE_URL}/latex-templates/{template_id}", timeout=TIMEOUT)
                    if verify_response.status_code == 200:
                        data = verify_response.json()
                        if data.get('downloads', 0) == 1:
                            self.log_test("Download Count Verification", True, "Download count incremented correctly")
                        else:
                            self.log_test("Download Count Verification", False, f"Expected downloads=1, got {data.get('downloads')}")
                    else:
                        self.log_test("Download Count Verification", False, "Failed to retrieve template for verification")
                else:
                    self.log_test("LaTeX Template Download Tracking", False, f"Status code: {response.status_code}")
                    return False
            
            # Test PUT /api/latex-templates/{id}
            if template_id:
                updated_template = test_template.copy()
                updated_template['title'] = "Rapport de Projet - Ingénierie Avancée"
                updated_template['featured'] = False
                
                response = requests.put(f"{BASE_URL}/latex-templates/{template_id}", json=updated_template, timeout=TIMEOUT)
                if response.status_code == 200:
                    data = response.json()
                    if data['title'] == updated_template['title']:
                        self.log_test("LaTeX Templates PUT", True, "Template updated successfully")
                    else:
                        self.log_test("LaTeX Templates PUT", False, "Update verification failed")
                        return False
                else:
                    self.log_test("LaTeX Templates PUT", False, f"Status code: {response.status_code}")
                    return False
            
            # Test DELETE /api/latex-templates/{id}
            if template_id:
                response = requests.delete(f"{BASE_URL}/latex-templates/{template_id}", timeout=TIMEOUT)
                if response.status_code == 200:
                    self.log_test("LaTeX Templates DELETE", True, "Template deleted successfully")
                else:
                    self.log_test("LaTeX Templates DELETE", False, f"Status code: {response.status_code}")
                    return False
            
            return True
            
        except Exception as e:
            self.log_test("LaTeX Templates CRUD", False, f"Error: {str(e)}")
            return False
    
    def test_admin_dashboard(self):
        """Test admin dashboard statistics"""
        try:
            response = requests.get(f"{BASE_URL}/admin/dashboard", timeout=TIMEOUT)
            if response.status_code == 200:
                data = response.json()
                
                # Verify required fields
                required_fields = ['total_contacts', 'new_contacts', 'total_projects', 'total_games', 'total_templates', 'template_downloads']
                missing_fields = [field for field in required_fields if field not in data]
                
                if missing_fields:
                    self.log_test("Admin Dashboard", False, f"Missing fields: {missing_fields}")
                    return False
                
                # Verify data types
                for field in required_fields:
                    if not isinstance(data[field], int):
                        self.log_test("Admin Dashboard", False, f"Field {field} should be integer, got {type(data[field])}")
                        return False
                
                self.log_test("Admin Dashboard", True, f"Stats retrieved: {data}")
                return True
            else:
                self.log_test("Admin Dashboard", False, f"Status code: {response.status_code}")
                return False
                
        except Exception as e:
            self.log_test("Admin Dashboard", False, f"Error: {str(e)}")
            return False
    
    def run_all_tests(self):
        """Run all backend tests"""
        print(f"🚀 Starting Backend API Tests for Shain85")
        print(f"📡 Base URL: {BASE_URL}")
        print("=" * 60)
        
        # Test in order of priority
        tests = [
            ("Health Check", self.test_health_check),
            ("Contact Form API", self.test_contact_form_submission),
            ("Projects CRUD API", self.test_projects_crud),
            ("Games CRUD API", self.test_games_crud),
            ("LaTeX Templates CRUD API", self.test_latex_templates_crud),
            ("Admin Dashboard API", self.test_admin_dashboard)
        ]
        
        passed = 0
        total = len(tests)
        
        for test_name, test_func in tests:
            print(f"\n🧪 Testing {test_name}...")
            if test_func():
                passed += 1
        
        print("\n" + "=" * 60)
        print(f"📊 TEST SUMMARY")
        print(f"✅ Passed: {passed}/{total}")
        print(f"❌ Failed: {total - passed}/{total}")
        
        if self.failed_tests:
            print(f"\n🚨 Failed Tests:")
            for test in self.failed_tests:
                print(f"   - {test}")
        
        print(f"\n📝 Detailed results saved to test log")
        
        return passed == total

if __name__ == "__main__":
    tester = BackendTester()
    success = tester.run_all_tests()
    
    # Save detailed results
    with open('/app/backend_test_results.json', 'w') as f:
        json.dump(tester.test_results, f, indent=2)
    
    sys.exit(0 if success else 1)