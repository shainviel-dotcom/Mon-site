import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, Globe, Gamepad2, FileText, Loader2 } from 'lucide-react';
import axios from 'axios';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const HomePage = () => {
  const [featuredContent, setFeaturedContent] = useState({
    projects: [],
    games: [],
    templates: []
  });
  const [loading, setLoading] = useState(true);

  const services = [
    {
      icon: <Globe className="w-8 h-8" />,
      title: "Sites Web",
      description: "Création de sites web professionnels modernes et responsives",
      link: "/workdesign"
    },
    {
      icon: <Gamepad2 className="w-8 h-8" />,
      title: "Jeux Vidéos",
      description: "Développement de jeux vidéos simples et amusants",
      link: "/jeux"
    },
    {
      icon: <FileText className="w-8 h-8" />,
      title: "LaTeX & Thèses",
      description: "Mise en page de thèses et création de templates LaTeX",
      link: "/latex"
    }
  ];

  const pricingItems = [
    {
      title: "Site professionnel simple",
      price: "500€",
      features: ["Design responsive", "2 retouches gratuites", "Optimisé SEO", "Livraison rapide"]
    },
    {
      title: "Site professionnel avec options",
      price: "1 000€", 
      features: ["Toutes les fonctionnalités du simple", "Animations avancées", "Système de contenu", "2 retouches gratuites"]
    },
    {
      title: "Mise en page de thèse",
      price: "100€",
      features: ["Formatage professionnel", "Bibliographie automatique", "Table des matières", "Corrections incluses"]
    },
    {
      title: "Thèse avec figures graphiques",
      price: "500€",
      features: ["Tout de la mise en page simple", "Création de figures", "Graphiques personnalisés", "Design avancé"]
    }
  ];

  const fetchFeaturedContent = async () => {
    try {
      setLoading(true);
      const [projectsRes, gamesRes, templatesRes] = await Promise.all([
        axios.get(`${API}/projects`),
        axios.get(`${API}/games`),
        axios.get(`${API}/latex-templates`)
      ]);

      setFeaturedContent({
        projects: projectsRes.data.filter(p => p.featured).slice(0, 2),
        games: gamesRes.data.filter(g => g.featured).slice(0, 2),
        templates: templatesRes.data.filter(t => t.featured).slice(0, 2)
      });
    } catch (error) {
      console.error('Failed to fetch featured content:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFeaturedContent();
  }, []);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-page py-20 lg:py-32">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto text-center fade-in-up">
            <h1 className="brand-display mb-8">
              J'en ai marre des sites naze
            </h1>
            <p className="body-large mb-8 max-w-2xl mx-auto">
              Je propose aux professionnels qu'ils se confient à moi pour créer des <strong>sites web modernes</strong>, 
              des <strong>jeux vidéos</strong> et des <strong>documents LaTeX</strong> de qualité professionnelle.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/contact" className="btn-primary" title="Commencer votre projet web">
                Commencer un projet
                <ArrowRight className="ml-2 w-4 h-4" />
              </Link>
              <Link to="/workdesign" className="btn-secondary" title="Portfolio de sites web">
                Voir mes créations
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-card">
        <div className="container-custom">
          <h2 className="heading-1 text-center mb-12">Mes Services de Développement Web</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <Link 
                key={index}
                to={service.link}
                className="portfolio-card p-8 text-center hover:no-underline group"
                title={`En savoir plus sur ${service.title}`}
              >
                <div className="text-primary mb-4 flex justify-center">
                  {service.icon}
                </div>
                <h3 className="heading-2 mb-4 text-lg">{service.title}</h3>
                <p className="body-medium mb-4">{service.description}</p>
                <div className="text-primary group-hover:translate-x-2 transition-transform inline-flex items-center">
                  En savoir plus <ArrowRight className="ml-2 w-4 h-4" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Content Section */}
      {!loading && (featuredContent.projects.length > 0 || featuredContent.games.length > 0 || featuredContent.templates.length > 0) && (
        <section className="py-20 bg-page">
          <div className="container-custom">
            <h2 className="heading-1 text-center mb-12">Projets en Vedette</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {/* Featured Projects */}
              {featuredContent.projects.map((project) => (
                <div key={`project-${project.id}`} className="portfolio-card fade-in-up">
                  <div className="relative overflow-hidden">
                    <img
                      src={project.image_url}
                      alt={`Capture d'écran du site web ${project.title} - ${project.category} créé par Shain85`}
                      className="w-full h-40 object-cover"
                      loading="lazy"
                    />
                    <div className="absolute top-2 right-2">
                      <span className="px-2 py-1 bg-brand-primary text-text-inverse rounded text-xs font-semibold">
                        Site Web
                      </span>
                    </div>
                  </div>
                  <div className="p-4">
                    <h3 className="font-semibold text-primary mb-2">{project.title}</h3>
                    <p className="text-secondary text-sm mb-3">{project.description}</p>
                    <Link to="/workdesign" className="text-primary text-sm hover:underline">
                      Voir le portfolio →
                    </Link>
                  </div>
                </div>
              ))}

              {/* Featured Games */}
              {featuredContent.games.map((game) => (
                <div key={`game-${game.id}`} className="portfolio-card fade-in-up">
                  <div className="relative overflow-hidden">
                    <img
                      src={game.image_url}
                      alt={game.title}
                      className="w-full h-40 object-cover"
                    />
                    <div className="absolute top-2 right-2">
                      <span className="px-2 py-1 bg-secondary-olive text-text-primary rounded text-xs font-semibold">
                        Jeu
                      </span>
                    </div>
                  </div>
                  <div className="p-4">
                    <h3 className="font-semibold text-primary mb-2">{game.title}</h3>
                    <p className="text-secondary text-sm mb-3">{game.description}</p>
                    <Link to="/jeux" className="text-primary text-sm hover:underline">
                      Voir les jeux →
                    </Link>
                  </div>
                </div>
              ))}

              {/* Featured Templates */}
              {featuredContent.templates.map((template) => (
                <div key={`template-${template.id}`} className="portfolio-card fade-in-up">
                  <div className="relative overflow-hidden">
                    <img
                      src={template.image_url}
                      alt={template.title}
                      className="w-full h-40 object-cover"
                    />
                    <div className="absolute top-2 right-2">
                      <span className="px-2 py-1 bg-secondary-yellow text-text-inverse rounded text-xs font-semibold">
                        LaTeX
                      </span>
                    </div>
                  </div>
                  <div className="p-4">
                    <h3 className="font-semibold text-primary mb-2">{template.title}</h3>
                    <p className="text-secondary text-sm mb-3">{template.description}</p>
                    <Link to="/latex" className="text-primary text-sm hover:underline">
                      Voir les templates →
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Loading State for Featured Content */}
      {loading && (
        <section className="py-20 bg-page">
          <div className="container-custom">
            <div className="flex justify-center items-center h-32">
              <Loader2 className="w-8 h-8 animate-spin text-primary" />
              <span className="ml-3 text-primary">Chargement des projets vedettes...</span>
            </div>
          </div>
        </section>
      )}

      {/* Pricing Section */}
      <section className="py-20 bg-card">
        <div className="container-custom">
          <h2 className="heading-1 text-center mb-12">Tarifs Transparents - Mes Honoraires</h2>
          <p className="text-center body-medium text-secondary mb-12 max-w-3xl mx-auto">
            <strong>Prix fixes</strong> pour tous vos projets web, jeux vidéos et documents LaTeX. 
            Qualité professionnelle garantie avec <strong>2 retouches gratuites</strong> incluses.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {pricingItems.map((item, index) => (
              <article key={index} className="portfolio-card p-6">
                <header className="text-center mb-6">
                  <h3 className="heading-2 text-lg mb-2">{item.title}</h3>
                  <div className="text-primary font-bold text-2xl" itemProp="price">{item.price}</div>
                </header>
                <ul className="space-y-3">
                  {item.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-start space-x-3">
                      <Check className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                      <span className="body-small text-secondary">{feature}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <div className="text-center mt-12">
            <Link 
              to="/contact" 
              className="btn-primary text-lg px-8 py-4"
              title="Demander un devis personnalisé gratuit"
            >
              Demander un devis
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-page">
        <div className="container-custom text-center">
          <h2 className="heading-1 mb-6">Prêt à Créer Votre Site Web ?</h2>
          <p className="body-large mb-8 max-w-2xl mx-auto">
            <strong>Contactez Shain85 dès aujourd'hui</strong> pour discuter de votre projet web. 
            Ensemble, nous créerons un site qui vous ressemble et convertit vos visiteurs en clients.
          </p>
          <Link 
            to="/contact" 
            className="btn-primary text-lg px-8 py-4"
            title="Prendre contact avec Shain85"
          >
            Prendre contact
          </Link>
        </div>
      </section>
    </div>
  );
};

export default HomePage;