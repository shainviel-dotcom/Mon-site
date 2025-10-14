import React from 'react';
import { ArrowLeft, Download } from 'lucide-react';
import { Link } from 'react-router-dom';
import { toast } from 'sonner';

const LegalPage = () => {
  
  const generatePDF = () => {
    // Get the CGV content
    const content = document.getElementById('cgv-content').innerText;
    
    // Create downloadable PDF content
    const pdfContent = `
CONDITIONS GÉNÉRALES DE VENTE - SHAIN85

${content}

---
Document généré le ${new Date().toLocaleDateString('fr-FR')}
Shain85 - Prestations de création de sites internet
Email: estebad.liloan@gmail.com
Tél: +33 7 81 21 26 25
    `;
    
    const blob = new Blob([pdfContent], { type: 'text/plain;charset=utf-8' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `CGV_Shain85_${new Date().getFullYear()}.txt`;
    a.click();
    window.URL.revokeObjectURL(url);
    
    toast.success('CGV téléchargées !');
  };

  return (
    <div className="min-h-screen py-20">
      <div className="container-custom max-w-4xl">
        {/* Back Navigation & Download */}
        <div className="flex justify-between items-center mb-8">
          <Link to="/" className="inline-flex items-center text-primary hover:text-brand-primary">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Retour à l'accueil
          </Link>
          <button 
            onClick={generatePDF}
            className="btn-primary"
          >
            <Download className="w-4 h-4 mr-2" />
            Télécharger PDF
          </button>
        </div>

        <div id="cgv-content">

          {/* En-tête */}
          <div className="text-center mb-12">
            <h1 className="heading-1 mb-4">CONDITIONS GÉNÉRALES DE VENTE</h1>
            <p className="text-secondary">SHAIN85 - Prestations de création de sites internet</p>
            <p className="text-secondary">En vigueur au {new Date().toLocaleDateString('fr-FR')}</p>
          </div>
          
          {/* Article 1 - Présentation du prestataire */}
          <div className="bg-card rounded-lg p-8 mb-6">
            <h2 className="heading-2 text-lg mb-4">ARTICLE 1 - PRÉSENTATION DU PRESTATAIRE</h2>
            <div className="space-y-3 text-secondary">
              <p>
                Les présentes conditions générales de vente sont conclues entre :
              </p>
              <div className="bg-page p-4 rounded">
                <p><strong className="text-primary">Dénomination sociale :</strong> Shain85</p>
                <p><strong className="text-primary">Statut juridique :</strong> Auto-entrepreneur (Micro-entreprise)</p>
                <p><strong className="text-primary">SIRET :</strong> [À COMPLÉTER LORS DE L'IMMATRICULATION]</p>
                <p><strong className="text-primary">Code APE/NAF :</strong> [À COMPLÉTER - Ex: 6201Z ou 7311Z]</p>
                <p><strong className="text-primary">Siège social :</strong> [ADRESSE À COMPLÉTER]</p>
                <p><strong className="text-primary">Email :</strong> estebad.liloan@gmail.com</p>
                <p><strong className="text-primary">Téléphone :</strong> +33 7 81 21 26 25</p>
                <p><strong className="text-primary">TVA :</strong> Non applicable (Art. 293 B du CGI - Franchise en base)</p>
              </div>
              <p>Ci-après dénommé <strong>« Le Prestataire »</strong> ou <strong>« Shain85 »</strong></p>
              <p>Et toute personne physique ou morale souhaitant procéder à l'acquisition de services proposés, ci-après dénommée <strong>« Le Client »</strong>.</p>
            </div>
          </div>

          {/* Article 2 - Objet du contrat et champ d'application */}
          <div className="bg-card rounded-lg p-8 mb-6">
            <h2 className="heading-2 text-lg mb-4">ARTICLE 2 - OBJET DU CONTRAT ET CHAMP D'APPLICATION DES CGV</h2>
            <div className="space-y-3 text-secondary">
              <p>
                Les présentes Conditions Générales de Vente (CGV) régissent exclusivement les relations 
                contractuelles entre le Prestataire et ses Clients dans le cadre des prestations suivantes :
              </p>
              <ul className="list-disc list-inside ml-4 space-y-2">
                <li>Conception, création et développement de sites internet</li>
                <li>Refonte et mise à jour de sites web existants</li>
                <li>Mise en page professionnelle de documents LaTeX</li>
                <li>Création de templates LaTeX personnalisés</li>
                <li>Formation et conseil en développement web (en option)</li>
                <li>Services de maintenance et hébergement (en option)</li>
              </ul>
              <p>
                Ces CGV s'appliquent à toutes les ventes de prestations effectuées par le Prestataire, 
                à l'exclusion de toute autre condition. Elles sont régies par les articles L.441-1 et 
                suivants du Code de commerce.
              </p>
              <p>
                Le Client reconnaît avoir pris connaissance de ces CGV avant la signature de tout devis 
                et renonce à se prévaloir de ses propres conditions générales d'achat.
              </p>
            </div>
          </div>

          {/* Article 3 - Processus de commande et validation du devis */}
          <div className="bg-card rounded-lg p-8 mb-6">
            <h2 className="heading-2 text-lg mb-4">ARTICLE 3 - PROCESSUS DE COMMANDE ET VALIDATION DU DEVIS</h2>
            <div className="space-y-3 text-secondary">
              <p><strong className="text-primary">3.1 Établissement du devis</strong></p>
              <p>
                Toute prestation fait l'objet d'un devis gratuit et sans engagement, établi après 
                analyse détaillée des besoins exprimés par le Client. Le devis précise la nature 
                exacte des prestations, leur prix et les délais de réalisation.
              </p>
              
              <p><strong className="text-primary">3.2 Validité et acceptation du devis</strong></p>
              <p>
                Le devis est valable 30 jours calendaires à compter de sa date d'émission. 
                Passé ce délai, les prix sont susceptibles d'être révisés. La commande devient 
                ferme et définitive par la signature du devis par le Client, accompagnée du 
                versement de l'acompte prévu à l'article 4.
              </p>
              
              <p><strong className="text-primary">3.3 Cahier des charges et spécifications</strong></p>
              <p>
                Le devis signé fait office de cahier des charges contractuel. Il définit précisément 
                les prestations à réaliser, les fonctionnalités, les livrables et les conditions 
                d'exécution. Toute modification ultérieure fera l'objet d'un avenant écrit, 
                daté, signé et chiffré par les deux parties.
              </p>
              
              <p><strong className="text-primary">3.4 Confirmation de commande</strong></p>
              <p>
                Le Prestataire confirme la prise en compte de la commande par email dans un 
                délai de 48 heures ouvrées suivant la réception du devis signé et de l'acompte.
              </p>
            </div>
          </div>

          {/* Article 4 */}
          <div className="bg-card rounded-lg p-8 mb-6">
            <h2 className="heading-2 text-lg mb-4">ARTICLE 4 - TARIFS, FACTURATION ET MODALITÉS DE PAIEMENT</h2>
            <div className="space-y-3 text-secondary">
              <p><strong className="text-primary">4.1 Tarifs</strong></p>
              <div className="bg-page p-4 rounded">
                <ul className="space-y-1">
                  <li>• Site professionnel simple : <strong>500€ TTC</strong></li>
                  <li>• Site professionnel avec options : <strong>1 000€ TTC</strong></li>
                  <li>• Mise en page de thèse LaTeX : <strong>100€ TTC</strong></li>
                  <li>• Thèse avec figures graphiques : <strong>500€ TTC</strong></li>
                </ul>
                <p className="text-xs mt-2">2 retouches gratuites incluses pour tous les sites web</p>
              </div>
              
              <p><strong className="text-primary">4.2 Modalités de paiement</strong></p>
              <ul className="list-disc list-inside ml-4 space-y-1">
                <li><strong>30% d'acompte</strong> à la signature du devis</li>
                <li><strong>40% en cours de réalisation</strong> (à la présentation de la maquette)</li>
                <li><strong>30% solde</strong> à la livraison finale</li>
              </ul>
              
              <p><strong className="text-primary">4.3 Moyens de paiement</strong></p>
              <p>
                Paiement par virement bancaire ou carte bancaire en ligne. 
                Délai de règlement : 30 jours à réception de facture.
              </p>
              
              <p><strong className="text-primary">4.4 Retard de paiement</strong></p>
              <p>
                Conformément aux articles L.441-3 et L.441-10 du Code de commerce, 
                tout retard de paiement entraîne l'exigibilité d'intérêts de retard 
                au taux de 3 fois le taux légal, ainsi qu'une indemnité forfaitaire 
                de recouvrement de 40€.
              </p>
            </div>
          </div>

          {/* Article 5 */}
          <div className="bg-card rounded-lg p-8 mb-6">
            <h2 className="heading-2 text-lg mb-4">ARTICLE 5 - DÉLAIS ET OBLIGATIONS DU CLIENT</h2>
            <div className="space-y-3 text-secondary">
              <p><strong className="text-primary">5.1 Délais de réalisation</strong></p>
              <p>
                Les délais sont indicatifs et courent à compter de la réception de l'acompte 
                et de tous les éléments nécessaires fournis par le Client.
              </p>
              
              <p><strong className="text-primary">5.2 Obligations du Client</strong></p>
              <p>Le Client s'engage à fournir dans les meilleurs délais :</p>
              <ul className="list-disc list-inside ml-4 space-y-1">
                <li>Tous les contenus (textes, images, vidéos)</li>
                <li>Les accès nécessaires (hébergement, domaine)</li>
                <li>Les validations aux étapes définies</li>
                <li>Sa collaboration active tout au long du projet</li>
              </ul>
              
              <p><strong className="text-primary">5.3 Suspension pour défaut du Client</strong></p>
              <p>
                Tout retard ou défaut de fourniture d'éléments par le Client 
                suspend automatiquement les délais sans mise en demeure préalable.
              </p>
            </div>
          </div>

          {/* Article 6 */}
          <div className="bg-card rounded-lg p-8 mb-6">
            <h2 className="heading-2 text-lg mb-4">ARTICLE 6 - PROPRIÉTÉ INTELLECTUELLE</h2>
            <div className="space-y-3 text-secondary">
              <p><strong className="text-primary">6.1 Transfert de propriété</strong></p>
              <p>
                Le Client devient propriétaire du site web et de ses contenus 
                après paiement intégral du prix. Jusqu'à ce paiement, 
                le Prestataire conserve l'entière propriété de ses créations.
              </p>
              
              <p><strong className="text-primary">6.2 Code source et outils</strong></p>
              <p>
                Le code source, frameworks, plugins et outils techniques 
                développés ou utilisés restent la propriété du Prestataire, 
                sauf accord contraire écrit.
              </p>
              
              <p><strong className="text-primary">6.3 Droit de référence</strong></p>
              <p>
                Le Prestataire se réserve le droit de mentionner la réalisation 
                dans ses références commerciales et d'inclure un lien discret 
                vers son site dans le pied de page.
              </p>
            </div>
          </div>

          {/* Article 7 */}
          <div className="bg-card rounded-lg p-8 mb-6">
            <h2 className="heading-2 text-lg mb-4">ARTICLE 7 - RESPONSABILITÉ ET GARANTIES</h2>
            <div className="space-y-3 text-secondary">
              <p><strong className="text-primary">7.1 Obligations du Prestataire</strong></p>
              <p>
                Le Prestataire s'engage à livrer un travail conforme aux spécifications 
                du devis et aux règles de l'art. Il garantit le fonctionnement 
                du site pendant 30 jours après livraison.
              </p>
              
              <p><strong className="text-primary">7.2 Limitation de responsabilité</strong></p>
              <p>
                La responsabilité du Prestataire est limitée au montant du contrat. 
                Il ne peut être tenu responsable des dommages indirects, 
                perte d'exploitation, manque à gagner ou perte de données.
              </p>
              
              <p><strong className="text-primary">7.3 Force majeure</strong></p>
              <p>
                Sont considérés comme cas de force majeure les événements 
                imprévisibles et irrésistibles au sens de l'article 1218 du Code civil.
              </p>
            </div>
          </div>

          {/* Article 8 */}
          <div className="bg-card rounded-lg p-8 mb-6">
            <h2 className="heading-2 text-lg mb-4">ARTICLE 8 - RÉSILIATION ET RÉTRACTATION</h2>
            <div className="space-y-3 text-secondary">
              <p><strong className="text-primary">8.1 Droit de rétractation</strong></p>
              <p>
                Conformément à l'article L.221-28 du Code de la consommation, 
                les prestations de services sur mesure ne bénéficient pas 
                du droit de rétractation de 14 jours.
              </p>
              
              <p><strong className="text-primary">8.2 Résiliation par le Client</strong></p>
              <p>
                En cas de résiliation anticipée par le Client, les sommes versées 
                restent acquises au Prestataire à titre de dédommagement.
              </p>
              
              <p><strong className="text-primary">8.3 Résiliation par le Prestataire</strong></p>
              <p>
                Le Prestataire peut résilier en cas de manquement grave du Client. 
                Le remboursement s'effectue au prorata du travail non réalisé.
              </p>
            </div>
          </div>

          {/* Article 9 */}
          <div className="bg-card rounded-lg p-8 mb-6">
            <h2 className="heading-2 text-lg mb-4">ARTICLE 9 - PROTECTION DES DONNÉES (RGPD)</h2>
            <div className="space-y-3 text-secondary">
              <p><strong className="text-primary">9.1 Collecte des données</strong></p>
              <p>
                Dans le cadre de la prestation, le Prestataire collecte uniquement 
                les données nécessaires : coordonnées, informations projet, 
                contenus fournis par le Client.
              </p>
              
              <p><strong className="text-primary">9.2 Finalité et conservation</strong></p>
              <p>
                Ces données servent exclusivement à la réalisation du projet 
                et au suivi de la relation commerciale. Conservation : 3 ans 
                après fin de prestation.
              </p>
              
              <p><strong className="text-primary">9.3 Droits du Client</strong></p>
              <p>
                Conformément au RGPD, le Client dispose d'un droit d'accès, 
                rectification, effacement et portabilité. Contact : estebad.liloan@gmail.com
              </p>
            </div>
          </div>

          {/* Article 10 */}
          <div className="bg-card rounded-lg p-8 mb-6">
            <h2 className="heading-2 text-lg mb-4">ARTICLE 10 - DROIT APPLICABLE ET LITIGES</h2>
            <div className="space-y-3 text-secondary">
              <p><strong className="text-primary">10.1 Droit applicable</strong></p>
              <p>
                Les présentes CGV sont régies par le droit français. 
                Tout litige relève de la compétence des tribunaux français.
              </p>
              
              <p><strong className="text-primary">10.2 Médiation</strong></p>
              <p>
                Conformément à l'article L.612-1 du Code de la consommation, 
                le Client peut recourir à la médiation de la consommation. 
                Médiateur : [À COMPLÉTER - Ex: CNPM - cnpm-mediation-consommation.eu]
              </p>
              
              <p><strong className="text-primary">10.3 Règlement amiable</strong></p>
              <p>
                En cas de différend, les parties s'engagent à rechercher 
                une solution amiable avant tout recours juridictionnel.
              </p>
            </div>
          </div>

          {/* Article 11 */}
          <div className="bg-card rounded-lg p-8 mb-6">
            <h2 className="heading-2 text-lg mb-4">ARTICLE 11 - ACCEPTATION DES CGV</h2>
            <div className="space-y-3 text-secondary">
              <p>
                La signature du devis vaut acceptation expresse et sans réserve 
                des présentes Conditions Générales de Vente par le Client.
              </p>
              <p>
                Le Client reconnaît en avoir pris connaissance préalablement 
                à la signature et renonce à se prévaloir de ses propres 
                conditions générales d'achat.
              </p>
            </div>
          </div>

          {/* Mentions à personnaliser */}
          <div className="bg-secondary-olive rounded-lg p-6 mb-6">
            <h3 className="heading-2 text-lg mb-4 text-brand-primary">📋 MENTIONS À PERSONNALISER AVANT PUBLICATION</h3>
            <div className="text-sm space-y-2">
              <p><strong>• SIRET :</strong> À obtenir lors de l'immatriculation</p>
              <p><strong>• Code APE :</strong> 6201Z (Programmation informatique) ou 7311Z (Publicité)</p>
              <p><strong>• Siège social :</strong> Votre adresse professionnelle</p>
              <p><strong>• N° TVA :</strong> Généralement "Non applicable" en micro-entreprise</p>
              <p><strong>• Médiateur :</strong> CNPM, CMAP ou autre médiateur agréé</p>
              <p><strong>• Assurance RC Pro :</strong> Ajouter les références si souscrite</p>
            </div>
          </div>
        </section>

        {/* Footer */}
        <div className="text-center mt-16 pt-8 border-t border-border-medium">
          <p className="text-secondary body-small mb-4">
            CGV établies le {new Date().toLocaleDateString('fr-FR')} - Version 1.0
          </p>
          <p className="text-secondary body-small mb-4">
            <strong>⚖️ Important :</strong> Ces CGV sont un modèle de base. 
            Il est recommandé de les faire valider par un juriste avant utilisation.
          </p>
          <Link to="/" className="btn-primary">
            Retour à l'accueil
          </Link>
        </div>
      </div>
    </div>
  );
};

export default LegalPage;