import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-card border-t border-border-medium mt-20">
      <div className="container-custom py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand */}
          <div>
            <h3 className="text-primary font-bold text-xl uppercase tracking-wider mb-4">
              Shain85
            </h3>
            <p className="text-secondary body-medium mb-4">
              Création de sites web professionnels et jeux vidéos simples. 
              Mise en page de thèses et templates LaTeX.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="text-primary font-semibold mb-4 uppercase">Navigation</h4>
            <div className="space-y-2">
              <Link to="/" className="block text-secondary hover:text-primary transition-colors">
                Accueil
              </Link>
              <Link to="/workdesign" className="block text-secondary hover:text-primary transition-colors">
                Workdesign
              </Link>
              <Link to="/jeux" className="block text-secondary hover:text-primary transition-colors">
                Jeux
              </Link>
              <Link to="/latex" className="block text-secondary hover:text-primary transition-colors">
                LaTeX
              </Link>
              <Link to="/contact" className="block text-secondary hover:text-primary transition-colors">
                Contact
              </Link>
            </div>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-primary font-semibold mb-4 uppercase">Contact</h4>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <Mail size={16} className="text-primary" />
                <a 
                  href="mailto:estebad.liloan@gmail.com" 
                  className="text-secondary hover:text-primary transition-colors"
                >
                  estebad.liloan@gmail.com
                </a>
              </div>
              <div className="flex items-center space-x-3">
                <Phone size={16} className="text-primary" />
                <a 
                  href="tel:+33781212625" 
                  className="text-secondary hover:text-primary transition-colors"
                >
                  +33 7 81 21 26 25
                </a>
              </div>
            </div>
            <p className="text-secondary body-small mt-4">
              Si vous avez des questions n'hésitez pas !
            </p>
          </div>
        </div>

        <div className="border-t border-border-medium mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-secondary body-small">
              © 2025 Shain85. Tous droits réservés.
            </p>
            <div className="flex space-x-4">
              <Link to="/mentions-legales" className="text-secondary hover:text-primary text-sm transition-colors">
                Mentions légales
              </Link>
              <Link to="/mentions-legales" className="text-secondary hover:text-primary text-sm transition-colors">
                Politique de confidentialité
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;