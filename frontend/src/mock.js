// Mock data for the Shain85 website
// This file contains demo data for portfolios and content
// Replace with real data when connecting to backend

export const mockProjects = [
  {
    id: 1,
    title: "Site E-commerce Mode",
    description: "Boutique en ligne moderne avec système de paiement intégré",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=300&fit=crop",
    category: "E-commerce",
    technologies: ["React", "Node.js", "Stripe"],
    status: "Terminé",
    url: "https://example.com",
    client: "Boutique Fashion"
  },
  {
    id: 2,
    title: "Portfolio Architecte",
    description: "Site vitrine élégant pour cabinet d'architecture",
    image: "https://images.unsplash.com/photo-1517180102446-f3ece451e9d8?w=400&h=300&fit=crop",
    category: "Vitrine",
    technologies: ["HTML", "CSS", "JavaScript"],
    status: "Terminé",
    url: "https://example.com",
    client: "Cabinet Architecture"
  },
  {
    id: 3,
    title: "Plateforme SaaS",
    description: "Application web complexe avec tableau de bord",
    image: "https://images.unsplash.com/photo-1551650975-87deedd944c3?w=400&h=300&fit=crop",
    category: "SaaS", 
    technologies: ["Vue.js", "Laravel", "MySQL"],
    status: "En cours",
    url: null,
    client: "Startup Tech"
  }
];

export const mockGames = [
  {
    id: 1,
    title: "Puzzle Quest",
    description: "Jeu de puzzle addictif avec plus de 100 niveaux",
    image: "https://images.unsplash.com/photo-1511512578047-dfb367046420?w=400&h=300&fit=crop",
    genre: "Puzzle",
    platform: "Web",
    rating: 4.5,
    status: "Disponible",
    playUrl: "/games/puzzle-quest",
    downloadUrl: "/downloads/puzzle-quest.zip"
  },
  {
    id: 2,
    title: "Space Runner",
    description: "Course spatiale avec obstacles et power-ups", 
    image: "https://images.unsplash.com/photo-1538481199705-c710c4e965fc?w=400&h=300&fit=crop",
    genre: "Action",
    platform: "Web",
    rating: 4.2,
    status: "Disponible",
    playUrl: "/games/space-runner",
    downloadUrl: "/downloads/space-runner.zip"
  },
  {
    id: 3,
    title: "Word Master",
    description: "Jeu de mots pour améliorer votre vocabulaire",
    image: "https://images.unsplash.com/photo-1606092195730-5d7b9af1efc5?w=400&h=300&fit=crop",
    genre: "Éducatif",
    platform: "Web", 
    rating: 4.8,
    status: "Bientôt disponible",
    playUrl: null,
    downloadUrl: null
  }
];

export const mockLatexTemplates = [
  {
    id: 1,
    title: "Thèse de Doctorat - Sciences",
    description: "Template complet pour thèse scientifique avec bibliographie automatique",
    image: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=400&h=300&fit=crop",
    category: "Thèse",
    pages: "150+ pages",
    features: ["Bibliographie", "Index", "Tables", "Figures"],
    downloads: 45,
    downloadUrl: "/downloads/these-sciences.zip",
    previewUrl: "/previews/these-sciences.pdf"
  },
  {
    id: 2,
    title: "Mémoire Master - Lettres", 
    description: "Format adapté aux mémoires en sciences humaines et littéraires",
    image: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=400&h=300&fit=crop",
    category: "Mémoire",
    pages: "80+ pages",
    features: ["Citations", "Annexes", "Glossaire"],
    downloads: 32,
    downloadUrl: "/downloads/memoire-lettres.zip",
    previewUrl: "/previews/memoire-lettres.pdf"
  },
  {
    id: 3,
    title: "Rapport de Stage - Entreprise",
    description: "Template professionnel pour rapports de stage et projets",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=300&fit=crop",
    category: "Rapport",
    pages: "50+ pages",
    features: ["Graphiques", "Tableaux", "Logo entreprise"],
    downloads: 67,
    downloadUrl: "/downloads/rapport-stage.zip", 
    previewUrl: "/previews/rapport-stage.pdf"
  }
];

export const mockTestimonials = [
  {
    id: 1,
    name: "Marie Dubois",
    role: "Doctorante en Biologie",
    message: "Excellent travail sur ma thèse ! Le formatage était parfait et les retouches très rapides.",
    rating: 5,
    service: "Mise en page thèse"
  },
  {
    id: 2,
    name: "Pierre Martin",
    role: "Gérant, Boutique Mode",
    message: "Site web magnifique qui a boosté mes ventes. Service client au top !",
    rating: 5,
    service: "Site e-commerce"
  },
  {
    id: 3,
    name: "Sophie Laurent", 
    role: "Architecte",
    message: "Portfolio parfait pour présenter mes projets. Très professionnel.",
    rating: 4,
    service: "Site vitrine"
  }
];

// Contact form submission mock
export const submitContactForm = async (formData) => {
  // Simulate API call
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        success: true,
        message: "Message envoyé avec succès !"
      });
    }, 2000);
  });
};