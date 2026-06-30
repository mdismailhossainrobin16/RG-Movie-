import React from 'react';
import { Play, Eye, Heart, Star, MapPin, Clock, Calendar } from 'lucide-react';
import { Movie } from '../types';

interface MovieCardProps {
  key?: any;
  movie: Movie;
  isFavorite: boolean;
  onNavigate: any;
  onToggleFavorite: any;
}

export default function MovieCard({ movie, isFavorite, onNavigate, onToggleFavorite }: MovieCardProps) {
  const handleCardClick = () => {
    onNavigate('details', { movieId: movie.id });
  };

  const handlePlayClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    onNavigate('player', { movieId: movie.id });
  };

  return (
    <div
      onClick={handleCardClick}
      className="group relative bg-bg-card rounded-2xl overflow-hidden border border-white/5 shadow-lg hover:border-neon-blue/40 hover:shadow-[0_0_20px_rgba(0,229,255,0.15)] transition-all duration-300 cursor-pointer flex flex-col h-full"
      id={`movie-card-${movie.id}`}
    >
      {/* POSTER WRAPPER */}
      <div className="relative aspect-[2/3] w-full overflow-hidden bg-black">
        <img
          src={movie.poster}
          alt={movie.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
          loading="lazy"
          referrerPolicy="no-referrer"
        />

        {/* QUALITY & SUBTITLE BADGES (TOP CORNER) */}
        <div className="absolute top-2.5 left-2.5 flex flex-wrap gap-1">
          {movie.badges.map(badge => (
            <span
              key={badge}
              className={`text-[9px] font-mono font-bold tracking-wider px-1.5 py-0.5 rounded-sm ${
                badge === '4K'
                  ? 'bg-red-500 text-white'
                  : badge === 'HD'
                  ? 'bg-blue-500 text-white'
                  : badge === 'SUB'
                  ? 'bg-cyan-500 text-black'
                  : 'bg-purple-500 text-white'
              }`}
            >
              {badge}
            </span>
          ))}
        </div>

        {/* FAVORITE BUTTON (TOP RIGHT) */}
        <button
          onClick={(e) => onToggleFavorite(movie.id, e)}
          className={`absolute top-2.5 right-2.5 p-2 rounded-full glass-morphism border border-white/10 transition-all duration-300 ${
            isFavorite ? 'text-red-500 scale-110' : 'text-gray-300 hover:text-red-400 hover:scale-110'
          }`}
          title={isFavorite ? 'Remove from Favorites' : 'Add to Favorites'}
          id={`fav-btn-${movie.id}`}
        >
          <Heart className={`w-3.5 h-3.5 ${isFavorite ? 'fill-red-500' : ''}`} />
        </button>

        {/* HOVER DETAILS OVERLAY */}
        <div className="absolute inset-0 bg-linear-to-t from-black/90 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
          
          <div className="flex items-center space-x-1.5 mb-1">
            <Star className="w-3.5 h-3.5 text-yellow-400 fill-yellow-400" />
            <span className="text-xs font-mono font-semibold text-white">{movie.rating}</span>
            <span className="text-[10px] text-gray-400">(IMDb: {movie.imdbRating})</span>
          </div>

          <div className="flex items-center space-x-2 text-[10px] text-gray-300 font-mono mb-3">
            <span className="flex items-center gap-0.5"><Calendar className="w-3 h-3 text-neon-blue" />{movie.year}</span>
            <span>•</span>
            <span className="flex items-center gap-0.5"><Clock className="w-3 h-3 text-neon-blue" />{movie.duration}</span>
          </div>

          {/* DUAL ACTION BUTTONS */}
          <div className="grid grid-cols-2 gap-2 mt-2">
            <button
              onClick={handlePlayClick}
              className="flex items-center justify-center space-x-1 bg-linear-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white text-[10px] font-bold uppercase tracking-wider py-2 rounded-lg transition-all duration-300"
              id={`play-overlay-${movie.id}`}
            >
              <Play className="w-3 h-3 fill-white" />
              <span>Watch</span>
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation();
                handleCardClick();
              }}
              className="flex items-center justify-center space-x-1 bg-white/10 hover:bg-white/20 border border-white/10 text-white text-[10px] font-bold uppercase tracking-wider py-2 rounded-lg transition-all duration-300"
              id={`details-overlay-${movie.id}`}
            >
              <Eye className="w-3 h-3" />
              <span>Details</span>
            </button>
          </div>
        </div>
      </div>

      {/* METADATA (BOTTOM) */}
      <div className="p-3.5 flex flex-col flex-1 text-left">
        <h3 className="text-xs font-semibold text-white truncate font-display group-hover:text-neon-blue transition-colors">
          {movie.title}
        </h3>
        
        <div className="flex items-center justify-between mt-1 text-[10px] text-gray-400 font-mono">
          <span className="truncate">{movie.genre.slice(0, 2).join(' / ')}</span>
          <span className="flex items-center gap-0.5 flex-shrink-0 ml-1">
            <MapPin className="w-2.5 h-2.5 text-gray-500" />
            {movie.country}
          </span>
        </div>
      </div>
    </div>
  );
}
