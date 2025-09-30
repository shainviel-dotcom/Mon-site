import React from 'react';
import { ExternalLink, Plus } from 'lucide-react';

const WorkdesignPage = () => {
  // Mock data for demonstration - you can replace with real projects
  const projects = [
    {
      id: 1,
      title: "Site E-commerce Mode",
      description: "Boutique en ligne moderne avec système de paiement intégré",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=300&fit=crop",
      category: "E-commerce",
      technologies: ["React", "Node.js", "Stripe"],
      status: "Terminé"
    },
    {
      id: 2,
      title: "Portfolio Architecte",
      description: "Site vitrine élégant pour cabinet d'architecture",
      image: "https://images.unsplash.com/photo-1517180102446-f3ece451e9d8?w=400&h=300&fit=crop",
      category: "Vitrine",
      technologies: ["HTML", "CSS", "JavaScript"],
      status: "Terminé"
    },
    {
      id: 3,
      title: "Plateforme SaaS",
      description: "Application web complexe avec tableau de bord",
      image: "https://images.unsplash.com/photo-1551650975-87deedd944c3?w=400&h=300&fit=crop",
      category: "SaaS",
      technologies: ["Vue.js", "Laravel", "MySQL"],
      status: "En cours"
    }
  ];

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
          <button className="btn-primary">
            Accéder à l'administration
          </button>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <div key={project.id} className="portfolio-card fade-in-up">
              {/* Project Image */}
              <div className="relative overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-48 object-cover transition-transform duration-300 hover:scale-105"
                />
                <div className="absolute top-4 right-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold uppercase ${
                    project.status === 'Terminé' 
                      ? 'bg-brand-primary text-text-inverse' 
                      : 'bg-secondary-olive text-text-primary'
                  }`}>
                    {project.status}
                  </span>
                </div>
              </div>

              {/* Project Content */}
              <div className="p-6">
                <div className="mb-4">
                  <span className="text-xs font-semibold uppercase text-primary tracking-wider">
                    {project.category}
                  </span>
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
                  <button className="btn-primary flex-1">
                    <ExternalLink className="w-4 h-4 mr-2" />
                    Voir le site
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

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