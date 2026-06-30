import React, { useState, useEffect } from 'react';
import { Play, Info, Star, ChevronLeft, ChevronRight, Heart } from 'lucide-react';
import { Movie } from '../types';

interface HeroSliderProps {
  featuredMovies: Movie[];
  favorites: string[];
  onNavigate: (view: string, extraData?: any) => void;
  onToggleFavorite: (movieId: string, e: React.MouseEvent) => void;
}

export default function HeroSlider({ featuredMovies, favorites, onNavigate, onToggleFavorite }: HeroSliderProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % featuredMovies.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [featuredMovies.length]);

  if (!featuredMovies || featuredMovies.length === 0) return null;

  const activeMovie = featuredMovies[activeIndex];
  const isFavorite = favorites.includes(activeMovie.id);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + featuredMovies.length) % featuredMovies.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % featuredMovies.length);
  };

  return (
    <div className="relative w-full h-[320px] sm:h-[420px] md:h-[500px] lg:h-[580px] bg-black overflow-hidden rounded-2xl border border-white/5 shadow-2xl">
      
      {/* BACKGROUND IMAGE & GRADIANT */}
      <div className="absolute inset-0 z-0">
        <img
          src={activeMovie.banner}
          alt={activeMovie.title}
          className="w-full h-full object-cover opacity-60 scale-100 transition-all duration-700 ease-out"
          referrerPolicy="no-referrer"
        />
        {/* Atmospheric Vignette & Gradients */}
        <div className="absolute inset-0 bg-linear-to-r from-black via-black/40 to-transparent" />
        <div className="absolute inset-0 bg-linear-to-t from-bg-dark via-transparent to-black/30" />
      </div>

      {/* MANUAL NAVIGATION ARROWS */}
      <button
        onClick={handlePrev}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-20 p-2.5 rounded-full glass-morphism border border-white/10 hover:text-neon-blue text-white hover:scale-110 active:scale-95 transition-all duration-300"
        id="hero-slider-prev"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>
      <button
        onClick={handleNext}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-20 p-2.5 rounded-full glass-morphism border border-white/10 hover:text-neon-blue text-white hover:scale-110 active:scale-95 transition-all duration-300"
        id="hero-slider-next"
      >
        <ChevronRight className="w-5 h-5" />
      </button>

      {/* METADATA CONTAINER */}
      <div className="absolute inset-0 z-10 flex flex-col justify-center px-6 sm:px-12 md:px-20 max-w-2xl text-left">
        
        {/* Badge & Category */}
        <div className="flex items-center space-x-3 mb-3">
          <span className="text-[10px] font-mono tracking-widest font-bold uppercase text-neon-blue bg-neon-blue/10 px-2.5 py-1 rounded-md border border-neon-blue/20">
            {activeMovie.category}
          </span>
          <span className="text-[10px] font-mono tracking-wider font-bold bg-white/10 text-gray-200 px-2.5 py-1 rounded-md">
            RECOMMENDED
          </span>
        </div>

        {/* Title */}
        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black font-display text-white tracking-tight leading-tight line-clamp-2">
          {activeMovie.title}
        </h1>

        {/* Stats */}
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 mt-3 text-xs text-gray-300 font-mono">
          <div className="flex items-center gap-1.5 text-yellow-400">
            <Star className="w-4 h-4 fill-yellow-400" />
            <span className="font-semibold text-white">{activeMovie.rating}</span>
            <span className="text-gray-400 text-[10px]">(IMDb {activeMovie.imdbRating})</span>
          </div>
          <span>•</span>
          <span>{activeMovie.year}</span>
          <span>•</span>
          <span>{activeMovie.duration}</span>
          <span>•</span>
          <span className="text-neon-blue">{activeMovie.genre.join(', ')}</span>
        </div>

        {/* Description */}
        <p className="text-xs sm:text-sm text-gray-300 mt-4 leading-relaxed line-clamp-3 max-w-xl">
          {activeMovie.description}
        </p>

        {/* Active Action Controls */}
        <div className="flex flex-wrap items-center gap-3 mt-6 sm:mt-8">
          <button
            onClick={() => onNavigate('player', { movieId: activeMovie.id })}
            className="flex items-center space-x-2 bg-linear-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-bold uppercase tracking-wider text-xs px-6 py-3.5 rounded-full shadow-lg shadow-cyan-500/20 active:scale-95 hover:scale-105 transition-all duration-300 cursor-pointer"
            id="hero-watch-btn"
          >
            <Play className="w-4 h-4 fill-white" />
            <span>Watch Now</span>
          </button>

          <button
            onClick={() => onNavigate('details', { movieId: activeMovie.id })}
            className="flex items-center space-x-2 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-neon-blue/35 text-white font-bold uppercase tracking-wider text-xs px-6 py-3.5 rounded-full active:scale-95 hover:scale-105 transition-all duration-300 cursor-pointer"
            id="hero-details-btn"
          >
            <Info className="w-4 h-4 text-neon-blue" />
            <span>Details</span>
          </button>

          <button
            onClick={(e) => onToggleFavorite(activeMovie.id, e)}
            className={`p-3.5 rounded-full glass-morphism border border-white/10 transition-all duration-300 cursor-pointer ${
              isFavorite ? 'text-red-500 bg-red-500/10 scale-105' : 'text-gray-300 hover:text-red-400 hover:scale-105'
            }`}
            title={isFavorite ? 'Remove from favorites' : 'Bookmark to favorites'}
            id="hero-fav-btn"
          >
            <Heart className={`w-4 h-4 ${isFavorite ? 'fill-red-500' : ''}`} />
          </button>
        </div>

      </div>

      {/* BOTTOM SLIDER DOTS */}
      <div className="absolute bottom-5 left-1/2 -translate-x-1/2 z-20 flex space-x-2">
        {featuredMovies.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setActiveIndex(idx)}
            className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
              idx === activeIndex ? 'bg-neon-blue w-6' : 'bg-white/30 hover:bg-white/50'
            }`}
            id={`slider-dot-${idx}`}
          />
        ))}
      </div>

    </div>
  );
}
