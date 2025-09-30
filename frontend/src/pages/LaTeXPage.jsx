import React from 'react';
import { Download, FileText, Plus, Eye } from 'lucide-react';

const LaTeXPage = () => {
  // Mock data for demonstration - you can replace with real templates
  const templates = [
    {
      id: 1,
      title: "Thèse de Doctorat - Sciences",
      description: "Template complet pour thèse scientifique avec bibliographie automatique",
      image: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=400&h=300&fit=crop",
      category: "Thèse",
      pages: "150+ pages",
      features: ["Bibliographie", "Index", "Tables", "Figures"],
      downloads: 45
    },
    {
      id: 2,
      title: "Mémoire Master - Lettres",
      description: "Format adapté aux mémoires en sciences humaines et littéraires",
      image: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=400&h=300&fit=crop",
      category: "Mémoire",
      pages: "80+ pages",
      features: ["Citations", "Annexes", "Glossaire"],
      downloads: 32
    },
    {
      id: 3,
      title: "Rapport de Stage - Entreprise",
      description: "Template professionnel pour rapports de stage et projets",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=300&fit=crop",
      category: "Rapport",
      pages: "50+ pages",
      features: ["Graphiques", "Tableaux", "Logo entreprise"],
      downloads: 67
    }
  ];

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
          <button className="btn-primary">
            Ajouter un template
          </button>
        </div>

        {/* Templates Grid */}
        <div className="mb-16">
          <h2 className="heading-2 mb-8 text-center">Templates Disponibles</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {templates.map((template) => (
              <div key={template.id} className="portfolio-card fade-in-up">
                {/* Template Preview */}
                <div className="relative overflow-hidden">
                  <img
                    src={template.image}
                    alt={template.title}
                    className="w-full h-48 object-cover transition-transform duration-300 hover:scale-105"
                  />
                  <div className="absolute top-4 right-4">
                    <span className="px-3 py-1 bg-brand-primary text-text-inverse rounded-full text-xs font-semibold uppercase">
                      {template.category}
                    </span>
                  </div>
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
                    <button className="btn-primary w-full">
                      <Download className="w-4 h-4 mr-2" />
                      Télécharger
                    </button>
                    <button className="btn-secondary w-full">
                      <Eye className="w-4 h-4 mr-2" />
                      Aperçu
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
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

                <button className="btn-primary w-full">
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
          <button className="btn-primary">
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