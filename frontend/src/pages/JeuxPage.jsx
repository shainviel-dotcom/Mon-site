import React, { useState, useEffect } from 'react';
import { Play, Download, Plus, Star, Loader2 } from 'lucide-react';
import { toast } from 'sonner';
import axios from 'axios';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const JeuxPage = () => {
  const [games, setGames] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchGames = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`${API}/games`);
      setGames(response.data);
      setError(null);
    } catch (error) {
      console.error('Failed to fetch games:', error);
      setError('Impossible de charger les jeux');
      toast.error('Erreur lors du chargement des jeux');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchGames();
  }, []);

  const handleAddGame = () => {
    toast.info('Fonctionnalité d\'ajout en développement');
  };

  const handlePlayGame = (playUrl, title) => {
    if (playUrl && !playUrl.startsWith('/games/')) {
      window.open(playUrl, '_blank');
    } else {
      toast.info(`Jeu "${title}" sera bientôt disponible`);
    }
  };

  const handleDownloadGame = (downloadUrl, title) => {
    if (downloadUrl && !downloadUrl.startsWith('/downloads/')) {
      window.open(downloadUrl, '_blank');
    } else {
      toast.info(`Téléchargement de "${title}" bientôt disponible`);
    }
  };

  const renderStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;

    for (let i = 0; i < fullStars; i++) {
      stars.push(<Star key={i} className="w-4 h-4 fill-brand-primary text-brand-primary" />);
    }

    if (hasHalfStar) {
      stars.push(<Star key="half" className="w-4 h-4 text-brand-primary" />);
    }

    return stars;
  };

  if (loading) {
    return (
      <div className="min-h-screen py-20">
        <div className="container-custom">
          <div className="flex justify-center items-center h-64">
            <Loader2 className="w-8 h-8 animate-spin text-primary" />
            <span className="ml-3 text-primary">Chargement des jeux...</span>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen py-20">
        <div className="container-custom">
          <div className="text-center">
            <p className="text-secondary mb-4">{error}</p>
            <button 
              onClick={fetchGames}
              className="btn-primary"
            >
              Réessayer
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-20">
      <div className="container-custom">
        {/* Header */}
        <div className="text-center mb-16 fade-in-up">
          <h1 className="heading-1 mb-6">Mes Jeux Vidéos</h1>
          <p className="body-large max-w-3xl mx-auto">
            Collection de jeux vidéos simples et amusants. Des puzzles aux jeux d'action, 
            découvrez mes créations ludiques conçues pour divertir et défier.
          </p>
        </div>

        {/* Admin Section - You can add games here */}
        <div className="bg-card border border-border-medium rounded-lg p-8 mb-12 text-center">
          <div className="text-primary mb-4">
            <Plus className="w-12 h-12 mx-auto" />
          </div>
          <h3 className="heading-2 text-lg mb-4">Espace Créateur</h3>
          <p className="body-medium mb-6">
            Cette section vous permettra d'ajouter, modifier et gérer vos jeux vidéos.
            Téléchargez vos créations et partagez-les avec votre audience.
          </p>
          <button className="btn-primary" onClick={handleAddGame}>
            Ajouter un nouveau jeu
          </button>
        </div>

        {/* Games Grid */}
        {games.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {games.map((game) => (
              <div key={game.id} className="portfolio-card fade-in-up">
                {/* Game Image */}
                <div className="relative overflow-hidden">
                  <img
                    src={game.image_url}
                    alt={game.title}
                    className="w-full h-48 object-cover transition-transform duration-300 hover:scale-105"
                  />
                  <div className="absolute top-4 right-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold uppercase ${
                      game.status === 'available' 
                        ? 'bg-brand-primary text-text-inverse' 
                        : 'bg-secondary-olive text-text-primary'
                    }`}>
                      {game.status === 'available' ? 'Disponible' : 'Bientôt disponible'}
                    </span>
                  </div>
                  {game.featured && (
                    <div className="absolute top-4 left-4">
                      <span className="px-2 py-1 bg-secondary-yellow text-text-inverse rounded text-xs font-semibold">
                        ★ Vedette
                      </span>
                    </div>
                  )}
                  {/* Play overlay */}
                  <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity">
                    <Play className="w-12 h-12 text-brand-primary" />
                  </div>
                </div>

                {/* Game Content */}
                <div className="p-6">
                  <div className="flex justify-between items-start mb-4">
                    <span className="text-xs font-semibold uppercase text-primary tracking-wider">
                      {game.genre}
                    </span>
                    <div className="flex items-center space-x-1">
                      {renderStars(game.rating)}
                      <span className="text-xs text-secondary ml-1">{game.rating}</span>
                    </div>
                  </div>
                  
                  <h3 className="heading-2 text-lg mb-3">{game.title}</h3>
                  <p className="body-medium mb-4">{game.description}</p>
                  
                  {/* Platform */}
                  <div className="mb-6">
                    <span className="px-2 py-1 bg-border-medium text-secondary text-xs rounded">
                      {game.platform}
                    </span>
                  </div>

                  {/* Actions */}
                  <div className="space-y-3">
                    {game.status === 'available' ? (
                      <>
                        <button 
                          className="btn-primary w-full"
                          onClick={() => handlePlayGame(game.play_url, game.title)}
                        >
                          <Play className="w-4 h-4 mr-2" />
                          Jouer maintenant
                        </button>
                        <button 
                          className="btn-secondary w-full"
                          onClick={() => handleDownloadGame(game.download_url, game.title)}
                        >
                          <Download className="w-4 h-4 mr-2" />
                          Télécharger
                        </button>
                      </>
                    ) : (
                      <button className="btn-secondary w-full" disabled>
                        Bientôt disponible
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <p className="body-medium mb-4">Aucun jeu disponible pour le moment.</p>
            <p className="body-small text-secondary">
              Les jeux seront bientôt ajoutés à cette collection.
            </p>
          </div>
        )}

        {/* Game Development Section */}
        <div className="bg-card rounded-lg p-8 mt-16 text-center">
          <h2 className="heading-2 mb-4">Développement sur Mesure</h2>
          <p className="body-medium mb-6 max-w-2xl mx-auto">
            Vous avez une idée de jeu ? Je peux créer des jeux simples personnalisés 
            selon vos spécifications. Puzzles, jeux éducatifs, mini-jeux d'arcade...
          </p>
          <button className="btn-primary" onClick={() => window.location.href = '/contact'}>
            Discuter de votre projet
          </button>
        </div>

        {/* Empty State Message */}
        <div className="text-center mt-16">
          <p className="body-medium">
            D'autres jeux sont en développement... Revenez bientôt pour de nouvelles aventures !
          </p>
        </div>
      </div>
    </div>
  );
};

export default JeuxPage;