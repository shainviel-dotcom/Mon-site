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

          {/* Article 4 - Tarifs, facturation et modalités de paiement */}
          <div className="bg-card rounded-lg p-8 mb-6">
            <h2 className="heading-2 text-lg mb-4">ARTICLE 4 - TARIFS, FACTURATION ET MODALITÉS DE PAIEMENT</h2>
            <div className="space-y-3 text-secondary">
              <p><strong className="text-primary">4.1 Tarifs en vigueur</strong></p>
              <div className="bg-page p-4 rounded">
                <p className="font-semibold mb-2">Prestations sites web :</p>
                <ul className="space-y-1 ml-4">
                  <li>• Site professionnel simple : <strong>500€ TTC</strong></li>
                  <li>• Site professionnel avec options avancées : <strong>1 000€ TTC</strong></li>
                  <li className="text-xs mt-2">→ 2 retouches gratuites incluses</li>
                </ul>
                <p className="font-semibold mb-2 mt-4">Prestations LaTeX :</p>
                <ul className="space-y-1 ml-4">
                  <li>• Mise en page de thèse ou mémoire : <strong>100€ TTC</strong></li>
                  <li>• Thèse avec création de figures graphiques : <strong>500€ TTC</strong></li>
                </ul>
              </div>
              
              <p><strong className="text-primary">4.2 Modalités de paiement échelonné</strong></p>
              <p>Le paiement s'effectue selon l'échéancier suivant :</p>
              <ul className="list-disc list-inside ml-4 space-y-1">
                <li><strong>30% d'acompte</strong> à la signature du devis (commande ferme)</li>
                <li><strong>40% en cours de réalisation</strong> à la présentation de la maquette/version de travail</li>
                <li><strong>30% solde</strong> à la livraison finale et mise en ligne</li>
              </ul>
              
              <p><strong className="text-primary">4.3 Moyens de paiement acceptés</strong></p>
              <p>
                Paiement par virement bancaire, chèque ou carte bancaire en ligne (solution sécurisée). 
                Les coordonnées bancaires sont communiquées avec la facture. 
                Délai de règlement : 30 jours calendaires à réception de facture.
              </p>
              
              <p><strong className="text-primary">4.4 Défaut de paiement</strong></p>
              <p>
                Conformément aux articles L.441-3 et L.441-10 du Code de commerce, tout retard 
                de paiement entraîne de plein droit l'exigibilité d'intérêts de retard calculés 
                au taux de 3 fois le taux d'intérêt légal, ainsi qu'une indemnité forfaitaire 
                de recouvrement de 40€ minimum. Le Prestataire se réserve le droit de suspendre 
                les prestations en cours jusqu'à régularisation complète.
              </p>
            </div>
          </div>

          {/* Article 5 - Délais de réalisation et obligations du client */}
          <div className="bg-card rounded-lg p-8 mb-6">
            <h2 className="heading-2 text-lg mb-4">ARTICLE 5 - DÉLAIS DE RÉALISATION ET OBLIGATIONS DU CLIENT</h2>
            <div className="space-y-3 text-secondary">
              <p><strong className="text-primary">5.1 Délais de réalisation</strong></p>
              <p>
                Les délais de réalisation sont mentionnés dans le devis et sont donnés à titre 
                indicatif. Ils courent à compter de la réception de l'acompte et de tous les 
                éléments nécessaires à l'exécution de la prestation fournis par le Client.
              </p>
              
              <p><strong className="text-primary">5.2 Obligations de livraison de contenus par le Client</strong></p>
              <p>Le Client s'engage à fournir dans les meilleurs délais :</p>
              <ul className="list-disc list-inside ml-4 space-y-1">
                <li>Tous les textes définitifs (rédigés, relus et validés)</li>
                <li>Les images, logos, vidéos en haute définition et libres de droits</li>
                <li>Les accès nécessaires (hébergement, nom de domaine, comptes tiers)</li>
                <li>Les éléments de charte graphique (couleurs, polices, références)</li>
                <li>Tout autre document ou information nécessaire à la réalisation</li>
              </ul>
              
              <p><strong className="text-primary">5.3 Obligations de validation par le Client</strong></p>
              <p>
                Le Client s'engage à valider chaque étape dans un délai de 8 jours ouvrés 
                suivant la présentation. Passé ce délai, les éléments présentés sont 
                considérés comme tacitement acceptés.
              </p>
              
              <p><strong className="text-primary">5.4 Suspension pour défaut du Client</strong></p>
              <p>
                Tout retard dans la fourniture d'éléments par le Client ou dans les validations 
                suspend automatiquement les délais contractuels sans mise en demeure préalable. 
                Les nouveaux délais sont recalculés à partir de la réception complète des éléments 
                ou de la validation en retard.
              </p>
            </div>
          </div>

          {/* Article 6 - Propriété intellectuelle */}
          <div className="bg-card rounded-lg p-8 mb-6">
            <h2 className="heading-2 text-lg mb-4">ARTICLE 6 - PROPRIÉTÉ INTELLECTUELLE</h2>
            <div className="space-y-3 text-secondary">
              <p><strong className="text-primary">6.1 Transfert de propriété après paiement intégral</strong></p>
              <p>
                Le Client devient propriétaire du site web livré et de l'ensemble des éléments 
                créés spécifiquement pour son projet (design, mise en page, contenus adaptés) 
                après paiement intégral du prix convenu. Jusqu'à ce paiement complet, le 
                Prestataire conserve l'entière propriété intellectuelle de ses créations.
              </p>
              
              <p><strong className="text-primary">6.2 Outils techniques et code source</strong></p>
              <p>
                Les frameworks, CMS, plugins, librairies et outils techniques utilisés demeurent 
                la propriété de leurs auteurs respectifs. Le code source spécifiquement développé 
                devient propriété du Client après paiement intégral, sauf stipulation contraire 
                dans le devis.
              </p>
              
              <p><strong className="text-primary">6.3 Contenus fournis par le Client</strong></p>
              <p>
                Le Client garantit être propriétaire de tous les contenus fournis (textes, images, 
                vidéos) ou disposer des autorisations nécessaires pour leur utilisation. Il s'engage 
                à dégager le Prestataire de toute responsabilité en cas de réclamation de tiers.
              </p>
              
              <p><strong className="text-primary">6.4 Droit de référence</strong></p>
              <p>
                Sauf opposition expresse et écrite du Client, le Prestataire se réserve le droit 
                de mentionner la réalisation dans ses références commerciales et d'inclure un 
                lien discret vers son site dans le pied de page ou les mentions légales.
              </p>
            </div>
          </div>

          {/* Article 7 - Responsabilité et limitation de responsabilité */}
          <div className="bg-card rounded-lg p-8 mb-6">
            <h2 className="heading-2 text-lg mb-4">ARTICLE 7 - RESPONSABILITÉ ET LIMITATION DE RESPONSABILITÉ</h2>
            <div className="space-y-3 text-secondary">
              <p><strong className="text-primary">7.1 Obligations du Prestataire</strong></p>
              <p>
                Le Prestataire s'engage à réaliser les prestations avec tout le soin et la 
                diligence requis par les règles de l'art et la déontologie professionnelle. 
                Il garantit la conformité des livrables aux spécifications du devis signé.
              </p>
              
              <p><strong className="text-primary">7.2 Garantie de bon fonctionnement</strong></p>
              <p>
                Le Prestataire garantit le bon fonctionnement du site livré pendant une durée 
                de 30 jours calendaires suivant la mise en ligne. Cette garantie couvre 
                uniquement les dysfonctionnements dus à des défauts de conception ou de 
                programmation, à l'exclusion des modifications apportées par le Client ou des tiers.
              </p>
              
              <p><strong className="text-primary">7.3 Limitation de responsabilité</strong></p>
              <p>
                La responsabilité du Prestataire ne peut être recherchée qu'en cas de faute 
                prouvée et est expressément limitée au montant total du contrat. En aucun cas, 
                le Prestataire ne pourra être tenu responsable des dommages indirects tels que 
                perte d'exploitation, manque à gagner, perte de clientèle, perte de données, 
                ou trouble commercial.
              </p>
              
              <p><strong className="text-primary">7.4 Exclusions de garantie</strong></p>
              <p>
                Sont exclus de la garantie les dysfonctionnements résultant de : modifications 
                du site par le Client ou un tiers, changement d'hébergement, attaques externes, 
                virus, utilisation non conforme, défaillance du matériel ou des logiciels tiers.
              </p>
            </div>
          </div>

          {/* Article 8 - Maintenance et hébergement */}
          <div className="bg-card rounded-lg p-8 mb-6">
            <h2 className="heading-2 text-lg mb-4">ARTICLE 8 - MAINTENANCE ET HÉBERGEMENT</h2>
            <div className="space-y-3 text-secondary">
              <p><strong className="text-primary">8.1 Maintenance incluse</strong></p>
              <p>
                Une maintenance corrective gratuite de 30 jours est incluse dans toutes les 
                prestations, couvrant la correction des bugs et dysfonctionnements liés à 
                la réalisation initiale.
              </p>
              
              <p><strong className="text-primary">8.2 Maintenance évolutive optionnelle</strong></p>
              <p>
                La maintenance évolutive (mises à jour, ajout de fonctionnalités, modifications 
                de contenu) peut être proposée en option sous forme d'abonnement mensuel ou 
                d'interventions ponctuelles facturées au tarif horaire en vigueur.
              </p>
              
              <p><strong className="text-primary">8.3 Hébergement</strong></p>
              <p>
                L'hébergement du site n'est pas inclus dans les prestations de création, 
                sauf mention contraire dans le devis. Le Client reste libre du choix de son 
                hébergeur. Le Prestataire peut proposer des solutions d'hébergement partenaires 
                en option.
              </p>
              
              <p><strong className="text-primary">8.4 Sauvegarde des données</strong></p>
              <p>
                Il appartient au Client de mettre en place une politique de sauvegarde 
                appropriée. Le Prestataire ne saurait être tenu responsable de la perte 
                de données non sauvegardées.
              </p>
            </div>
          </div>

          {/* Article 9 - Droit de rétractation et résiliation anticipée */}
          <div className="bg-card rounded-lg p-8 mb-6">
            <h2 className="heading-2 text-lg mb-4">ARTICLE 9 - DROIT DE RÉTRACTATION ET RÉSILIATION ANTICIPÉE</h2>
            <div className="space-y-3 text-secondary">
              <p><strong className="text-primary">9.1 Absence de droit de rétractation</strong></p>
              <p>
                Conformément à l'article L.221-28 du Code de la consommation, les prestations 
                de services personnalisées selon les spécifications du Client ne bénéficient 
                pas du droit de rétractation de 14 jours. La commande devient irrévocable dès 
                signature du devis et versement de l'acompte.
              </p>
              
              <p><strong className="text-primary">9.2 Résiliation anticipée par le Client</strong></p>
              <p>
                Le Client peut résilier le contrat à tout moment en adressant une lettre 
                recommandée avec accusé de réception. En cas de résiliation anticipée du 
                fait du Client, les sommes déjà versées restent définitivement acquises 
                au Prestataire à titre de dédommagement, sans préjudice de tous dommages-intérêts 
                complémentaires.
              </p>
              
              <p><strong className="text-primary">9.3 Résiliation pour manquement du Client</strong></p>
              <p>
                En cas de manquement grave du Client à ses obligations (non-paiement, 
                non-fourniture d'éléments, non-validation dans les délais impartis), 
                le Prestataire peut résilier le contrat de plein droit après mise en 
                demeure restée infructueuse pendant 8 jours.
              </p>
              
              <p><strong className="text-primary">9.4 Résiliation par le Prestataire</strong></p>
              <p>
                En cas de résiliation du fait du Prestataire sans faute du Client, 
                ce dernier sera remboursé au prorata des prestations non réalisées, 
                sur présentation des justificatifs du travail effectué.
              </p>
            </div>
          </div>

          {/* Article 10 - Confidentialité et protection des données (RGPD) */}
          <div className="bg-card rounded-lg p-8 mb-6">
            <h2 className="heading-2 text-lg mb-4">ARTICLE 10 - CONFIDENTIALITÉ ET PROTECTION DES DONNÉES (RGPD)</h2>
            <div className="space-y-3 text-secondary">
              <p><strong className="text-primary">10.1 Confidentialité</strong></p>
              <p>
                Le Prestataire s'engage à garder strictement confidentiels tous les 
                renseignements et documents de quelque nature que ce soit dont il aura 
                connaissance dans le cadre de l'exécution du contrat. Cette obligation 
                subsiste pendant toute la durée du contrat et 5 ans après son terme.
              </p>
              
              <p><strong className="text-primary">10.2 Collecte et traitement des données personnelles</strong></p>
              <p>
                Dans le cadre de la prestation, le Prestataire collecte et traite les 
                données personnelles strictement nécessaires : coordonnées du Client, 
                informations projet, contenus fournis. Le traitement est basé sur 
                l'exécution du contrat (art. 6.1.b du RGPD).
              </p>
              
              <p><strong className="text-primary">10.3 Durée de conservation</strong></p>
              <p>
                Les données personnelles sont conservées pendant la durée nécessaire 
                à l'exécution des prestations et au suivi de la relation commerciale, 
                puis archivées 3 ans à des fins comptables et juridiques conformément 
                aux obligations légales.
              </p>
              
              <p><strong className="text-primary">10.4 Droits du Client (RGPD)</strong></p>
              <p>
                Le Client dispose des droits d'accès, de rectification, d'effacement, 
                de limitation du traitement, d'opposition et de portabilité de ses données. 
                Pour exercer ces droits : estebad.liloan@gmail.com. 
                Réclamation possible auprès de la CNIL.
              </p>
            </div>
          </div>

          {/* Article 11 - Force majeure et suspension du contrat */}
          <div className="bg-card rounded-lg p-8 mb-6">
            <h2 className="heading-2 text-lg mb-4">ARTICLE 11 - FORCE MAJEURE ET SUSPENSION DU CONTRAT</h2>
            <div className="space-y-3 text-secondary">
              <p><strong className="text-primary">11.1 Définition de la force majeure</strong></p>
              <p>
                Sera considéré comme un cas de force majeure ou fortuit, opposable au Client, 
                tout événement imprévisible, irrésistible et extérieur aux parties empêchant 
                l'exécution normale du contrat, conformément à la définition donnée par 
                l'article 1218 du Code civil et par la jurisprudence des cours et tribunaux français.
              </p>
              
              <p><strong className="text-primary">11.2 Événements de force majeure</strong></p>
              <p>
                Sont notamment considérés comme cas de force majeure : catastrophes naturelles, 
                incendies, grèves totales ou partielles, épidémies, pandémies, guerres, 
                émeutes, défaillance des réseaux de télécommunication ou d'électricité, 
                cyberattaques majeures, et tout autre événement échappant au contrôle raisonnable 
                du Prestataire.
              </p>
              
              <p><strong className="text-primary">11.3 Conséquences</strong></p>
              <p>
                La partie empêchée par un cas de force majeure en avertit immédiatement l'autre 
                partie. L'exécution des obligations est suspendue pendant la durée de l'empêchement. 
                Si l'empêchement dure plus de 2 mois, le contrat pourra être résilié de plein 
                droit par l'une ou l'autre des parties sans indemnité.
              </p>
            </div>
          </div>

          {/* Article 12 - Droit applicable et juridiction compétente */}
          <div className="bg-card rounded-lg p-8 mb-6">
            <h2 className="heading-2 text-lg mb-4">ARTICLE 12 - DROIT APPLICABLE ET JURIDICTION COMPÉTENTE (FRANCE)</h2>
            <div className="space-y-3 text-secondary">
              <p><strong className="text-primary">12.1 Droit applicable</strong></p>
              <p>
                Les présentes conditions générales de vente sont régies et interprétées 
                conformément au droit français, et notamment aux dispositions du Code civil, 
                du Code de commerce et du Code de la consommation.
              </p>
              
              <p><strong className="text-primary">12.2 Langue contractuelle</strong></p>
              <p>
                Les présentes CGV sont rédigées en langue française. Dans l'hypothèse d'une 
                traduction en langue étrangère, seule la version française ferait foi en 
                cas de litige.
              </p>
              
              <p><strong className="text-primary">12.3 Compétence juridictionnelle</strong></p>
              <p>
                Tous litiges auxquels les opérations d'achat et de vente pourraient donner 
                lieu, concernant tant la validité, l'interprétation, l'exécution, la résiliation, 
                leurs conséquences et leurs suites, seront soumis aux tribunaux compétents 
                dans le ressort du siège social du Prestataire, sauf dispositions d'ordre 
                public contraires.
              </p>
            </div>
          </div>

          {/* Article 13 - Clause de médiation */}
          <div className="bg-card rounded-lg p-8 mb-6">
            <h2 className="heading-2 text-lg mb-4">ARTICLE 13 - CLAUSE DE MÉDIATION (CONFORME À LA LOI HAMON)</h2>
            <div className="space-y-3 text-secondary">
              <p><strong className="text-primary">13.1 Médiation de la consommation</strong></p>
              <p>
                Conformément aux articles L.612-1 à L.612-5 du Code de la consommation, 
                le Client consommateur a la possibilité, en cas de contestation, de recourir 
                à une procédure de médiation conventionnelle ou à tout autre mode alternatif 
                de règlement des différends.
              </p>
              
              <p><strong className="text-primary">13.2 Médiateur compétent</strong></p>
              <div className="bg-page p-4 rounded">
                <p><strong>Médiateur :</strong> [À COMPLÉTER]</p>
                <p><strong>Exemples de médiateurs agréés :</strong></p>
                <ul className="list-disc list-inside ml-4 mt-2 space-y-1">
                  <li>CNPM - Médiation de la Consommation</li>
                  <li>Site : cnpm-mediation-consommation.eu</li>
                  <li>Ou CMAP (Centre de Médiation et d'Arbitrage de Paris)</li>
                </ul>
              </div>
              
              <p><strong className="text-primary">13.3 Conditions de saisine</strong></p>
              <p>
                Le Client peut saisir le médiateur dans un délai d'un an à compter de sa 
                réclamation écrite adressée au Prestataire. La médiation est gratuite pour 
                le consommateur. Le recours à la médiation n'exclut pas la possibilité 
                pour les parties de se tourner vers les tribunaux.
              </p>
            </div>
          </div>

          {/* Article 14 - Acceptation expresse des CGV */}
          <div className="bg-card rounded-lg p-8 mb-6">
            <h2 className="heading-2 text-lg mb-4">ARTICLE 14 - ACCEPTATION EXPRESSE DES CGV PAR LE CLIENT</h2>
            <div className="space-y-3 text-secondary">
              <p><strong className="text-primary">14.1 Prise de connaissance</strong></p>
              <p>
                Le Client déclare avoir pris connaissance de l'intégralité des présentes 
                conditions générales de vente, les comprendre et les accepter sans réserve. 
                Il reconnaît qu'elles lui ont été présentées préalablement à la signature 
                du devis et à la passation de commande.
              </p>
              
              <p><strong className="text-primary">14.2 Acceptation par signature du devis</strong></p>
              <p>
                La signature du devis par le Client emporte acceptation expresse et sans 
                réserve de l'intégralité des présentes conditions générales de vente, 
                qui prévalent sur toutes conditions générales d'achat ou autres conditions 
                invoquées par le Client.
              </p>
              
              <p><strong className="text-primary">14.3 Opposabilité</strong></p>
              <p>
                Les présentes CGV sont pleinement opposables au Client qui ne pourra 
                prétendre ne pas en avoir eu connaissance, notamment en invoquant 
                l'absence de remise d'un exemplaire papier.
              </p>
              
              <p><strong className="text-primary">14.4 Mise à jour</strong></p>
              <p>
                Le Prestataire se réserve le droit de modifier à tout moment les présentes 
                CGV. Les modifications ne s'appliqueront qu'aux contrats conclus 
                postérieurement à leur mise en ligne.
              </p>
            </div>
          </div>

          {/* Informations de personnalisation */}
          <div className="bg-secondary-olive rounded-lg p-8 mb-6">
            <h3 className="heading-2 text-lg mb-4 text-brand-primary">🔧 ZONES À PERSONNALISER OBLIGATOIREMENT</h3>
            <div className="text-sm space-y-3 text-primary">
              <div>
                <strong>1. Immatriculation (Article 1) :</strong>
                <ul className="list-disc list-inside ml-4 mt-1 space-y-1">
                  <li>SIRET : À obtenir lors de la déclaration d'activité</li>
                  <li>Code APE : 6201Z (Programmation) ou 7311Z (Activités de publicité)</li>
                  <li>Adresse du siège social</li>
                </ul>
              </div>
              
              <div>
                <strong>2. Médiateur (Article 13) :</strong>
                <ul className="list-disc list-inside ml-4 mt-1">
                  <li>Choisir et contractualiser avec un médiateur agréé CECMC</li>
                  <li>Exemple : CNPM, CMAP, Médiateur du e-commerce (FEVAD)</li>
                </ul>
              </div>
              
              <div>
                <strong>3. Optionnel mais recommandé :</strong>
                <ul className="list-disc list-inside ml-4 mt-1">
                  <li>Assurance Responsabilité Civile Professionnelle</li>
                  <li>Conditions spécifiques selon votre secteur d'activité</li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="text-center mt-16 pt-8 border-t border-border-medium">
          <p className="text-secondary body-small mb-4">
            <strong>Conditions Générales de Vente - Shain85</strong><br />
            Version 1.0 - En vigueur au {new Date().toLocaleDateString('fr-FR')}
          </p>
          <p className="text-secondary body-small mb-6">
            <strong>⚖️ Avertissement juridique :</strong> Ces CGV constituent un modèle professionnel. 
            Il est fortement recommandé de les faire réviser par un juriste spécialisé avant 
            utilisation commerciale, afin de les adapter à votre situation spécifique.
          </p>
          <div className="flex justify-center space-x-4">
            <button 
              onClick={generatePDF}
              className="btn-primary"
            >
              <Download className="w-4 h-4 mr-2" />
              Télécharger PDF
            </button>
            <Link to="/" className="btn-secondary">
              Retour à l'accueil
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LegalPage;