import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

const LegalPage = () => {
  return (
    <div className="min-h-screen py-20">
      <div className="container-custom max-w-4xl">
        {/* Back Navigation */}
        <Link to="/" className="inline-flex items-center text-primary hover:text-brand-primary mb-8">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Retour à l'accueil
        </Link>

        {/* Mentions Légales */}
        <section className="mb-16">
          <h1 className="heading-1 mb-8">Mentions Légales</h1>
          
          <div className="bg-card rounded-lg p-8 mb-8">
            <h2 className="heading-2 text-lg mb-6">Informations sur l'éditeur</h2>
            
            <div className="space-y-4 text-secondary">
              <div>
                <strong className="text-primary">Dénomination sociale :</strong> Shain85
              </div>
              <div>
                <strong className="text-primary">Forme juridique :</strong> Auto-entrepreneur / Micro-entreprise
              </div>
              <div>
                <strong className="text-primary">Responsable de publication :</strong> Shain85
              </div>
              <div>
                <strong className="text-primary">Adresse email :</strong> estebad.liloan@gmail.com
              </div>
              <div>
                <strong className="text-primary">Téléphone :</strong> +33 7 81 21 26 25
              </div>
              <div>
                <strong className="text-primary">Pays :</strong> France
              </div>
            </div>
          </div>

          <div className="bg-card rounded-lg p-8 mb-8">
            <h2 className="heading-2 text-lg mb-6">Hébergement</h2>
            <div className="space-y-4 text-secondary">
              <div>
                <strong className="text-primary">Hébergeur :</strong> À définir selon plateforme de déploiement
              </div>
              <p>
                Le site web shain85.fr est hébergé par la plateforme de déploiement choisie, 
                conforme aux réglementations en vigueur concernant l'hébergement de données.
              </p>
            </div>
          </div>

          <div className="bg-card rounded-lg p-8 mb-8">
            <h2 className="heading-2 text-lg mb-6">Propriété intellectuelle</h2>
            <div className="space-y-4 text-secondary">
              <p>
                L'ensemble de ce site relève de la législation française et internationale sur le droit d'auteur 
                et la propriété intellectuelle. Tous les droits de reproduction sont réservés, y compris pour 
                les documents téléchargeables et les éléments iconographiques et photographiques.
              </p>
              <p>
                La reproduction de tout ou partie de ce site sur un support électronique quel qu'il soit est 
                formellement interdite sauf autorisation expresse du directeur de publication.
              </p>
            </div>
          </div>

          <div className="bg-card rounded-lg p-8">
            <h2 className="heading-2 text-lg mb-6">Limitation de responsabilité</h2>
            <div className="space-y-4 text-secondary">
              <p>
                Les informations contenues sur ce site sont aussi précises que possible et le site est périodiquement 
                remis à jour, mais peut toutefois contenir des inexactitudes, des omissions ou des lacunes.
              </p>
              <p>
                Si vous constatez une lacune, erreur ou ce qui parait être un dysfonctionnement, 
                merci de bien vouloir le signaler par email à estebad.liloan@gmail.com en décrivant 
                le problème de la manière la plus précise possible.
              </p>
              <p>
                Tout contenu téléchargé se fait aux risques et périls de l'utilisateur et sous sa seule responsabilité.
              </p>
            </div>
          </div>
        </section>

        {/* Politique de Confidentialité */}
        <section>
          <h1 className="heading-1 mb-8">Politique de Confidentialité</h1>
          
          <div className="bg-card rounded-lg p-8 mb-8">
            <h2 className="heading-2 text-lg mb-6">Collecte des données personnelles</h2>
            <div className="space-y-4 text-secondary">
              <p>
                <strong className="text-primary">Données collectées :</strong> Dans le cadre de l'utilisation des services 
                de Shain85, nous collectons les données suivantes :
              </p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>Nom et prénom</li>
                <li>Adresse email</li>
                <li>Numéro de téléphone (optionnel)</li>
                <li>Nom de l'entreprise (optionnel)</li>
                <li>Messages et demandes envoyés via les formulaires de contact</li>
              </ul>
              <p>
                <strong className="text-primary">Finalité :</strong> Ces données sont collectées uniquement pour :
              </p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>Répondre à vos demandes de contact et devis</li>
                <li>Assurer le suivi de nos prestations</li>
                <li>Améliorer nos services</li>
              </ul>
            </div>
          </div>

          <div className="bg-card rounded-lg p-8 mb-8">
            <h2 className="heading-2 text-lg mb-6">Utilisation et conservation des données</h2>
            <div className="space-y-4 text-secondary">
              <p>
                <strong className="text-primary">Conservation :</strong> Vos données personnelles sont conservées 
                pour une durée maximale de 3 ans à compter de votre dernière interaction avec nos services.
              </p>
              <p>
                <strong className="text-primary">Utilisation :</strong> Nous nous engageons à ne jamais vendre, 
                louer ou céder vos données personnelles à des tiers sans votre consentement explicite.
              </p>
              <p>
                <strong className="text-primary">Sécurité :</strong> Nous mettons en œuvre des mesures techniques 
                et organisationnelles appropriées pour protéger vos données contre tout accès non autorisé, 
                altération, divulgation ou destruction.
              </p>
            </div>
          </div>

          <div className="bg-card rounded-lg p-8 mb-8">
            <h2 className="heading-2 text-lg mb-6">Vos droits (RGPD)</h2>
            <div className="space-y-4 text-secondary">
              <p>
                Conformément au Règlement Général sur la Protection des Données (RGPD), vous disposez des droits suivants :
              </p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li><strong>Droit d'accès :</strong> Vous pouvez demander l'accès à vos données personnelles</li>
                <li><strong>Droit de rectification :</strong> Vous pouvez demander la correction de données inexactes</li>
                <li><strong>Droit d'effacement :</strong> Vous pouvez demander la suppression de vos données</li>
                <li><strong>Droit d'opposition :</strong> Vous pouvez vous opposer au traitement de vos données</li>
                <li><strong>Droit à la portabilité :</strong> Vous pouvez demander la récupération de vos données</li>
              </ul>
              <p>
                Pour exercer ces droits, contactez-nous à : <strong>estebad.liloan@gmail.com</strong>
              </p>
            </div>
          </div>

          <div className="bg-card rounded-lg p-8 mb-8">
            <h2 className="heading-2 text-lg mb-6">Cookies et technologies similaires</h2>
            <div className="space-y-4 text-secondary">
              <p>
                Ce site utilise des technologies standards pour améliorer l'expérience utilisateur :
              </p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li><strong>Cookies techniques :</strong> Nécessaires au fonctionnement du site</li>
                <li><strong>Stockage local :</strong> Pour sauvegarder vos préférences</li>
              </ul>
              <p>
                Aucun cookie publicitaire ou de tracking n'est utilisé sans votre consentement.
              </p>
            </div>
          </div>

          <div className="bg-card rounded-lg p-8">
            <h2 className="heading-2 text-lg mb-6">Contact et réclamations</h2>
            <div className="space-y-4 text-secondary">
              <p>
                Pour toute question concernant cette politique de confidentialité ou l'exercice de vos droits :
              </p>
              <div className="bg-page p-4 rounded">
                <p><strong>Email :</strong> estebad.liloan@gmail.com</p>
                <p><strong>Téléphone :</strong> +33 7 81 21 26 25</p>
              </div>
              <p>
                Si vous estimez que vos droits ne sont pas respectés, vous pouvez adresser une réclamation à la 
                <strong> Commission Nationale de l'Informatique et des Libertés (CNIL)</strong>.
              </p>
            </div>
          </div>
        </section>

        {/* Footer */}
        <div className="text-center mt-16 pt-8 border-t border-border-medium">
          <p className="text-secondary body-small">
            Dernière mise à jour : {new Date().toLocaleDateString('fr-FR')}
          </p>
          <Link to="/" className="btn-primary mt-4">
            Retour à l'accueil
          </Link>
        </div>
      </div>
    </div>
  );
};

export default LegalPage;