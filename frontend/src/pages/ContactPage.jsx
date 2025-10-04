import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, Clock, Loader2 } from 'lucide-react';
import { toast } from 'sonner';
import axios from 'axios';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    service: '',
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showQuoteForm, setShowQuoteForm] = useState(false);

  // Quote form state
  const [quoteForm, setQuoteForm] = useState({
    projectType: '',
    budget: '',
    timeline: '',
    features: [],
    description: '',
    company: '',
    phone: ''
  });

  const services = [
    'Site professionnel simple (500€)',
    'Site professionnel avec options (1000€)', 
    'Mise en page de thèse (100€)',
    'Thèse avec figures graphiques (500€)',
    'Création de jeu vidéo',
    'Template LaTeX personnalisé',
    'Autre'
  ];

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleQuoteChange = (e) => {
    const { name, value, type, checked } = e.target;
    
    if (type === 'checkbox') {
      setQuoteForm(prev => ({
        ...prev,
        features: checked 
          ? [...prev.features, value]
          : prev.features.filter(f => f !== value)
      }));
    } else {
      setQuoteForm({
        ...quoteForm,
        [name]: value
      });
    }
  };

  const handleQuoteSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const quoteData = {
        ...formData,
        subject: `Demande de devis - ${quoteForm.projectType}`,
        service: quoteForm.projectType,
        message: `
DEMANDE DE DEVIS DÉTAILLÉE

Entreprise: ${quoteForm.company}
Téléphone: ${quoteForm.phone}
Type de projet: ${quoteForm.projectType}
Budget: ${quoteForm.budget}
Délai souhaité: ${quoteForm.timeline}

Fonctionnalités souhaitées:
${quoteForm.features.join(', ')}

Description du projet:
${quoteForm.description}
        `
      };

      const response = await axios.post(`${API}/contact`, quoteData);
      
      if (response.data) {
        toast.success('Demande de devis envoyée ! Je vous contacterai sous 24h avec une proposition détaillée.');
        
        // Reset forms
        setFormData({
          name: '',
          email: '',
          subject: '',
          service: '',
          message: ''
        });
        
        setQuoteForm({
          projectType: '',
          budget: '',
          timeline: '',
          features: [],
          description: '',
          company: '',
          phone: ''
        });
        
        setShowQuoteForm(false);
      }
    } catch (error) {
      console.error('Quote form submission error:', error);
      toast.error('Erreur lors de l\'envoi. Veuillez réessayer.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen py-20">
      <div className="container-custom">
        {/* Header */}
        <div className="text-center mb-16 fade-in-up">
          <h1 className="heading-1 mb-6">Contact</h1>
          <p className="body-large max-w-3xl mx-auto">
            Si vous avez des questions n'hésitez pas ! Je suis là pour répondre à toutes vos 
            interrogations et discuter de vos projets.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Contact Information */}
          <div className="fade-in-up">
            <h2 className="heading-2 mb-8">Informations de Contact</h2>
            
            {/* Contact Cards */}
            <div className="space-y-6 mb-12">
              <div className="portfolio-card p-6 flex items-center space-x-4">
                <div className="text-primary">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-semibold text-primary mb-1">Email</h3>
                  <a 
                    href="mailto:estebad.liloan@gmail.com"
                    className="text-secondary hover:text-primary transition-colors"
                  >
                    estebad.liloan@gmail.com
                  </a>
                </div>
              </div>

              <div className="portfolio-card p-6 flex items-center space-x-4">
                <div className="text-primary">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-semibold text-primary mb-1">Téléphone</h3>
                  <a 
                    href="tel:+33781212625"
                    className="text-secondary hover:text-primary transition-colors"
                  >
                    +33 7 81 21 26 25
                  </a>
                </div>
              </div>

              <div className="portfolio-card p-6 flex items-center space-x-4">
                <div className="text-primary">
                  <Clock className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-semibold text-primary mb-1">Disponibilité</h3>
                  <p className="text-secondary">
                    Lun-Ven: 9h-18h<br />
                    Réponse sous 24h
                  </p>
                </div>
              </div>
            </div>

            {/* Services Summary */}
            <div className="bg-card border border-border-medium rounded-lg p-6">
              <h3 className="heading-2 text-lg mb-4">Mes Services</h3>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-secondary">Site professionnel simple</span>
                  <span className="text-primary font-semibold">500€</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-secondary">Site avec options</span>
                  <span className="text-primary font-semibold">1000€</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-secondary">Mise en page thèse</span>
                  <span className="text-primary font-semibold">100€</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-secondary">Thèse avec figures</span>
                  <span className="text-primary font-semibold">500€</span>
                </div>
              </div>
              <p className="text-xs text-secondary mt-4">
                * 2 retouches gratuites incluses pour tous les sites web
              </p>
            </div>
          </div>

          {/* Contact Form */}
          <div className="fade-in-up">
            <h2 className="heading-2 mb-8">Envoyer un Message</h2>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Name */}
              <div>
                <label htmlFor="name" className="block text-primary font-medium mb-2">
                  Nom complet *
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-card border border-border-medium rounded-lg text-primary placeholder-text-secondary focus:border-brand-primary focus:outline-none focus:ring-2 focus:ring-brand-primary/20 transition-colors"
                  placeholder="Votre nom"
                />
              </div>

              {/* Email */}
              <div>
                <label htmlFor="email" className="block text-primary font-medium mb-2">
                  Email *
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-card border border-border-medium rounded-lg text-primary placeholder-text-secondary focus:border-brand-primary focus:outline-none focus:ring-2 focus:ring-brand-primary/20 transition-colors"
                  placeholder="votre@email.com"
                />
              </div>

              {/* Service */}
              <div>
                <label htmlFor="service" className="block text-primary font-medium mb-2">
                  Service souhaité
                </label>
                <select
                  id="service"
                  name="service"
                  value={formData.service}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-card border border-border-medium rounded-lg text-primary focus:border-brand-primary focus:outline-none focus:ring-2 focus:ring-brand-primary/20 transition-colors"
                >
                  <option value="">Sélectionner un service</option>
                  {services.map((service, index) => (
                    <option key={index} value={service}>
                      {service}
                    </option>
                  ))}
                </select>
              </div>

              {/* Subject */}
              <div>
                <label htmlFor="subject" className="block text-primary font-medium mb-2">
                  Sujet *
                </label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-card border border-border-medium rounded-lg text-primary placeholder-text-secondary focus:border-brand-primary focus:outline-none focus:ring-2 focus:ring-brand-primary/20 transition-colors"
                  placeholder="Sujet de votre message"
                />
              </div>

              {/* Message */}
              <div>
                <label htmlFor="message" className="block text-primary font-medium mb-2">
                  Message *
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={6}
                  className="w-full px-4 py-3 bg-card border border-border-medium rounded-lg text-primary placeholder-text-secondary focus:border-brand-primary focus:outline-none focus:ring-2 focus:ring-brand-primary/20 transition-colors resize-vertical"
                  placeholder="Décrivez votre projet en détail..."
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className={`btn-primary w-full ${isSubmitting ? 'opacity-50 cursor-not-allowed' : ''}`}
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin mr-2" />
                    Envoi en cours...
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4 mr-2" />
                    Envoyer le message
                  </>
                )}
              </button>
            </form>

            <p className="text-secondary text-sm mt-4 text-center">
              Je m'engage à vous répondre dans les 24h ouvrées
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;