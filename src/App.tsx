import React, { useState, useEffect, useMemo } from 'react';
import { 
  Play, Star, Heart, Clock, Settings, User, Share2, Download, 
  ChevronRight, Info, MapPin, Calendar, ChevronLeft, Trash2, 
  Shield, Globe, Sliders, Check, AlertCircle, Sparkles, Film, ArrowRight,
  Search, X
} from 'lucide-react';

import { Movie, UserProfile } from './types';
import { db } from './services/db';
import { MOVIES_DATA, CATEGORIES, GENRES } from './data/movies';

import Navbar from './components/Navbar';
import Footer from './components/Footer';
import MovieCard from './components/MovieCard';
import HeroSlider from './components/HeroSlider';
import VideoPlayer from './components/VideoPlayer';
import AuthModal from './components/Modals';
import { AboutPage, ContactPage, PrivacyPage, TermsPage, DMCAPage } from './components/StaticPages';

export default function App() {
  const [currentUser, setCurrentUser] = useState<UserProfile | null>(null);
  const [currentView, setCurrentView] = useState<string>('home');
  const [viewData, setViewData] = useState<any>({});
  
  // Global search query synchronized with header and search view
  const [globalSearchQuery, setGlobalSearchQuery] = useState<string>('');
  
  // Auth Modal States
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [authMode, setAuthMode] = useState<'login' | 'register'>('login');
  
  // App Global Actions
  const [favorites, setFavorites] = useState<string[]>([]);
  const [continueWatching, setContinueWatching] = useState<any[]>([]);
  const [history, setHistory] = useState<any[]>([]);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [toastType, setToastType] = useState<'success' | 'info' | 'error'>('success');
  
  // Download simulation
  const [downloadMovie, setDownloadMovie] = useState<Movie | null>(null);
  const [downloadProgress, setDownloadProgress] = useState(0);
  const [downloadSpeed, setDownloadSpeed] = useState('');

  // Profile Edit States
  const [editName, setEditName] = useState('');
  const [editBio, setEditBio] = useState('');
  const [editPhoto, setEditPhoto] = useState('');
  const [currentPass, setCurrentPass] = useState('');
  const [newPass, setNewPass] = useState('');
  
  // Settings States
  const [settingsLanguage, setSettingsLanguage] = useState('English');
  const [settingsNotifs, setSettingsNotifs] = useState(true);
  const [settings2FA, setSettings2FA] = useState(false);

  // Check initial login session
  useEffect(() => {
    const session = db.getCurrentSession();
    if (session) {
      setCurrentUser(session);
      setFavorites(db.getFavorites());
      setContinueWatching(db.getContinueWatching());
      setHistory(db.getWatchHistory());
    }
  }, []);

  // Update lists whenever user signs in/out
  const handleUserSessionChange = (user: UserProfile | null) => {
    setCurrentUser(user);
    if (user) {
      setFavorites(db.getFavorites());
      setContinueWatching(db.getContinueWatching());
      setHistory(db.getWatchHistory());
      showToast(`Welcome back, ${user.displayName}!`, 'success');
      
      // Init profile editing states
      setEditName(user.displayName);
      setEditBio(user.bio || '');
      setEditPhoto(user.photoURL);
      setSettingsLanguage(user.language || 'English');
      setSettingsNotifs(user.notificationsEnabled !== false);
    } else {
      setFavorites([]);
      setContinueWatching([]);
      setHistory([]);
      showToast('Logged out successfully.', 'info');
    }
  };

  const handleLogout = () => {
    db.logout();
    handleUserSessionChange(null);
    setCurrentView('home');
  };

  const showToast = (msg: string, type: 'success' | 'info' | 'error' = 'success') => {
    setToastMessage(msg);
    setToastType(type);
    setTimeout(() => {
      setToastMessage(null);
    }, 4000);
  };

  // Favorite toggle helper
  const handleToggleFavorite = (movieId: string, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    if (!currentUser) {
      setAuthMode('login');
      setIsAuthOpen(true);
      showToast('Please log in to manage favorites.', 'info');
      return;
    }

    try {
      const updated = db.toggleFavorite(movieId);
      setFavorites(updated);
      const isFav = updated.includes(movieId);
      const movie = MOVIES_DATA.find(m => m.id === movieId);
      showToast(
        isFav 
          ? `Added "${movie?.title}" to Favorites.` 
          : `Removed "${movie?.title}" from Favorites.`,
        'success'
      );
    } catch (err: any) {
      showToast(err.message, 'error');
    }
  };

  // Navigations routing state triggers
  const navigateTo = (view: string, data: any = {}) => {
    setCurrentView(view);
    setViewData(data);
    if (view === 'search') {
      setGlobalSearchQuery(data.query || '');
    } else if (view !== 'details' && view !== 'player') {
      setGlobalSearchQuery('');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });

    // Refresh lists on view switch
    if (currentUser) {
      setFavorites(db.getFavorites());
      setContinueWatching(db.getContinueWatching());
      setHistory(db.getWatchHistory());
    }
  };

  // Dynamic movie group filters for home page shelves
  const featuredMovies = useMemo(() => MOVIES_DATA.slice(0, 3), []);
  const trendingMovies = useMemo(() => [...MOVIES_DATA].sort((a, b) => b.rating - a.rating), []);
  const latestMovies = useMemo(() => MOVIES_DATA.filter(m => m.year >= 2025), []);
  const tvSeriesMovies = useMemo(() => MOVIES_DATA.filter(m => m.category === 'TV Series'), []);
  const animeMovies = useMemo(() => MOVIES_DATA.filter(m => m.category === 'Anime'), []);
  
  // Genre specific rows
  const actionMovies = useMemo(() => MOVIES_DATA.filter(m => m.genre.includes('Action')), []);
  const horrorMovies = useMemo(() => MOVIES_DATA.filter(m => m.genre.includes('Horror')), []);
  const comedyMovies = useMemo(() => MOVIES_DATA.filter(m => m.genre.includes('Comedy')), []);
  const romanceMovies = useMemo(() => MOVIES_DATA.filter(m => m.genre.includes('Romance')), []);
  const thrillerMovies = useMemo(() => MOVIES_DATA.filter(m => m.genre.includes('Thriller')), []);
  const adventureMovies = useMemo(() => MOVIES_DATA.filter(m => m.genre.includes('Adventure')), []);
  const sciFiMovies = useMemo(() => MOVIES_DATA.filter(m => m.genre.includes('Sci-Fi')), []);
  const documentaryMovies = useMemo(() => MOVIES_DATA.filter(m => m.genre.includes('Documentary')), []);

  // Download simulation runner
  const triggerDownload = (movie: Movie) => {
    if (!currentUser) {
      setAuthMode('login');
      setIsAuthOpen(true);
      showToast('Please log in to start downloading.', 'info');
      return;
    }
    setDownloadMovie(movie);
    setDownloadProgress(0);
    setDownloadSpeed('35.2 MB/s');

    const interval = setInterval(() => {
      setDownloadProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            setDownloadMovie(null);
            showToast(`"${movie.title}" successfully downloaded offline!`, 'success');
            db.addNotification(
              'Download Completed 📥',
              `"${movie.title}" was saved into local browser storage. Ready for offline view.`,
              'system'
            );
          }, 800);
          return 100;
        }
        // Varied speeds simulation
        const randomSpeed = (25 + Math.random() * 20).toFixed(1);
        setDownloadSpeed(`${randomSpeed} MB/s`);
        return prev + Math.floor(Math.random() * 12) + 4;
      });
    }, 400);
  };

  const triggerShare = (movie: Movie) => {
    const dummyUrl = `${window.location.origin}/movie/${movie.id}`;
    navigator.clipboard.writeText(dummyUrl).then(() => {
      showToast('Stream link copied to clipboard!', 'success');
    }).catch(() => {
      showToast(`Sharing: ${dummyUrl}`, 'info');
    });
  };

  // Account Profiles edits handlers
  const handleProfileUpdate = (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const updated = db.updateProfile(editName, editBio, editPhoto);
      setCurrentUser(updated);
      showToast('Profile updated successfully!', 'success');
    } catch (err: any) {
      showToast(err.message, 'error');
    }
  };

  const handleChangePassword = (e: React.FormEvent) => {
    e.preventDefault();
    try {
      db.changePassword(currentPass, newPass);
      showToast('Password changed successfully!', 'success');
      setCurrentPass('');
      setNewPass('');
    } catch (err: any) {
      showToast(err.message, 'error');
    }
  };

  const handleSettingsUpdate = (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const updated = db.updateSettings(settingsLanguage, settingsNotifs);
      setCurrentUser(updated);
      showToast('App preferences updated!', 'success');
    } catch (err: any) {
      showToast(err.message, 'error');
    }
  };

  // Render Horizontal Movie Shelf
  const renderMovieShelf = (title: string, moviesList: Movie[]) => {
    if (moviesList.length === 0) return null;
    return (
      <div className="space-y-4 text-left" id={`shelf-${title.toLowerCase().replace(/\s+/g, '-')}`}>
        <div className="flex items-center justify-between border-b border-white/5 pb-2">
          <h2 className="text-base sm:text-lg font-bold font-display text-white tracking-wide flex items-center gap-2">
            <span className="w-1.5 h-4 rounded-sm bg-neon-blue" />
            {title}
          </h2>
          <span className="text-[10px] font-mono text-gray-500 uppercase tracking-widest">{moviesList.length} Items</span>
        </div>
        
        {/* HORIZONTAL FLEX CAROUSEL */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
          {moviesList.slice(0, 6).map(movie => (
            <MovieCard
              key={movie.id}
              movie={movie}
              isFavorite={favorites.includes(movie.id)}
              onNavigate={navigateTo}
              onToggleFavorite={handleToggleFavorite}
            />
          ))}
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-bg-dark text-gray-100 flex flex-col font-sans relative overflow-x-hidden selection:bg-neon-blue selection:text-black">
      
      {/* Background radial neon lights */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-cyan-500/5 blur-[150px] rounded-full pointer-events-none" />
      <div className="absolute top-[1200px] right-1/4 w-[600px] h-[600px] bg-blue-600/3 blur-[160px] rounded-full pointer-events-none" />

      {/* HEADER NAVBAR */}
      <Navbar
        currentUser={currentUser}
        onNavigate={navigateTo}
        onOpenAuth={(mode) => {
          setAuthMode(mode);
          setIsAuthOpen(true);
        }}
        onLogout={handleLogout}
        searchQuery={globalSearchQuery}
        setSearchQuery={setGlobalSearchQuery}
      />

      {/* FLOATING SUCCESS/INFO TOAST NOTIFICATION */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 glass-morphism px-5 py-4 rounded-2xl border border-neon-blue/30 shadow-2xl flex items-center space-x-3 max-w-sm animate-fade-in">
          <div className="w-8 h-8 rounded-full bg-neon-blue/15 flex items-center justify-center flex-shrink-0">
            <Sparkles className="w-4 h-4 text-neon-blue" />
          </div>
          <p className="text-xs font-medium text-gray-100 text-left leading-relaxed">{toastMessage}</p>
        </div>
      )}

      {/* MAIN CONTAINER */}
      <main className="flex-1 py-6 max-w-7xl mx-auto w-full px-4 md:px-8 space-y-12 relative z-10">
        
        {/* HOME VIEW */}
        {currentView === 'home' && (
          <div className="space-y-12 animate-fade-in" id="home-view-container">
            {/* FEATURED BANNER SLIDER */}
            <HeroSlider
              featuredMovies={featuredMovies}
              favorites={favorites}
              onNavigate={navigateTo}
              onToggleFavorite={handleToggleFavorite}
            />

            {/* CONTINUE WATCHING ROW */}
            {currentUser && continueWatching.length > 0 && (
              <div className="space-y-4 text-left" id="continue-watching-shelf">
                <div className="flex items-center justify-between border-b border-white/5 pb-2">
                  <h2 className="text-sm sm:text-base font-bold font-display text-white tracking-wider flex items-center gap-2 uppercase">
                    <Clock className="w-4 h-4 text-neon-blue" />
                    <span>Continue Watching</span>
                  </h2>
                  <span className="text-[10px] font-mono text-gray-500">RESUME STREAMING</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                  {continueWatching.map(item => {
                    const movie = MOVIES_DATA.find(m => m.id === item.movieId);
                    if (!movie) return null;
                    return (
                      <div
                        key={item.movieId}
                        onClick={() => navigateTo('player', { movieId: movie.id })}
                        className="group flex bg-bg-card rounded-xl overflow-hidden border border-white/5 p-2 hover:border-neon-blue/30 cursor-pointer transition-colors"
                      >
                        <img src={movie.poster} alt={movie.title} className="w-12 h-16 object-cover rounded-md" />
                        <div className="flex-1 min-w-0 pl-3 flex flex-col justify-between text-left">
                          <div>
                            <h4 className="text-xs font-semibold text-white truncate group-hover:text-neon-blue transition-colors">
                              {movie.title}
                            </h4>
                            <p className="text-[9px] text-gray-400 font-mono mt-0.5 uppercase">
                              {movie.category} {item.episodeId ? '• EPISODE' : ''}
                            </p>
                          </div>
                          
                          {/* Progress Line */}
                          <div className="w-full mt-2">
                            <div className="flex justify-between text-[8px] font-mono text-gray-400 mb-1">
                              <span>Progress</span>
                              <span>{Math.round(item.progress)}%</span>
                            </div>
                            <div className="w-full bg-white/10 h-1.5 rounded-full overflow-hidden">
                              <div className="bg-neon-blue h-full" style={{ width: `${item.progress}%` }} />
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* DYNAMIC CAROUSEL ROWS (Home Page Features) */}
            {renderMovieShelf('Trending Movies', trendingMovies)}
            {renderMovieShelf('Latest Movies', latestMovies)}
            {renderMovieShelf('Popular Movies', trendingMovies.slice().reverse())}
            {renderMovieShelf('Top Rated', trendingMovies)}
            {renderMovieShelf('New Releases', latestMovies)}
            {renderMovieShelf('Recommended Movies', trendingMovies)}
            {renderMovieShelf('TV Series', tvSeriesMovies)}
            {renderMovieShelf('Anime Collection', animeMovies)}
            
            {/* Genre-based shelves */}
            {renderMovieShelf('Action Streams', actionMovies)}
            {renderMovieShelf('Horror Flicks', horrorMovies)}
            {renderMovieShelf('Comedy Highlights', comedyMovies)}
            {renderMovieShelf('Romance Tales', romanceMovies)}
            {renderMovieShelf('Thriller Files', thrillerMovies)}
            {renderMovieShelf('Adventure Quests', adventureMovies)}
            {renderMovieShelf('Sci-Fi Futures', sciFiMovies)}
            {renderMovieShelf('Immersive Documentaries', documentaryMovies)}

          </div>
        )}

        {/* DETAILS VIEW */}
        {currentView === 'details' && (() => {
          const movie = MOVIES_DATA.find(m => m.id === viewData.movieId) || MOVIES_DATA[0];
          const isFav = favorites.includes(movie.id);
          const related = MOVIES_DATA.filter(m => m.id !== movie.id && m.genre.some(g => movie.genre.includes(g)));
          
          return (
            <div className="space-y-10 text-left animate-fade-in" id="movie-details-view">
              
              {/* Cover Banner Header */}
              <div className="relative w-full h-[240px] sm:h-[340px] md:h-[400px] overflow-hidden rounded-2xl border border-white/5">
                <img src={movie.banner} alt={movie.title} className="w-full h-full object-cover opacity-40" />
                <div className="absolute inset-0 bg-linear-to-t from-bg-dark via-transparent to-transparent" />
                <button
                  onClick={() => navigateTo('home')}
                  className="absolute top-4 left-4 flex items-center space-x-1 text-xs font-semibold px-3 py-2 rounded-full glass-morphism border border-white/10 text-white hover:text-neon-blue hover:scale-105 transition-all"
                  id="details-back-home"
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span>Back Feed</span>
                </button>
              </div>

              {/* CORE DETAILS COLUMN LAYOUT */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                
                {/* Left Poster block */}
                <div className="space-y-4">
                  <div className="relative aspect-[2/3] w-full rounded-2xl overflow-hidden border border-white/10 shadow-2xl">
                    <img src={movie.poster} alt={movie.title} className="w-full h-full object-cover" />
                    <div className="absolute top-3 left-3 flex gap-1">
                      {movie.badges.map(b => (
                        <span key={b} className="text-[9px] font-bold font-mono tracking-wider bg-neon-blue text-black px-1.5 py-0.5 rounded-sm">
                          {b}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Actions column */}
                  <div className="space-y-2">
                    <button
                      onClick={() => navigateTo('player', { movieId: movie.id })}
                      className="w-full flex items-center justify-center space-x-2 bg-linear-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-bold uppercase tracking-wider text-xs py-3.5 rounded-xl transition-all duration-300 shadow-lg shadow-cyan-500/10 cursor-pointer active:scale-95"
                      id="details-watch-now"
                    >
                      <Play className="w-4 h-4 fill-white" />
                      <span>Watch Stream Now</span>
                    </button>

                    <div className="grid grid-cols-3 gap-2">
                      <button
                        onClick={(e) => handleToggleFavorite(movie.id, e)}
                        className={`flex flex-col items-center justify-center py-2.5 rounded-xl border transition-all cursor-pointer ${
                          isFav 
                            ? 'border-red-500/30 bg-red-500/10 text-red-400' 
                            : 'border-white/5 bg-white/5 text-gray-300 hover:border-white/10'
                        }`}
                        id="details-toggle-fav"
                      >
                        <Heart className={`w-4 h-4 ${isFav ? 'fill-red-500' : ''}`} />
                        <span className="text-[9px] font-mono mt-1 font-bold">FAVORITE</span>
                      </button>

                      <button
                        onClick={() => triggerDownload(movie)}
                        className="flex flex-col items-center justify-center py-2.5 rounded-xl border border-white/5 bg-white/5 text-gray-300 hover:border-white/10 cursor-pointer"
                        id="details-download"
                      >
                        <Download className="w-4 h-4 text-neon-blue" />
                        <span className="text-[9px] font-mono mt-1 font-bold">DOWNLOAD</span>
                      </button>

                      <button
                        onClick={() => triggerShare(movie)}
                        className="flex flex-col items-center justify-center py-2.5 rounded-xl border border-white/5 bg-white/5 text-gray-300 hover:border-white/10 cursor-pointer"
                        id="details-share"
                      >
                        <Share2 className="w-4 h-4" />
                        <span className="text-[9px] font-mono mt-1 font-bold">SHARE</span>
                      </button>
                    </div>
                  </div>
                </div>

                {/* Right metadata description block */}
                <div className="md:col-span-3 space-y-6">
                  <div>
                    <span className="text-xs font-mono font-bold text-neon-blue bg-neon-blue/10 px-2.5 py-1 rounded-md border border-neon-blue/20 uppercase tracking-widest">
                      {movie.category}
                    </span>
                    <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold font-display text-white mt-3 leading-tight">
                      {movie.title}
                    </h1>
                    <p className="text-xs text-gray-400 mt-1">{movie.genre.join(', ')}</p>
                  </div>

                  {/* Info table tags */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-4 bg-white/[0.02] rounded-xl border border-white/5">
                    <div className="text-left">
                      <p className="text-[9px] font-mono text-gray-500 uppercase tracking-wider">IMDb Rating</p>
                      <p className="text-sm font-black text-yellow-400 mt-0.5">★ {movie.imdbRating}</p>
                    </div>
                    <div className="text-left">
                      <p className="text-[9px] font-mono text-gray-500 uppercase tracking-wider">Release Date</p>
                      <p className="text-xs font-semibold text-white mt-0.5">{movie.releaseDate}</p>
                    </div>
                    <div className="text-left">
                      <p className="text-[9px] font-mono text-gray-500 uppercase tracking-wider">Duration</p>
                      <p className="text-xs font-semibold text-white mt-0.5">{movie.duration}</p>
                    </div>
                    <div className="text-left">
                      <p className="text-[9px] font-mono text-gray-500 uppercase tracking-wider">Language</p>
                      <p className="text-xs font-semibold text-white mt-0.5 truncate">{movie.language}</p>
                    </div>
                  </div>

                  {/* Description synopses */}
                  <div className="space-y-2">
                    <h3 className="text-xs font-mono uppercase text-gray-400 tracking-widest font-bold">Synopsis</h3>
                    <p className="text-xs sm:text-sm text-gray-300 leading-relaxed font-sans">{movie.description}</p>
                  </div>

                  {/* Director & Country */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 border-t border-white/5 pt-4 text-xs font-sans text-gray-400">
                    <p>Director: <strong className="text-white font-medium">{movie.director}</strong></p>
                    <p>Origin Country: <strong className="text-white font-medium">{movie.country}</strong></p>
                  </div>

                  {/* CAST PROFILES */}
                  <div className="space-y-3 pt-2">
                    <h3 className="text-xs font-mono uppercase text-gray-400 tracking-widest font-bold">Cast & Characters</h3>
                    <div className="flex flex-wrap gap-4">
                      {movie.cast.map(c => (
                        <div key={c.name} className="flex items-center space-x-3 p-2 bg-white/5 rounded-xl border border-white/5">
                          <img src={c.avatar} alt={c.name} className="w-8 h-8 rounded-full bg-black border border-white/10" />
                          <div className="text-left text-[11px]">
                            <p className="font-semibold text-white leading-tight">{c.name}</p>
                            <p className="text-gray-400 text-[10px] mt-0.5">{c.role}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                </div>

              </div>

              {/* Related recommendations */}
              {related.length > 0 && (
                <div className="space-y-4 pt-8 border-t border-white/5">
                  <h3 className="text-base font-bold font-display text-white">Related Movies & Shows</h3>
                  <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-4">
                    {related.slice(0, 6).map(r => (
                      <MovieCard
                        key={r.id}
                        movie={r}
                        isFavorite={favorites.includes(r.id)}
                        onNavigate={navigateTo}
                        onToggleFavorite={handleToggleFavorite}
                      />
                    ))}
                  </div>
                </div>
              )}

            </div>
          );
        })()}

        {/* PLAYER VIEW */}
        {currentView === 'player' && (() => {
          const movie = MOVIES_DATA.find(m => m.id === viewData.movieId) || MOVIES_DATA[0];
          return (
            <VideoPlayer
              movie={movie}
              onNavigate={navigateTo}
            />
          );
        })()}

        {/* SEARCH RESULTS VIEW */}
        {currentView === 'search' && (() => {
          const query = globalSearchQuery;
          const results = query
            ? MOVIES_DATA.filter(movie =>
                movie.title.toLowerCase().includes(query.toLowerCase()) ||
                movie.genre.some(g => g.toLowerCase().includes(query.toLowerCase())) ||
                movie.category.toLowerCase().includes(query.toLowerCase())
              )
            : MOVIES_DATA;

          return (
            <div className="space-y-6 text-left animate-fade-in" id="search-view">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between border-b border-white/5 pb-4 gap-4">
                <div>
                  <h1 className="text-xl md:text-2xl font-bold font-display text-white">
                    {query ? `Search Results for "${query}"` : 'Browse Catalog'}
                  </h1>
                  <p className="text-xs text-gray-400 mt-1">Found {results.length} movies matches</p>
                </div>

                {/* Live Search Input directly inside search page */}
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                  <div className="relative min-w-[280px]">
                    <input
                      type="text"
                      placeholder="Type to search..."
                      value={globalSearchQuery}
                      onChange={(e) => setGlobalSearchQuery(e.target.value)}
                      className="w-full text-xs py-2.5 pl-9 pr-8 rounded-xl glass-input text-gray-200 placeholder-gray-500"
                      id="search-page-input"
                    />
                    <Search className="absolute left-3 top-3 w-4 h-4 text-gray-500" />
                    {globalSearchQuery && (
                      <button
                        onClick={() => setGlobalSearchQuery('')}
                        className="absolute right-3 top-2.5 p-0.5 text-gray-400 hover:text-white transition-colors cursor-pointer animate-fade-in"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    )}
                  </div>

                  {/* Genre tag bubbles */}
                  <div className="flex flex-wrap gap-1.5">
                    {GENRES.slice(0, 5).map(g => (
                      <button
                        key={g}
                        onClick={() => setGlobalSearchQuery(g === 'All' ? '' : g)}
                        className={`text-[10px] font-mono font-bold uppercase px-3 py-2 rounded-xl border transition-all cursor-pointer ${
                          query.toLowerCase() === g.toLowerCase() || (g === 'All' && !query)
                            ? 'bg-neon-blue border-neon-blue text-black font-semibold'
                            : 'bg-white/5 border-white/5 text-gray-300 hover:border-white/10'
                        }`}
                      >
                        {g}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {results.length === 0 ? (
                <div className="py-20 text-center space-y-4">
                  <p className="text-sm text-gray-400">No movies match your criteria. Try adjusting keywords.</p>
                  <button
                    onClick={() => setGlobalSearchQuery('')}
                    className="text-xs font-semibold text-neon-blue hover:underline cursor-pointer"
                  >
                    Clear Search Query
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
                  {results.map(movie => (
                    <MovieCard
                      key={movie.id}
                      movie={movie}
                      isFavorite={favorites.includes(movie.id)}
                      onNavigate={navigateTo}
                      onToggleFavorite={handleToggleFavorite}
                    />
                  ))}
                </div>
              )}
            </div>
          );
        })()}

        {/* CATEGORY FILTER VIEW */}
        {currentView === 'category' && (() => {
          const category = viewData.category || 'Movie';
          const list = MOVIES_DATA.filter(m => m.category === category);
          
          return (
            <div className="space-y-6 text-left animate-fade-in" id="category-view">
              <div className="border-b border-white/5 pb-4">
                <h1 className="text-xl md:text-2xl font-bold font-display text-white flex items-center gap-2">
                  <Film className="w-6 h-6 text-neon-blue" />
                  <span>Streaming Category: {category}</span>
                </h1>
                <p className="text-xs text-gray-400 mt-1">Displaying all {list.length} premium releases</p>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
                {list.map(movie => (
                  <MovieCard
                    key={movie.id}
                    movie={movie}
                    isFavorite={favorites.includes(movie.id)}
                    onNavigate={navigateTo}
                    onToggleFavorite={handleToggleFavorite}
                  />
                ))}
              </div>
            </div>
          );
        })()}

        {/* PROFILE VIEW */}
        {currentView === 'profile' && currentUser && (
          <div className="max-w-3xl mx-auto space-y-8 text-left animate-fade-in" id="profile-view">
            <div className="flex items-center space-x-3 border-b border-white/5 pb-4 mb-6">
              <User className="w-6 h-6 text-neon-blue" />
              <h1 className="text-xl md:text-2xl font-bold font-display text-white">Edit Profile Details</h1>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* Profile Avatar Selection Block */}
              <div className="space-y-4">
                <div className="flex flex-col items-center p-6 bg-white/[0.02] rounded-2xl border border-white/5">
                  <img src={editPhoto} alt="User Avatar" className="w-24 h-24 rounded-full border-2 border-neon-blue shadow-lg mb-4" />
                  <p className="text-[10px] font-mono text-gray-400 uppercase tracking-widest mb-4">Preset Avatars Selection</p>
                  
                  {/* Preset avatar selector bubbles */}
                  <div className="flex gap-2">
                    {['Adeline', 'Felix', 'Leo', 'Nova'].map(seed => {
                      const url = `https://api.dicebear.com/7.x/adventurer/svg?seed=${encodeURIComponent(seed)}`;
                      return (
                        <button
                          key={seed}
                          onClick={() => setEditPhoto(url)}
                          className={`w-10 h-10 rounded-full overflow-hidden border-2 transition-all ${
                            editPhoto === url ? 'border-neon-blue scale-110' : 'border-transparent hover:border-white/35'
                          }`}
                        >
                          <img src={url} alt={seed} className="w-full h-full object-cover" />
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Form editing block */}
              <div className="md:col-span-2 space-y-6">
                <form onSubmit={handleProfileUpdate} className="space-y-4">
                  <div>
                    <label className="text-[10px] font-mono text-gray-400 uppercase tracking-wider block mb-1">Email Address (Read-Only)</label>
                    <input
                      type="text"
                      disabled
                      value={currentUser.email}
                      className="w-full text-xs p-2.5 rounded-xl bg-white/[0.01] border border-white/5 text-gray-500 cursor-not-allowed"
                    />
                  </div>

                  <div>
                    <label className="text-[10px] font-mono text-gray-400 uppercase tracking-wider block mb-1">Display Name</label>
                    <input
                      type="text"
                      required
                      value={editName}
                      onChange={(e) => setEditName(e.target.value)}
                      className="w-full text-xs p-2.5 rounded-xl glass-input"
                      id="edit-profile-name-field"
                    />
                  </div>

                  <div>
                    <label className="text-[10px] font-mono text-gray-400 uppercase tracking-wider block mb-1">Biographical Bio</label>
                    <textarea
                      rows={3}
                      value={editBio}
                      onChange={(e) => setEditBio(e.target.value)}
                      className="w-full text-xs p-2.5 rounded-xl glass-input resize-none"
                      placeholder="Share your thoughts..."
                      id="edit-profile-bio-field"
                    />
                  </div>

                  <button
                    type="submit"
                    className="bg-linear-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-semibold text-xs px-6 py-2.5 rounded-lg cursor-pointer transition-all uppercase tracking-wider active:scale-95"
                    id="save-profile-btn"
                  >
                    Save Changes
                  </button>
                </form>

                {/* Change Password Block */}
                <form onSubmit={handleChangePassword} className="space-y-4 border-t border-white/5 pt-6 mt-6">
                  <h3 className="text-sm font-bold font-display text-white">Change Credentials Password</h3>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-[10px] font-mono text-gray-400 uppercase tracking-wider block mb-1">Current Password</label>
                      <input
                        type="password"
                        required
                        value={currentPass}
                        onChange={(e) => setCurrentPass(e.target.value)}
                        className="w-full text-xs p-2.5 rounded-xl glass-input"
                        placeholder="Current secret"
                        id="change-password-current-field"
                      />
                    </div>
                    <div>
                      <label className="text-[10px] font-mono text-gray-400 uppercase tracking-wider block mb-1">New Password</label>
                      <input
                        type="password"
                        required
                        value={newPass}
                        onChange={(e) => setNewPass(e.target.value)}
                        className="w-full text-xs p-2.5 rounded-xl glass-input"
                        placeholder="Min 6 characters"
                        id="change-password-new-field"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="bg-linear-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-semibold text-xs px-6 py-2.5 rounded-lg cursor-pointer transition-all uppercase tracking-wider active:scale-95"
                    id="change-pass-btn"
                  >
                    Update Password
                  </button>
                </form>

              </div>
            </div>
          </div>
        )}

        {/* FAVORITES VIEW */}
        {currentView === 'favorites' && (
          <div className="space-y-6 text-left animate-fade-in" id="favorites-view">
            <div className="flex items-center justify-between border-b border-white/5 pb-4">
              <div>
                <h1 className="text-xl md:text-2xl font-bold font-display text-white flex items-center gap-2">
                  <Heart className="w-6 h-6 text-red-500 fill-red-500" />
                  <span>My Saved Favorites & Watch Later</span>
                </h1>
                <p className="text-xs text-gray-400 mt-1">You have {favorites.length} movies favorited</p>
              </div>
            </div>

            {favorites.length === 0 ? (
              <div className="py-24 text-center space-y-4">
                <Heart className="w-12 h-12 text-gray-600 mx-auto" />
                <p className="text-sm text-gray-400">Your favorites library is empty. Discover movies in home feed.</p>
                <button
                  onClick={() => navigateTo('home')}
                  className="bg-white/5 border border-white/5 text-white hover:text-neon-blue px-6 py-2.5 rounded-full text-xs font-semibold cursor-pointer"
                >
                  Return to Home Feed
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
                {favorites.map(id => {
                  const movie = MOVIES_DATA.find(m => m.id === id);
                  if (!movie) return null;
                  return (
                    <MovieCard
                      key={movie.id}
                      movie={movie}
                      isFavorite={true}
                      onNavigate={navigateTo}
                      onToggleFavorite={handleToggleFavorite}
                    />
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* WATCH HISTORY VIEW */}
        {currentView === 'history' && (
          <div className="space-y-6 text-left animate-fade-in" id="history-view">
            <div className="flex items-center justify-between border-b border-white/5 pb-4">
              <div>
                <h1 className="text-xl md:text-2xl font-bold font-display text-white flex items-center gap-2">
                  <Clock className="w-6 h-6 text-neon-blue" />
                  <span>Watch History Logs</span>
                </h1>
                <p className="text-xs text-gray-400 mt-1">Logs of streams you loaded previously</p>
              </div>

              {history.length > 0 && (
                <button
                  onClick={() => {
                    db.clearHistory();
                    setHistory([]);
                    showToast('Cleared watch history logs.', 'success');
                  }}
                  className="flex items-center space-x-1 text-xs text-red-400 hover:text-red-300 cursor-pointer"
                  id="clear-history-btn"
                >
                  <Trash2 className="w-4 h-4" />
                  <span>Clear Log</span>
                </button>
              )}
            </div>

            {history.length === 0 ? (
              <div className="py-24 text-center space-y-4">
                <Clock className="w-12 h-12 text-gray-600 mx-auto" />
                <p className="text-sm text-gray-400">No watch history has been compiled yet.</p>
                <button
                  onClick={() => navigateTo('home')}
                  className="bg-white/5 border border-white/5 text-white hover:text-neon-blue px-6 py-2.5 rounded-full text-xs font-semibold cursor-pointer"
                >
                  Return to Feed
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
                {history.map(item => {
                  const movie = MOVIES_DATA.find(m => m.id === item.movieId);
                  if (!movie) return null;
                  return (
                    <MovieCard
                      key={movie.id}
                      movie={movie}
                      isFavorite={favorites.includes(movie.id)}
                      onNavigate={navigateTo}
                      onToggleFavorite={handleToggleFavorite}
                    />
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* ACCOUNT SETTINGS VIEW */}
        {currentView === 'settings' && currentUser && (
          <div className="max-w-2xl mx-auto space-y-8 text-left animate-fade-in" id="settings-view">
            <div className="flex items-center space-x-3 border-b border-white/5 pb-4">
              <Settings className="w-6 h-6 text-neon-blue" />
              <h1 className="text-xl md:text-2xl font-bold font-display text-white">Platform Settings</h1>
            </div>

            <form onSubmit={handleSettingsUpdate} className="space-y-6">
              
              {/* Section 1 */}
              <div className="space-y-4">
                <h3 className="text-xs font-mono uppercase text-gray-400 tracking-wider font-bold">Aesthetic Configuration</h3>
                <div className="flex items-center justify-between p-4 bg-white/[0.02] rounded-xl border border-white/5">
                  <div>
                    <p className="text-xs font-semibold text-white">Default Dark Mode Theme</p>
                    <p className="text-[10px] text-gray-400">Lock design theme on premium black with glassmorphic accents.</p>
                  </div>
                  <div className="w-10 h-6 bg-neon-blue/20 rounded-full border border-neon-blue/35 p-0.5 flex items-center justify-end cursor-not-allowed">
                    <div className="w-5 h-5 bg-neon-blue rounded-full" />
                  </div>
                </div>
              </div>

              {/* Section 2 */}
              <div className="space-y-4">
                <h3 className="text-xs font-mono uppercase text-gray-400 tracking-wider font-bold">Preferences</h3>
                <div className="p-4 bg-white/[0.02] rounded-xl border border-white/5 space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs font-semibold text-white">Preferred Audio Tracks</p>
                      <p className="text-[10px] text-gray-400">Select language for simulated textCC and subtitle outputs.</p>
                    </div>
                    <select
                      value={settingsLanguage}
                      onChange={(e) => setSettingsLanguage(e.target.value)}
                      className="bg-bg-dark border border-white/10 text-xs px-3 py-1.5 rounded-lg text-white"
                    >
                      <option value="English">English</option>
                      <option value="Spanish">Spanish</option>
                      <option value="French">French</option>
                      <option value="Japanese">Japanese (Subbed)</option>
                      <option value="German">German</option>
                    </select>
                  </div>

                  <div className="border-t border-white/5 pt-4 flex items-center justify-between">
                    <div>
                      <p className="text-xs font-semibold text-white">Push Release Alerts</p>
                      <p className="text-[10px] text-gray-400">Notify me about newly published episodes or series updates.</p>
                    </div>
                    <input
                      type="checkbox"
                      checked={settingsNotifs}
                      onChange={(e) => setSettingsNotifs(e.target.checked)}
                      className="w-4 h-4 rounded text-neon-blue bg-bg-dark border-white/10"
                    />
                  </div>

                  <div className="border-t border-white/5 pt-4 flex items-center justify-between">
                    <div>
                      <p className="text-xs font-semibold text-white">Two-Factor Security Authentication (2FA)</p>
                      <p className="text-[10px] text-gray-400">Add supplemental verification locks on active account accesses.</p>
                    </div>
                    <input
                      type="checkbox"
                      checked={settings2FA}
                      onChange={(e) => setSettings2FA(e.target.checked)}
                      className="w-4 h-4 rounded text-neon-blue bg-bg-dark border-white/10"
                    />
                  </div>
                </div>
              </div>

              <button
                type="submit"
                className="bg-linear-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-semibold text-xs px-6 py-3 rounded-lg cursor-pointer transition-all uppercase tracking-wider active:scale-95"
                id="save-settings-btn"
              >
                Apply Preferences
              </button>

            </form>
          </div>
        )}

        {/* STATIC PAGES ROUTINGS */}
        {currentView === 'about' && <AboutPage />}
        {currentView === 'contact' && <ContactPage />}
        {currentView === 'privacy' && <PrivacyPage />}
        {currentView === 'terms' && <TermsPage />}
        {currentView === 'dmca' && <DMCAPage />}

      </main>

      {/* FOOTER */}
      <Footer onNavigate={navigateTo} />

      {/* AUTHENTICATION PORTAL POPUP */}
      <AuthModal
        isOpen={isAuthOpen}
        initialMode={authMode}
        onClose={() => setIsAuthOpen(false)}
        onSuccess={handleUserSessionChange}
      />

      {/* DOWNLOAD PROGRESS SIMULATOR DIALOG */}
      {downloadMovie && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-fade-in">
          <div className="w-full max-w-sm glass-morphism rounded-2xl border border-white/10 p-6 space-y-4 text-center">
            <h3 className="text-sm font-bold font-display text-white">Downloading Offline Media</h3>
            <p className="text-xs text-neon-blue font-mono truncate">{downloadMovie.title}</p>
            
            {/* Progress percent tracker */}
            <div className="w-full bg-white/10 h-2.5 rounded-full overflow-hidden relative">
              <div className="bg-neon-blue h-full transition-all duration-300" style={{ width: `${downloadProgress}%` }} />
            </div>

            <div className="flex items-center justify-between text-[10px] font-mono text-gray-400">
              <span>{downloadProgress}% Completed</span>
              <span>{downloadSpeed}</span>
            </div>

            <p className="text-[9px] text-gray-500 uppercase tracking-widest font-mono">
              Do not close window or clear site cookies
            </p>
          </div>
        </div>
      )}

    </div>
  );
}
