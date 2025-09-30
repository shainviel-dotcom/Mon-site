import React, { useState, useEffect } from 'react';
import { Download, FileText, Plus, Eye, Loader2 } from 'lucide-react';
import { toast } from 'sonner';
import axios from 'axios';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const LaTeXPage = () => {
  const [templates, setTemplates] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchTemplates = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`${API}/latex-templates`);
      setTemplates(response.data);
      setError(null);
    } catch (error) {
      console.error('Failed to fetch templates:', error);
      setError('Impossible de charger les templates');
      toast.error('Erreur lors du chargement des templates');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTemplates();
  }, []);

  const handleAddTemplate = () => {
    toast.info('Fonctionnalité d\'ajout en développement');
  };

  const handleDownloadTemplate = async (template) => {
    try {
      // Track download
      await axios.post(`${API}/latex-templates/${template.id}/download`);
      
      if (template.download_url && !template.download_url.startsWith('/downloads/')) {
        window.open(template.download_url, '_blank');
      } else {
        toast.info(`Téléchargement de "${template.title}" bientôt disponible`);
      }
    } catch (error) {
      toast.error('Erreur lors du téléchargement');
    }
  };

  const handlePreviewTemplate = (template) => {
    if (template.preview_url && !template.preview_url.startsWith('/previews/')) {
      window.open(template.preview_url, '_blank');
    } else {
      toast.info(`Aperçu de "${template.title}" bientôt disponible`);
    }
  };

  const services = [
    {
      title: "Mise en page de thèse",
      price: "100€",
      description: "Formatage professionnel de votre document existant",
      features: [
        "Formatage selon normes académiques",
        "Table des matières automatique", 
        "Bibliographie organisée",
        "Corrections de mise en page"
      ]
    },
    {
      title: "Thèse avec figures graphiques",
      price: "500€", 
      description: "Service complet avec création de contenu visuel",
      features: [
        "Tout de la mise en page simple",
        "Création de figures sur mesure",
        "Graphiques et schémas",
        "Design visuel avancé"
      ]
    }
  ];

  if (loading) {
    return (
      <div className="min-h-screen py-20">
        <div className="container-custom">
          <div className="flex justify-center items-center h-64">
            <Loader2 className="w-8 h-8 animate-spin text-primary" />
            <span className="ml-3 text-primary">Chargement des templates...</span>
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
              onClick={fetchTemplates}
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
          <h1 className="heading-1 mb-6">LaTeX & Templates</h1>
          <p className="body-large max-w-3xl mx-auto">
            Templates LaTeX professionnels et services de mise en page pour thèses, mémoires 
            et rapports académiques. Qualité typographique et respect des normes universitaires.
          </p>
        </div>

        {/* Admin Section - You can add templates here */}
        <div className="bg-card border border-border-medium rounded-lg p-8 mb-12 text-center">
          <div className="text-primary mb-4">
            <Plus className="w-12 h-12 mx-auto" />
          </div>
          <h3 className="heading-2 text-lg mb-4">Espace Templates</h3>
          <p className="body-medium mb-6">
            Cette section vous permettra d'ajouter, modifier et gérer vos templates LaTeX.
            Organisez votre collection et facilitez l'accès à vos clients.
          </p>
          <button className="btn-primary" onClick={handleAddTemplate}>
            Ajouter un template
          </button>
        </div>

        {/* Templates Grid */}
        <div className="mb-16">
          <h2 className="heading-2 mb-8 text-center">Templates Disponibles</h2>
          {templates.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {templates.map((template) => (
                <div key={template.id} className="portfolio-card fade-in-up">
                  {/* Template Preview */}
                  <div className="relative overflow-hidden">
                    <img
                      src={template.image_url}
                      alt={template.title}
                      className="w-full h-48 object-cover transition-transform duration-300 hover:scale-105"
                    />
                    <div className="absolute top-4 right-4">
                      <span className="px-3 py-1 bg-brand-primary text-text-inverse rounded-full text-xs font-semibold uppercase">
                        {template.category}
                      </span>
                    </div>
                    {template.featured && (
                      <div className="absolute top-4 left-4">
                        <span className="px-2 py-1 bg-secondary-yellow text-text-inverse rounded text-xs font-semibold">
                          ★ Vedette
                        </span>
                      </div>
                    )}
                    {/* Preview overlay */}
                    <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity">
                      <Eye className="w-12 h-12 text-brand-primary" />
                    </div>
                  </div>

                  {/* Template Content */}
                  <div className="p-6">
                    <h3 className="heading-2 text-lg mb-3">{template.title}</h3>
                    <p className="body-medium mb-4">{template.description}</p>
                    
                    {/* Template Info */}
                    <div className="flex justify-between items-center mb-4">
                      <span className="text-xs text-secondary uppercase tracking-wider">
                        {template.pages}
                      </span>
                      <span className="text-xs text-secondary">
                        {template.downloads} téléchargements
                      </span>
                    </div>

                    {/* Features */}
                    <div className="flex flex-wrap gap-2 mb-6">
                      {template.features.map((feature, index) => (
                        <span 
                          key={index}
                          className="px-2 py-1 bg-border-medium text-secondary text-xs rounded"
                        >
                          {feature}
                        </span>
                      ))}
                    </div>

                    {/* Actions */}
                    <div className="space-y-3">
                      <button 
                        className="btn-primary w-full"
                        onClick={() => handleDownloadTemplate(template)}
                      >
                        <Download className="w-4 h-4 mr-2" />
                        Télécharger
                      </button>
                      <button 
                        className="btn-secondary w-full"
                        onClick={() => handlePreviewTemplate(template)}
                      >
                        <Eye className="w-4 h-4 mr-2" />
                        Aperçu
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <p className="body-medium mb-4">Aucun template disponible pour le moment.</p>
              <p className="body-small text-secondary">
                Les templates seront bientôt ajoutés à cette collection.
              </p>
            </div>
          )}
        </div>

        {/* Services Section */}
        <div className="mb-16">
          <h2 className="heading-2 mb-8 text-center">Services de Mise en Page</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {services.map((service, index) => (
              <div key={index} className="portfolio-card p-8">
                <div className="text-center mb-6">
                  <h3 className="heading-2 text-lg mb-2">{service.title}</h3>
                  <div className="text-primary font-bold text-3xl mb-2">{service.price}</div>
                  <p className="body-medium">{service.description}</p>
                </div>
                
                <ul className="space-y-3 mb-8">
                  {service.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-start space-x-3">
                      <FileText className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                      <span className="body-small text-secondary">{feature}</span>
                    </li>
                  ))}
                </ul>

                <button 
                  className="btn-primary w-full"
                  onClick={() => window.location.href = '/contact'}
                >
                  Commander ce service
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* LaTeX Help Section */}
        <div className="bg-card rounded-lg p-8 text-center">
          <h2 className="heading-2 mb-4">Besoin d'Aide avec LaTeX ?</h2>
          <p className="body-medium mb-6 max-w-2xl mx-auto">
            LaTeX peut sembler complexe au début. Je propose aussi de la formation 
            et du support personnalisé pour vous aider à maîtriser cet outil puissant.
          </p>
          <button 
            className="btn-primary"
            onClick={() => window.location.href = '/contact'}
          >
            Demander de l'aide
          </button>
        </div>

        {/* Empty State Message */}
        <div className="text-center mt-16">
          <p className="body-medium">
            Plus de templates et services à venir... Revenez bientôt pour découvrir les nouveautés !
          </p>
        </div>
      </div>
    </div>
  );
};

export default LaTeXPage;