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

  // Invoice form state
  const [invoiceForm, setInvoiceForm] = useState({
    clientName: '',
    service: '',
    amountHT: '',
    tva: '0'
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

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const response = await axios.post(`${API}/contact`, formData);
      
      if (response.data) {
        toast.success('Message envoyé avec succès ! Je vous répondrai rapidement.');
        
        // Reset form
        setFormData({
          name: '',
          email: '',
          subject: '',
          service: '',
          message: ''
        });
      }
    } catch (error) {
      console.error('Contact form submission error:', error);
      toast.error('Erreur lors de l\'envoi. Veuillez réessayer.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const generateInvoice = () => {
    if (!invoiceForm.clientName || !invoiceForm.service || !invoiceForm.amountHT) {
      toast.error('Veuillez remplir tous les champs obligatoires');
      return;
    }

    const amountHT = parseFloat(invoiceForm.amountHT);
    const tvaRate = parseFloat(invoiceForm.tva);
    const tvaAmount = amountHT * (tvaRate / 100);
    const amountTTC = amountHT + tvaAmount;
    const invoiceNumber = `SHAIN85-${new Date().getFullYear()}-${String(Date.now()).slice(-4)}`;
    
    const invoiceContent = `
FACTURE N° ${invoiceNumber}

Date: ${new Date().toLocaleDateString('fr-FR')}

ÉMETTEUR:
Shain85 - Auto-entrepreneur
Email: estebad.liloan@gmail.com  
Tél: +33 7 81 21 26 25

CLIENT:
${invoiceForm.clientName}

PRESTATION:
${invoiceForm.service}

DÉTAIL:
Montant HT: ${amountHT.toFixed(2)} €
TVA (${tvaRate}%): ${tvaAmount.toFixed(2)} €
TOTAL TTC: ${amountTTC.toFixed(2)} €

Paiement à réception par virement bancaire.
Délai de paiement: 30 jours.

${tvaRate === 0 ? 'TVA non applicable - Article 293 B du CGI' : ''}
    `;

    // Create a downloadable file
    const blob = new Blob([invoiceContent], { type: 'text/plain' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Facture_${invoiceNumber}.txt`;
    a.click();
    window.URL.revokeObjectURL(url);
    
    toast.success('Facture générée et téléchargée !');
  };

  const projectFeatures = [
    'Design responsive mobile',
    'Système de gestion de contenu (CMS)', 
    'E-commerce / Boutique en ligne',
    'Réservation / Prise de rendez-vous',
    'Espace client / Connexion utilisateur',
    'Blog / Actualités',
    'Galerie photos / Portfolio',
    'Formulaires personnalisés',
    'Multilingue',
    'Intégration réseaux sociaux',
    'Optimisation SEO avancée',
    'Analytics / Statistiques'
  ];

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
            <div className="flex justify-between items-center mb-8">
              <h2 className="heading-2">Envoyer un Message</h2>
              <button 
                onClick={() => setShowQuoteForm(!showQuoteForm)}
                className={showQuoteForm ? "btn-secondary" : "btn-primary"}
              >
                {showQuoteForm ? 'Message Simple' : 'Demande de Devis Détaillée'}
              </button>
            </div>
            
            {!showQuoteForm ? (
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

              <p className="text-secondary text-sm mt-4 text-center">
                Je m'engage à vous répondre dans les 24h ouvrées
              </p>
            </form>
            ) : (
              <div className="text-center py-8">
                <p className="text-secondary">
                  Utilisez le bouton ci-dessus pour basculer vers le formulaire de devis détaillé
                </p>
              </div>
            )}
          </div>

          {/* Quote Form */}
          {showQuoteForm && (
            <form onSubmit={handleQuoteSubmit} className="space-y-6 mt-8">
              <div className="bg-card border border-brand-primary rounded-lg p-6">
                <h3 className="heading-2 text-lg mb-6 text-center">📋 Formulaire de Devis Détaillé</h3>
                
                {/* Basic Info */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                  <input
                    type="text"
                    name="name"
                    placeholder="Nom complet *"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="px-4 py-3 bg-page border border-border-medium rounded-lg text-primary"
                  />
                  <input
                    type="email"
                    name="email"
                    placeholder="Email *"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="px-4 py-3 bg-page border border-border-medium rounded-lg text-primary"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                  <input
                    type="text"
                    name="company"
                    placeholder="Entreprise / Organisation"
                    value={quoteForm.company}
                    onChange={handleQuoteChange}
                    className="px-4 py-3 bg-page border border-border-medium rounded-lg text-primary"
                  />
                  <input
                    type="tel"
                    name="phone"
                    placeholder="Téléphone"
                    value={quoteForm.phone}
                    onChange={handleQuoteChange}
                    className="px-4 py-3 bg-page border border-border-medium rounded-lg text-primary"
                  />
                </div>

                {/* Project Details */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                  <select
                    name="projectType"
                    value={quoteForm.projectType}
                    onChange={handleQuoteChange}
                    required
                    className="px-4 py-3 bg-page border border-border-medium rounded-lg text-primary"
                  >
                    <option value="">Type de projet *</option>
                    <option value="Site professionnel simple">Site professionnel simple (500€)</option>
                    <option value="Site avec options">Site avec options (1000€)</option>
                    <option value="Mise en page thèse">Mise en page thèse (100€)</option>
                    <option value="Thèse avec figures">Thèse avec figures (500€)</option>
                    <option value="Jeu vidéo">Jeu vidéo personnalisé</option>
                    <option value="Autre">Autre (préciser)</option>
                  </select>
                  
                  <select
                    name="budget"
                    value={quoteForm.budget}
                    onChange={handleQuoteChange}
                    className="px-4 py-3 bg-page border border-border-medium rounded-lg text-primary"
                  >
                    <option value="">Budget estimé</option>
                    <option value="100-500€">100€ - 500€</option>
                    <option value="500-1000€">500€ - 1000€</option>
                    <option value="1000-2000€">1000€ - 2000€</option>
                    <option value="2000€+">Plus de 2000€</option>
                    <option value="À discuter">À discuter</option>
                  </select>

                  <select
                    name="timeline"
                    value={quoteForm.timeline}
                    onChange={handleQuoteChange}
                    className="px-4 py-3 bg-page border border-border-medium rounded-lg text-primary"
                  >
                    <option value="">Délai souhaité</option>
                    <option value="1 semaine">1 semaine</option>
                    <option value="2-3 semaines">2-3 semaines</option>
                    <option value="1 mois">1 mois</option>
                    <option value="2-3 mois">2-3 mois</option>
                    <option value="Pas de deadline">Pas de deadline</option>
                  </select>
                </div>

                {/* Features Checklist */}
                <div className="mb-6">
                  <label className="block text-primary font-medium mb-4">
                    Fonctionnalités souhaitées (cochez tout ce qui s'applique) :
                  </label>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                    {projectFeatures.map((feature, index) => (
                      <label key={index} className="flex items-center space-x-2 text-secondary">
                        <input
                          type="checkbox"
                          value={feature}
                          checked={quoteForm.features.includes(feature)}
                          onChange={handleQuoteChange}
                          className="rounded border-border-medium"
                        />
                        <span className="text-sm">{feature}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Project Description */}
                <div className="mb-6">
                  <label className="block text-primary font-medium mb-2">
                    Description détaillée du projet *
                  </label>
                  <textarea
                    name="description"
                    value={quoteForm.description}
                    onChange={handleQuoteChange}
                    required
                    rows={6}
                    placeholder="Décrivez votre projet en détail : objectifs, public cible, références, contraintes spéciales..."
                    className="w-full px-4 py-3 bg-page border border-border-medium rounded-lg text-primary placeholder-text-secondary resize-vertical"
                  />
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className={`btn-primary w-full text-lg ${isSubmitting ? 'opacity-50 cursor-not-allowed' : ''}`}
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin mr-2" />
                      Envoi en cours...
                    </>
                  ) : (
                    <>
                      <Send className="w-5 h-5 mr-2" />
                      Envoyer la Demande de Devis
                    </>
                  )}
                </button>
                
                <p className="text-secondary text-sm text-center mt-4">
                  📞 <strong>Réponse sous 24h</strong> avec devis détaillé et planning projet
                </p>
              </div>
            </form>
          )}

          {/* Admin Tools Section - Only visible in admin context */}
          {window.location.pathname.includes('admin') && (
            <div className="mt-16 space-y-8">
              {/* Contract Template */}
              <div className="bg-card border border-brand-primary rounded-lg p-6">
                <h3 className="heading-2 text-lg mb-6">📋 Modèle de Contrat de Prestation Web</h3>
                
                <div className="bg-page p-6 rounded-lg text-sm space-y-4 max-h-96 overflow-y-auto">
                  <div className="text-center font-bold text-primary mb-4">
                    CONTRAT DE PRESTATION DE SERVICES WEB<br />
                    SHAIN85
                  </div>

                  <div>
                    <strong>ENTRE :</strong><br />
                    Shain85, Auto-entrepreneur<br />
                    Email : estebad.liloan@gmail.com<br />
                    Tél : +33 7 81 21 26 25<br />
                    Ci-après dénommé "Le Prestataire"
                  </div>

                  <div>
                    <strong>ET :</strong><br />
                    [NOM DU CLIENT]<br />
                    [ADRESSE]<br />
                    [EMAIL]<br />
                    [TÉLÉPHONE]<br />
                    Ci-après dénommé "Le Client"
                  </div>

                  <div>
                    <strong>ARTICLE 1 - OBJET</strong><br />
                    Le présent contrat a pour objet la réalisation par le Prestataire de [DÉCRIRE LE PROJET]
                    selon les spécifications définies en annexe.
                  </div>

                  <div>
                    <strong>ARTICLE 2 - PRESTATIONS</strong><br />
                    • Création/développement : [DÉTAIL]<br />
                    • Livraison : [DATE]<br />
                    • Formation si nécessaire<br />
                    • 2 retouches gratuites incluses<br />
                    • Maintenance corrective 30 jours
                  </div>

                  <div>
                    <strong>ARTICLE 3 - PRIX ET MODALITÉS DE PAIEMENT</strong><br />
                    Prix total : [MONTANT] € TTC<br />
                    • Acompte : 50% à la signature ([MONTANT/2] €)<br />
                    • Solde : 50% à la livraison ([MONTANT/2] €)<br />
                    Paiement par virement bancaire ou CB en ligne.
                  </div>

                  <div>
                    <strong>ARTICLE 4 - DÉLAIS</strong><br />
                    Délai de réalisation : [X] semaines à compter de la réception de l'acompte<br />
                    et de tous les éléments nécessaires (textes, images, accès).
                  </div>

                  <div>
                    <strong>ARTICLE 5 - PROPRIÉTÉ INTELLECTUELLE</strong><br />
                    Le Client devient propriétaire du site web après paiement intégral.<br />
                    Le code source reste propriété du Prestataire sauf accord contraire.
                  </div>

                  <div>
                    <strong>ARTICLE 6 - RESPONSABILITÉS</strong><br />
                    Le Prestataire s'engage à livrer un travail conforme aux spécifications.<br />
                    Le Client s'engage à fournir tous les éléments nécessaires dans les délais.
                  </div>

                  <div>
                    <strong>ARTICLE 7 - RÉSILIATION</strong><br />
                    En cas de résiliation par le Client, les sommes versées restent acquises.<br />
                    En cas de résiliation par le Prestataire, remboursement au prorata.
                  </div>

                  <div>
                    <strong>FAIT À [VILLE], LE [DATE]</strong><br /><br />
                    <div className="flex justify-between">
                      <div>
                        <strong>Le Prestataire</strong><br />
                        Shain85<br />
                        Signature :
                      </div>
                      <div>
                        <strong>Le Client</strong><br />
                        [NOM]<br />
                        Signature :
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-4 flex space-x-4">
                  <button 
                    onClick={() => {
                      const content = document.querySelector('.bg-page.p-6.rounded-lg').innerText;
                      navigator.clipboard.writeText(content);
                      toast.success('Contrat copié dans le presse-papiers');
                    }}
                    className="btn-secondary"
                  >
                    📋 Copier le contrat
                  </button>
                  <button 
                    onClick={() => window.print()}
                    className="btn-secondary"
                  >
                    🖨️ Imprimer
                  </button>
                </div>
              </div>

              {/* Invoice/Payment System */}
              <div className="bg-card border border-brand-primary rounded-lg p-6">
                <h3 className="heading-2 text-lg mb-6">💳 Système de Facturation</h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Invoice Generator */}
                  <div className="space-y-4">
                    <h4 className="font-semibold text-primary">Générateur de Facture</h4>
                    <input
                      type="text"
                      placeholder="Nom du client"
                      value={invoiceForm.clientName}
                      onChange={(e) => setInvoiceForm({...invoiceForm, clientName: e.target.value})}
                      className="w-full px-4 py-3 bg-page border border-border-medium rounded-lg text-primary"
                    />
                    <input
                      type="text"
                      placeholder="Prestation réalisée"
                      value={invoiceForm.service}
                      onChange={(e) => setInvoiceForm({...invoiceForm, service: e.target.value})}
                      className="w-full px-4 py-3 bg-page border border-border-medium rounded-lg text-primary"
                    />
                    <input
                      type="number"
                      placeholder="Montant HT (€)"
                      value={invoiceForm.amountHT}
                      onChange={(e) => setInvoiceForm({...invoiceForm, amountHT: e.target.value})}
                      className="w-full px-4 py-3 bg-page border border-border-medium rounded-lg text-primary"
                    />
                    <select 
                      value={invoiceForm.tva}
                      onChange={(e) => setInvoiceForm({...invoiceForm, tva: e.target.value})}
                      className="w-full px-4 py-3 bg-page border border-border-medium rounded-lg text-primary"
                    >
                      <option value="0">TVA : Non applicable (Auto-entrepreneur)</option>
                      <option value="20">TVA : 20%</option>
                    </select>
                    <button 
                      onClick={generateInvoice}
                      className="btn-primary w-full"
                    >
                      📄 Générer la facture
                    </button>
                    
                    {invoiceForm.amountHT && (
                      <div className="bg-page p-3 rounded text-sm">
                        <strong className="text-primary">Aperçu:</strong><br />
                        HT: {parseFloat(invoiceForm.amountHT || 0).toFixed(2)}€<br />
                        TVA: {(parseFloat(invoiceForm.amountHT || 0) * parseFloat(invoiceForm.tva) / 100).toFixed(2)}€<br />
                        <strong>TTC: {(parseFloat(invoiceForm.amountHT || 0) * (1 + parseFloat(invoiceForm.tva) / 100)).toFixed(2)}€</strong>
                      </div>
                    )}
                  </div>

                  {/* Payment Links */}
                  <div className="space-y-4">
                    <h4 className="font-semibold text-primary">Liens de Paiement CB</h4>
                    <p className="text-secondary text-sm">
                      Intégrations recommandées pour accepter les paiements :
                    </p>
                    
                    <div className="space-y-3">
                      <div className="bg-page p-4 rounded border">
                        <strong className="text-primary">Stripe</strong>
                        <p className="text-xs text-secondary">
                          Paiement en ligne sécurisé • 1.4% + 0.25€ par transaction
                        </p>
                        <button className="btn-secondary text-sm mt-2">
                          🔗 Configurer Stripe
                        </button>
                      </div>

                      <div className="bg-page p-4 rounded border">
                        <strong className="text-primary">PayPal</strong>
                        <p className="text-xs text-secondary">
                          Solution internationale • 2.9% + 0.35€ par transaction
                        </p>
                        <button className="btn-secondary text-sm mt-2">
                          🔗 Configurer PayPal
                        </button>
                      </div>

                      <div className="bg-page p-4 rounded border">
                        <strong className="text-primary">Sumup</strong>
                        <p className="text-xs text-secondary">
                          Simple et français • 1.95% par transaction
                        </p>
                        <button className="btn-secondary text-sm mt-2">
                          🔗 Configurer SumUp
                        </button>
                      </div>
                    </div>

                    <div className="bg-secondary-olive p-4 rounded">
                      <strong className="text-primary text-sm">💡 Note :</strong>
                      <p className="text-xs text-primary">
                        Pour l'instant, utilisez les virements bancaires.<br />
                        Les paiements CB peuvent être ajoutés plus tard.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ContactPage;