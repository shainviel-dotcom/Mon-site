import React, { useState, useEffect } from 'react';
import { ExternalLink, Plus, Loader2 } from 'lucide-react';
import { toast } from 'sonner';
import axios from 'axios';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const WorkdesignPage = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchProjects = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`${API}/projects`);
      setProjects(response.data);
      setError(null);
    } catch (error) {
      console.error('Failed to fetch projects:', error);
      setError('Impossible de charger les projets');
      toast.error('Erreur lors du chargement des projets');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProjects();
  }, []);

  const handleAdminAccess = () => {
    toast.info('Fonctionnalité d\'administration en développement');
  };

  const handleViewSite = (url) => {
    if (url && url !== 'https://example.com') {
      window.open(url, '_blank');
    } else {
      toast.info('Lien du projet non disponible');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen py-20">
        <div className="container-custom">
          <div className="flex justify-center items-center h-64">
            <Loader2 className="w-8 h-8 animate-spin text-primary" />
            <span className="ml-3 text-primary">Chargement des projets...</span>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen py-20">
        <div className="container-custom">
          <div className="text-center">
            <p className="text-secondary mb-4">{error}</p>
            <button 
              onClick={fetchProjects}
              className="btn-primary"
            >
              Réessayer
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-20">
      <div className="container-custom">
        {/* Header */}
        <div className="text-center mb-16 fade-in-up">
          <h1 className="heading-1 mb-6">Workdesign</h1>
          <p className="body-large max-w-3xl mx-auto">
            Découvrez mes créations de sites web. Chaque projet est unique et conçu 
            pour répondre aux besoins spécifiques de mes clients professionnels.
          </p>
        </div>

        {/* Admin Section - You can add projects here */}
        <div className="bg-card border border-border-medium rounded-lg p-8 mb-12 text-center">
          <div className="text-primary mb-4">
            <Plus className="w-12 h-12 mx-auto" />
          </div>
          <h3 className="heading-2 text-lg mb-4">Espace Administrateur</h3>
          <p className="body-medium mb-6">
            Cette section vous permettra d'ajouter, modifier et gérer vos projets de sites web.
            Connectez-vous à votre interface d'administration pour commencer.
          </p>
          <button className="btn-primary" onClick={handleAdminAccess}>
            Accéder à l'administration
          </button>
        </div>

        {/* Projects Grid */}
        {projects.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project) => (
              <div key={project.id} className="portfolio-card fade-in-up">
                {/* Project Image */}
                <div className="relative overflow-hidden">
                  <img
                    src={project.image_url}
                    alt={project.title}
                    className="w-full h-48 object-cover transition-transform duration-300 hover:scale-105"
                  />
                  <div className="absolute top-4 right-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold uppercase ${
                      project.status === 'completed' 
                        ? 'bg-brand-primary text-text-inverse' 
                        : 'bg-secondary-olive text-text-primary'
                    }`}>
                      {project.status === 'completed' ? 'Terminé' : 'En cours'}
                    </span>
                  </div>
                  {project.featured && (
                    <div className="absolute top-4 left-4">
                      <span className="px-2 py-1 bg-secondary-yellow text-text-inverse rounded text-xs font-semibold">
                        ★ Vedette
                      </span>
                    </div>
                  )}
                </div>

                {/* Project Content */}
                <div className="p-6">
                  <div className="mb-4">
                    <span className="text-xs font-semibold uppercase text-primary tracking-wider">
                      {project.category}
                    </span>
                    {project.client && (
                      <span className="text-xs text-secondary ml-2">• {project.client}</span>
                    )}
                  </div>
                  
                  <h3 className="heading-2 text-lg mb-3">{project.title}</h3>
                  <p className="body-medium mb-4">{project.description}</p>
                  
                  {/* Technologies */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.technologies.map((tech, index) => (
                      <span 
                        key={index}
                        className="px-2 py-1 bg-border-medium text-secondary text-xs rounded"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Actions */}
                  <div className="flex space-x-3">
                    <button 
                      className="btn-primary flex-1"
                      onClick={() => handleViewSite(project.url)}
                    >
                      <ExternalLink className="w-4 h-4 mr-2" />
                      Voir le site
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <p className="body-medium mb-4">Aucun projet disponible pour le moment.</p>
            <p className="body-small text-secondary">
              Les projets seront bientôt ajoutés à ce portfolio.
            </p>
          </div>
        )}

        {/* Empty State Message */}
        <div className="text-center mt-16">
          <p className="body-medium">
            Plus de projets à venir... Revenez bientôt pour découvrir mes nouvelles créations !
          </p>
        </div>
      </div>
    </div>
  );
};

export default WorkdesignPage;