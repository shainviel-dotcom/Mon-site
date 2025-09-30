import React, { useState, useEffect } from 'react';
import { 
  Plus, Edit2, Trash2, Eye, Download, Mail, BarChart3, 
  Loader2, Save, X, ExternalLink 
} from 'lucide-react';
import { toast } from 'sonner';
import axios from 'axios';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const AdminPage = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [loading, setLoading] = useState(false);
  const [stats, setStats] = useState(null);
  
  // Data states
  const [projects, setProjects] = useState([]);
  const [games, setGames] = useState([]);
  const [templates, setTemplates] = useState([]);
  const [contacts, setContacts] = useState([]);
  
  // Modal states
  const [showModal, setShowModal] = useState(false);
  const [modalType, setModalType] = useState('');
  const [editingItem, setEditingItem] = useState(null);

  // Form states
  const [projectForm, setProjectForm] = useState({
    title: '', description: '', image_url: '', category: '', 
    technologies: '', status: 'completed', url: '', client: '', featured: false
  });
  
  const [gameForm, setGameForm] = useState({
    title: '', description: '', image_url: '', genre: '', platform: 'Web',
    rating: 0, status: 'available', play_url: '', download_url: '', featured: false
  });
  
  const [templateForm, setTemplateForm] = useState({
    title: '', description: '', image_url: '', category: '', pages: '',
    features: '', download_url: '', preview_url: '', featured: false
  });

  // Fetch all data
  const fetchData = async () => {
    try {
      setLoading(true);
      const [statsRes, projectsRes, gamesRes, templatesRes, contactsRes] = await Promise.all([
        axios.get(`${API}/admin/dashboard`),
        axios.get(`${API}/projects`),
        axios.get(`${API}/games`),
        axios.get(`${API}/latex-templates`),
        axios.get(`${API}/contact`)
      ]);
      
      setStats(statsRes.data);
      setProjects(projectsRes.data);
      setGames(gamesRes.data);
      setTemplates(templatesRes.data);
      setContacts(contactsRes.data);
    } catch (error) {
      toast.error('Erreur lors du chargement des données');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  // Modal functions
  const openModal = (type, item = null) => {
    setModalType(type);
    setEditingItem(item);
    
    if (item) {
      if (type === 'project') {
        setProjectForm({
          ...item,
          technologies: Array.isArray(item.technologies) ? item.technologies.join(', ') : item.technologies
        });
      } else if (type === 'game') {
        setGameForm(item);
      } else if (type === 'template') {
        setTemplateForm({
          ...item,
          features: Array.isArray(item.features) ? item.features.join(', ') : item.features
        });
      }
    } else {
      // Reset forms for new items
      setProjectForm({
        title: '', description: '', image_url: '', category: '', 
        technologies: '', status: 'completed', url: '', client: '', featured: false
      });
      setGameForm({
        title: '', description: '', image_url: '', genre: '', platform: 'Web',
        rating: 0, status: 'available', play_url: '', download_url: '', featured: false
      });
      setTemplateForm({
        title: '', description: '', image_url: '', category: '', pages: '',
        features: '', download_url: '', preview_url: '', featured: false
      });
    }
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setModalType('');
    setEditingItem(null);
  };

  // CRUD operations
  const saveProject = async () => {
    try {
      const formData = {
        ...projectForm,
        technologies: projectForm.technologies.split(',').map(t => t.trim()).filter(t => t)
      };

      if (editingItem) {
        await axios.put(`${API}/projects/${editingItem.id}`, formData);
        toast.success('Projet mis à jour');
      } else {
        await axios.post(`${API}/projects`, formData);
        toast.success('Projet créé');
      }
      closeModal();
      fetchData();
    } catch (error) {
      toast.error('Erreur lors de la sauvegarde');
    }
  };

  const saveGame = async () => {
    try {
      if (editingItem) {
        await axios.put(`${API}/games/${editingItem.id}`, gameForm);
        toast.success('Jeu mis à jour');
      } else {
        await axios.post(`${API}/games`, gameForm);
        toast.success('Jeu créé');
      }
      closeModal();
      fetchData();
    } catch (error) {
      toast.error('Erreur lors de la sauvegarde');
    }
  };

  const saveTemplate = async () => {
    try {
      const formData = {
        ...templateForm,
        features: templateForm.features.split(',').map(f => f.trim()).filter(f => f)
      };

      if (editingItem) {
        await axios.put(`${API}/latex-templates/${editingItem.id}`, formData);
        toast.success('Template mis à jour');
      } else {
        await axios.post(`${API}/latex-templates`, formData);
        toast.success('Template créé');
      }
      closeModal();
      fetchData();
    } catch (error) {
      toast.error('Erreur lors de la sauvegarde');
    }
  };

  const deleteItem = async (type, id) => {
    if (!window.confirm('Êtes-vous sûr de vouloir supprimer cet élément ?')) return;
    
    try {
      await axios.delete(`${API}/${type}s/${id}`);
      toast.success('Élément supprimé');
      fetchData();
    } catch (error) {
      toast.error('Erreur lors de la suppression');
    }
  };

  const markContactAsRead = async (contactId) => {
    try {
      await axios.put(`${API}/contact/${contactId}?status=read`);
      toast.success('Contact marqué comme lu');
      fetchData();
    } catch (error) {
      toast.error('Erreur lors de la mise à jour');
    }
  };

  if (loading && !stats) {
    return (
      <div className="min-h-screen bg-page flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
        <span className="ml-3 text-primary">Chargement de l'administration...</span>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-page">
      <div className="container-custom py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="heading-1 mb-4">Administration Shain85</h1>
          <p className="text-secondary">Interface de gestion pour votre site web</p>
        </div>

        {/* Navigation Tabs */}
        <div className="flex flex-wrap gap-4 mb-8 border-b border-border-medium">
          {[
            { key: 'dashboard', label: 'Tableau de Bord', icon: <BarChart3 className="w-4 h-4" /> },
            { key: 'projects', label: 'Projets Web', icon: <Edit2 className="w-4 h-4" /> },
            { key: 'games', label: 'Jeux Vidéos', icon: <Plus className="w-4 h-4" /> },
            { key: 'templates', label: 'Templates LaTeX', icon: <Download className="w-4 h-4" /> },
            { key: 'contacts', label: 'Messages', icon: <Mail className="w-4 h-4" /> }
          ].map(tab => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`flex items-center space-x-2 px-4 py-2 border-b-2 transition-colors ${
                activeTab === tab.key 
                  ? 'border-brand-primary text-primary' 
                  : 'border-transparent text-secondary hover:text-primary'
              }`}
            >
              {tab.icon}
              <span>{tab.label}</span>
            </button>
          ))}
        </div>

        {/* Dashboard Tab */}
        {activeTab === 'dashboard' && stats && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="portfolio-card p-6 text-center">
                <div className="text-3xl font-bold text-primary mb-2">{stats.total_contacts}</div>
                <div className="text-secondary">Messages reçus</div>
                <div className="text-xs text-brand-primary mt-1">{stats.new_contacts} nouveaux</div>
              </div>
              <div className="portfolio-card p-6 text-center">
                <div className="text-3xl font-bold text-primary mb-2">{stats.total_projects}</div>
                <div className="text-secondary">Projets Web</div>
              </div>
              <div className="portfolio-card p-6 text-center">
                <div className="text-3xl font-bold text-primary mb-2">{stats.total_games}</div>
                <div className="text-secondary">Jeux Vidéos</div>
              </div>
              <div className="portfolio-card p-6 text-center">
                <div className="text-3xl font-bold text-primary mb-2">{stats.template_downloads}</div>
                <div className="text-secondary">Téléchargements LaTeX</div>
              </div>
            </div>
          </div>
        )}

        {/* Projects Tab */}
        {activeTab === 'projects' && (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="heading-2">Gestion des Projets Web</h2>
              <button 
                onClick={() => openModal('project')}
                className="btn-primary"
              >
                <Plus className="w-4 h-4 mr-2" />
                Nouveau Projet
              </button>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {projects.map(project => (
                <div key={project.id} className="portfolio-card">
                  <img 
                    src={project.image_url} 
                    alt={project.title}
                    className="w-full h-40 object-cover"
                  />
                  <div className="p-4">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="font-semibold text-primary">{project.title}</h3>
                      {project.featured && <span className="text-xs bg-brand-primary text-text-inverse px-2 py-1 rounded">★</span>}
                    </div>
                    <p className="text-secondary text-sm mb-3">{project.description}</p>
                    <div className="flex space-x-2">
                      <button 
                        onClick={() => openModal('project', project)}
                        className="btn-secondary flex-1"
                      >
                        <Edit2 className="w-3 h-3 mr-1" />
                        Modifier
                      </button>
                      <button 
                        onClick={() => deleteItem('project', project.id)}
                        className="btn-secondary text-red-400 border-red-400 hover:bg-red-400"
                      >
                        <Trash2 className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Games Tab */}
        {activeTab === 'games' && (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="heading-2">Gestion des Jeux Vidéos</h2>
              <button 
                onClick={() => openModal('game')}
                className="btn-primary"
              >
                <Plus className="w-4 h-4 mr-2" />
                Nouveau Jeu
              </button>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {games.map(game => (
                <div key={game.id} className="portfolio-card">
                  <img 
                    src={game.image_url} 
                    alt={game.title}
                    className="w-full h-40 object-cover"
                  />
                  <div className="p-4">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="font-semibold text-primary">{game.title}</h3>
                      <div className="flex items-center space-x-2">
                        {game.featured && <span className="text-xs bg-brand-primary text-text-inverse px-2 py-1 rounded">★</span>}
                        <span className="text-xs text-secondary">{game.rating}/5</span>
                      </div>
                    </div>
                    <p className="text-secondary text-sm mb-3">{game.description}</p>
                    <div className="flex space-x-2">
                      <button 
                        onClick={() => openModal('game', game)}
                        className="btn-secondary flex-1"
                      >
                        <Edit2 className="w-3 h-3 mr-1" />
                        Modifier
                      </button>
                      <button 
                        onClick={() => deleteItem('game', game.id)}
                        className="btn-secondary text-red-400 border-red-400 hover:bg-red-400"
                      >
                        <Trash2 className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Templates Tab */}
        {activeTab === 'templates' && (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="heading-2">Gestion des Templates LaTeX</h2>
              <button 
                onClick={() => openModal('template')}
                className="btn-primary"
              >
                <Plus className="w-4 h-4 mr-2" />
                Nouveau Template
              </button>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {templates.map(template => (
                <div key={template.id} className="portfolio-card">
                  <img 
                    src={template.image_url} 
                    alt={template.title}
                    className="w-full h-40 object-cover"
                  />
                  <div className="p-4">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="font-semibold text-primary">{template.title}</h3>
                      <div className="flex items-center space-x-2">
                        {template.featured && <span className="text-xs bg-brand-primary text-text-inverse px-2 py-1 rounded">★</span>}
                        <span className="text-xs text-secondary">{template.downloads} dl</span>
                      </div>
                    </div>
                    <p className="text-secondary text-sm mb-3">{template.description}</p>
                    <div className="flex space-x-2">
                      <button 
                        onClick={() => openModal('template', template)}
                        className="btn-secondary flex-1"
                      >
                        <Edit2 className="w-3 h-3 mr-1" />
                        Modifier
                      </button>
                      <button 
                        onClick={() => deleteItem('latex-template', template.id)}
                        className="btn-secondary text-red-400 border-red-400 hover:bg-red-400"
                      >
                        <Trash2 className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Contacts Tab */}
        {activeTab === 'contacts' && (
          <div className="space-y-6">
            <h2 className="heading-2">Messages Reçus</h2>
            
            <div className="space-y-4">
              {contacts.map(contact => (
                <div key={contact.id} className={`portfolio-card p-6 ${contact.status === 'new' ? 'border-brand-primary' : ''}`}>
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="font-semibold text-primary">{contact.name}</h3>
                      <p className="text-secondary text-sm">{contact.email}</p>
                    </div>
                    <div className="text-right">
                      <span className={`px-2 py-1 rounded text-xs ${
                        contact.status === 'new' 
                          ? 'bg-brand-primary text-text-inverse' 
                          : 'bg-border-medium text-secondary'
                      }`}>
                        {contact.status === 'new' ? 'Nouveau' : 'Lu'}
                      </span>
                      <p className="text-xs text-secondary mt-1">
                        {new Date(contact.created_at).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                  
                  <div className="mb-4">
                    <h4 className="font-medium text-primary mb-2">{contact.subject}</h4>
                    {contact.service && (
                      <p className="text-secondary text-sm mb-2">Service: {contact.service}</p>
                    )}
                    <p className="text-secondary">{contact.message}</p>
                  </div>
                  
                  <div className="flex space-x-3">
                    <a href={`mailto:${contact.email}`} className="btn-primary">
                      <Mail className="w-4 h-4 mr-2" />
                      Répondre
                    </a>
                    {contact.status === 'new' && (
                      <button 
                        onClick={() => markContactAsRead(contact.id)}
                        className="btn-secondary"
                      >
                        <Eye className="w-4 h-4 mr-2" />
                        Marquer comme lu
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Quick Actions */}
        <div className="fixed bottom-6 right-6">
          <a 
            href="/"
            target="_blank"
            className="btn-primary"
          >
            <ExternalLink className="w-4 h-4 mr-2" />
            Voir le site
          </a>
        </div>
      </div>

      {/* Modal for editing */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-card rounded-lg p-6 max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center mb-6">
              <h3 className="heading-2">
                {editingItem ? 'Modifier' : 'Nouveau'} {
                  modalType === 'project' ? 'Projet' : 
                  modalType === 'game' ? 'Jeu' : 'Template'
                }
              </h3>
              <button onClick={closeModal} className="text-secondary hover:text-primary">
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Project Form */}
            {modalType === 'project' && (
              <div className="space-y-4">
                <input
                  type="text"
                  placeholder="Titre du projet"
                  value={projectForm.title}
                  onChange={(e) => setProjectForm({...projectForm, title: e.target.value})}
                  className="w-full px-4 py-3 bg-page border border-border-medium rounded-lg text-primary"
                />
                <textarea
                  placeholder="Description"
                  value={projectForm.description}
                  onChange={(e) => setProjectForm({...projectForm, description: e.target.value})}
                  className="w-full px-4 py-3 bg-page border border-border-medium rounded-lg text-primary h-24"
                />
                <input
                  type="url"
                  placeholder="URL de l'image"
                  value={projectForm.image_url}
                  onChange={(e) => setProjectForm({...projectForm, image_url: e.target.value})}
                  className="w-full px-4 py-3 bg-page border border-border-medium rounded-lg text-primary"
                />
                <div className="grid grid-cols-2 gap-4">
                  <input
                    type="text"
                    placeholder="Catégorie"
                    value={projectForm.category}
                    onChange={(e) => setProjectForm({...projectForm, category: e.target.value})}
                    className="px-4 py-3 bg-page border border-border-medium rounded-lg text-primary"
                  />
                  <select
                    value={projectForm.status}
                    onChange={(e) => setProjectForm({...projectForm, status: e.target.value})}
                    className="px-4 py-3 bg-page border border-border-medium rounded-lg text-primary"
                  >
                    <option value="completed">Terminé</option>
                    <option value="in_progress">En cours</option>
                  </select>
                </div>
                <input
                  type="text"
                  placeholder="Technologies (séparées par des virgules)"
                  value={projectForm.technologies}
                  onChange={(e) => setProjectForm({...projectForm, technologies: e.target.value})}
                  className="w-full px-4 py-3 bg-page border border-border-medium rounded-lg text-primary"
                />
                <div className="grid grid-cols-2 gap-4">
                  <input
                    type="url"
                    placeholder="URL du site (optionnel)"
                    value={projectForm.url}
                    onChange={(e) => setProjectForm({...projectForm, url: e.target.value})}
                    className="px-4 py-3 bg-page border border-border-medium rounded-lg text-primary"
                  />
                  <input
                    type="text"
                    placeholder="Client (optionnel)"
                    value={projectForm.client}
                    onChange={(e) => setProjectForm({...projectForm, client: e.target.value})}
                    className="px-4 py-3 bg-page border border-border-medium rounded-lg text-primary"
                  />
                </div>
                <label className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    checked={projectForm.featured}
                    onChange={(e) => setProjectForm({...projectForm, featured: e.target.checked})}
                    className="rounded"
                  />
                  <span className="text-primary">Projet en vedette</span>
                </label>
                <div className="flex space-x-4 pt-4">
                  <button onClick={saveProject} className="btn-primary flex-1">
                    <Save className="w-4 h-4 mr-2" />
                    Sauvegarder
                  </button>
                  <button onClick={closeModal} className="btn-secondary">
                    Annuler
                  </button>
                </div>
              </div>
            )}

            {/* Game Form */}
            {modalType === 'game' && (
              <div className="space-y-4">
                <input
                  type="text"
                  placeholder="Titre du jeu"
                  value={gameForm.title}
                  onChange={(e) => setGameForm({...gameForm, title: e.target.value})}
                  className="w-full px-4 py-3 bg-page border border-border-medium rounded-lg text-primary"
                />
                <textarea
                  placeholder="Description"
                  value={gameForm.description}
                  onChange={(e) => setGameForm({...gameForm, description: e.target.value})}
                  className="w-full px-4 py-3 bg-page border border-border-medium rounded-lg text-primary h-24"
                />
                <input
                  type="url"
                  placeholder="URL de l'image"
                  value={gameForm.image_url}
                  onChange={(e) => setGameForm({...gameForm, image_url: e.target.value})}
                  className="w-full px-4 py-3 bg-page border border-border-medium rounded-lg text-primary"
                />
                <div className="grid grid-cols-3 gap-4">
                  <input
                    type="text"
                    placeholder="Genre"
                    value={gameForm.genre}
                    onChange={(e) => setGameForm({...gameForm, genre: e.target.value})}
                    className="px-4 py-3 bg-page border border-border-medium rounded-lg text-primary"
                  />
                  <input
                    type="text"
                    placeholder="Plateforme"
                    value={gameForm.platform}
                    onChange={(e) => setGameForm({...gameForm, platform: e.target.value})}
                    className="px-4 py-3 bg-page border border-border-medium rounded-lg text-primary"
                  />
                  <input
                    type="number"
                    placeholder="Note (0-5)"
                    min="0"
                    max="5"
                    step="0.1"
                    value={gameForm.rating}
                    onChange={(e) => setGameForm({...gameForm, rating: parseFloat(e.target.value)})}
                    className="px-4 py-3 bg-page border border-border-medium rounded-lg text-primary"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <select
                    value={gameForm.status}
                    onChange={(e) => setGameForm({...gameForm, status: e.target.value})}
                    className="px-4 py-3 bg-page border border-border-medium rounded-lg text-primary"
                  >
                    <option value="available">Disponible</option>
                    <option value="coming_soon">Bientôt disponible</option>
                  </select>
                  <label className="flex items-center space-x-2">
                    <input
                      type="checkbox"
                      checked={gameForm.featured}
                      onChange={(e) => setGameForm({...gameForm, featured: e.target.checked})}
                      className="rounded"
                    />
                    <span className="text-primary">Jeu en vedette</span>
                  </label>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <input
                    type="url"
                    placeholder="URL pour jouer (optionnel)"
                    value={gameForm.play_url}
                    onChange={(e) => setGameForm({...gameForm, play_url: e.target.value})}
                    className="px-4 py-3 bg-page border border-border-medium rounded-lg text-primary"
                  />
                  <input
                    type="url"
                    placeholder="URL de téléchargement (optionnel)"
                    value={gameForm.download_url}
                    onChange={(e) => setGameForm({...gameForm, download_url: e.target.value})}
                    className="px-4 py-3 bg-page border border-border-medium rounded-lg text-primary"
                  />
                </div>
                <div className="flex space-x-4 pt-4">
                  <button onClick={saveGame} className="btn-primary flex-1">
                    <Save className="w-4 h-4 mr-2" />
                    Sauvegarder
                  </button>
                  <button onClick={closeModal} className="btn-secondary">
                    Annuler
                  </button>
                </div>
              </div>
            )}

            {/* Template Form */}
            {modalType === 'template' && (
              <div className="space-y-4">
                <input
                  type="text"
                  placeholder="Titre du template"
                  value={templateForm.title}
                  onChange={(e) => setTemplateForm({...templateForm, title: e.target.value})}
                  className="w-full px-4 py-3 bg-page border border-border-medium rounded-lg text-primary"
                />
                <textarea
                  placeholder="Description"
                  value={templateForm.description}
                  onChange={(e) => setTemplateForm({...templateForm, description: e.target.value})}
                  className="w-full px-4 py-3 bg-page border border-border-medium rounded-lg text-primary h-24"
                />
                <input
                  type="url"
                  placeholder="URL de l'image"
                  value={templateForm.image_url}
                  onChange={(e) => setTemplateForm({...templateForm, image_url: e.target.value})}
                  className="w-full px-4 py-3 bg-page border border-border-medium rounded-lg text-primary"
                />
                <div className="grid grid-cols-2 gap-4">
                  <input
                    type="text"
                    placeholder="Catégorie"
                    value={templateForm.category}
                    onChange={(e) => setTemplateForm({...templateForm, category: e.target.value})}
                    className="px-4 py-3 bg-page border border-border-medium rounded-lg text-primary"
                  />
                  <input
                    type="text"
                    placeholder="Nombre de pages"
                    value={templateForm.pages}
                    onChange={(e) => setTemplateForm({...templateForm, pages: e.target.value})}
                    className="px-4 py-3 bg-page border border-border-medium rounded-lg text-primary"
                  />
                </div>
                <input
                  type="text"
                  placeholder="Fonctionnalités (séparées par des virgules)"
                  value={templateForm.features}
                  onChange={(e) => setTemplateForm({...templateForm, features: e.target.value})}
                  className="w-full px-4 py-3 bg-page border border-border-medium rounded-lg text-primary"
                />
                <div className="grid grid-cols-2 gap-4">
                  <input
                    type="url"
                    placeholder="URL de téléchargement"
                    value={templateForm.download_url}
                    onChange={(e) => setTemplateForm({...templateForm, download_url: e.target.value})}
                    className="px-4 py-3 bg-page border border-border-medium rounded-lg text-primary"
                  />
                  <input
                    type="url"
                    placeholder="URL d'aperçu (optionnel)"
                    value={templateForm.preview_url}
                    onChange={(e) => setTemplateForm({...templateForm, preview_url: e.target.value})}
                    className="px-4 py-3 bg-page border border-border-medium rounded-lg text-primary"
                  />
                </div>
                <label className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    checked={templateForm.featured}
                    onChange={(e) => setTemplateForm({...templateForm, featured: e.target.checked})}
                    className="rounded"
                  />
                  <span className="text-primary">Template en vedette</span>
                </label>
                <div className="flex space-x-4 pt-4">
                  <button onClick={saveTemplate} className="btn-primary flex-1">
                    <Save className="w-4 h-4 mr-2" />
                    Sauvegarder
                  </button>
                  <button onClick={closeModal} className="btn-secondary">
                    Annuler
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminPage;