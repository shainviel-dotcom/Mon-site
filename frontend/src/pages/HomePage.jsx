import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, Globe, Gamepad2, FileText } from 'lucide-react';

const HomePage = () => {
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
              Je propose aux professionnels qu'ils se confient à moi pour créer des sites web modernes, 
              des jeux vidéos et des documents LaTeX de qualité.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/contact" className="btn-primary">
                Commencer un projet
                <ArrowRight className="ml-2 w-4 h-4" />
              </Link>
              <Link to="/workdesign" className="btn-secondary">
                Voir mes créations
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-card">
        <div className="container-custom">
          <h2 className="heading-1 text-center mb-12">Mes Services</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <Link 
                key={index}
                to={service.link}
                className="portfolio-card p-8 text-center hover:no-underline group"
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

      {/* Pricing Section */}
      <section className="py-20 bg-page">
        <div className="container-custom">
          <h2 className="heading-1 text-center mb-12">Mes Honoraires</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {pricingItems.map((item, index) => (
              <div key={index} className="portfolio-card p-6">
                <div className="text-center mb-6">
                  <h3 className="heading-2 text-lg mb-2">{item.title}</h3>
                  <div className="text-primary font-bold text-2xl">{item.price}</div>
                </div>
                <ul className="space-y-3">
                  {item.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-start space-x-3">
                      <Check className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                      <span className="body-small text-secondary">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <Link to="/contact" className="btn-primary text-lg px-8 py-4">
              Demander un devis
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-card">
        <div className="container-custom text-center">
          <h2 className="heading-1 mb-6">Prêt à commencer ?</h2>
          <p className="body-large mb-8 max-w-2xl mx-auto">
            Contactez-moi dès aujourd'hui pour discuter de votre projet. 
            Ensemble, nous créerons quelque chose d'exceptionnel.
          </p>
          <Link to="/contact" className="btn-primary text-lg px-8 py-4">
            Prendre contact
          </Link>
        </div>
      </section>
    </div>
  );
};

export default HomePage;