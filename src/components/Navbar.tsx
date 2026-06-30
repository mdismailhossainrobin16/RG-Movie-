import React, { useState, useEffect, useRef } from 'react';
import { Search, Bell, Menu, X, User, Heart, Clock, Settings, LogOut, ChevronRight, Play, Film, BookOpen, AlertCircle } from 'lucide-react';
import { Movie, UserProfile, Notification } from '../types';
import { db } from '../services/db';
import { MOVIES_DATA } from '../data/movies';

interface NavbarProps {
  currentUser: UserProfile | null;
  onNavigate: (view: string, extraData?: any) => void;
  onOpenAuth: (mode: 'login' | 'register') => void;
  onLogout: () => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
}

export default function Navbar({ currentUser, onNavigate, onOpenAuth, onLogout, searchQuery, setSearchQuery }: NavbarProps) {
  const [searchResults, setSearchResults] = useState<Movie[]>([]);
  const [showSearchDropdown, setShowSearchDropdown] = useState(false);
  const [showNotifDropdown, setShowNotifDropdown] = useState(false);
  const [showProfileDropdown, setShowProfileDropdown] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [notifications, setNotifications] = useState<Notification[]>([]);
  
  const searchRef = useRef<HTMLDivElement>(null);
  const notifRef = useRef<HTMLDivElement>(null);
  const profileRef = useRef<HTMLDivElement>(null);

  // Load and subscribe to notifications
  useEffect(() => {
    if (currentUser) {
      setNotifications(db.getNotifications());
    } else {
      setNotifications([]);
    }
  }, [currentUser]);

  // Reset live results when search query is cleared
  useEffect(() => {
    if (!searchQuery) {
      setSearchResults([]);
      setShowSearchDropdown(false);
    }
  }, [searchQuery]);

  // Click outside to close dropdowns
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setShowSearchDropdown(false);
      }
      if (notifRef.current && !notifRef.current.contains(event.target as Node)) {
        setShowNotifDropdown(false);
      }
      if (profileRef.current && !profileRef.current.contains(event.target as Node)) {
        setShowProfileDropdown(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Handle Search Input Change
  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const q = e.target.value;
    setSearchQuery(q);
    if (q.trim().length > 0) {
      const filtered = MOVIES_DATA.filter(movie =>
        movie.title.toLowerCase().includes(q.toLowerCase()) ||
        movie.genre.some(g => g.toLowerCase().includes(q.toLowerCase())) ||
        movie.category.toLowerCase().includes(q.toLowerCase())
      );
      setSearchResults(filtered);
      setShowSearchDropdown(true);
    } else {
      setSearchResults([]);
      setShowSearchDropdown(false);
    }
  };

  // On trigger search form submit
  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      onNavigate('search', { query: searchQuery });
      setShowSearchDropdown(false);
      setMobileMenuOpen(false);
    }
  };

  const handleSelectResult = (movie: Movie) => {
    onNavigate('details', { movieId: movie.id });
    setSearchQuery('');
    setShowSearchDropdown(false);
  };

  const markAsRead = (notifId: string) => {
    const updated = db.markNotificationRead(notifId);
    setNotifications(updated);
  };

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <header className="sticky top-0 z-50 w-full glass-morphism border-b border-white/5 px-4 md:px-8 py-3">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        
        {/* LOGO */}
        <div 
          onClick={() => onNavigate('home')} 
          className="flex items-center space-x-2 cursor-pointer group"
          id="navbar-logo"
        >
          <div className="w-10 h-10 rounded-lg bg-linear-to-tr from-cyan-500 to-blue-600 flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform duration-300">
            <Film className="w-6 h-6 text-white" />
          </div>
          <div>
            <span className="text-xl font-bold tracking-wider text-white font-display group-hover:text-neon-blue transition-colors">
              RG<span className="text-neon-blue">MOVIES</span>
            </span>
            <span className="hidden sm:block text-[9px] text-gray-400 font-mono tracking-widest uppercase">Premium Hub</span>
          </div>
        </div>

        {/* NAVIGATION LINKS (DESKTOP) */}
        <nav className="hidden lg:flex items-center space-x-6 text-sm font-medium text-gray-300">
          <button 
            onClick={() => onNavigate('home')} 
            className="hover:text-neon-blue transition-colors cursor-pointer"
            id="nav-home-btn"
          >
            Home
          </button>
          <button 
            onClick={() => onNavigate('category', { category: 'Movie' })} 
            className="hover:text-neon-blue transition-colors cursor-pointer"
            id="nav-movies-btn"
          >
            Movies
          </button>
          <button 
            onClick={() => onNavigate('category', { category: 'TV Series' })} 
            className="hover:text-neon-blue transition-colors cursor-pointer"
            id="nav-tv-btn"
          >
            TV Series
          </button>
          <button 
            onClick={() => onNavigate('category', { category: 'Anime' })} 
            className="hover:text-neon-blue transition-colors cursor-pointer"
            id="nav-anime-btn"
          >
            Anime
          </button>
          <button 
            onClick={() => onNavigate('favorites')} 
            className="hover:text-neon-blue transition-colors cursor-pointer flex items-center gap-1"
            id="nav-favorites-btn"
          >
            Favorites
          </button>
        </nav>

        {/* SEARCH BAR (DESKTOP) */}
        <div ref={searchRef} className="hidden md:block relative w-64 lg:w-80">
          <form onSubmit={handleSearchSubmit}>
            <div className="relative">
              <input
                type="text"
                placeholder="Search movies, genres..."
                value={searchQuery}
                onChange={handleSearchChange}
                onFocus={() => searchQuery && setShowSearchDropdown(true)}
                className="w-full text-xs py-2 pl-9 pr-4 rounded-full glass-input text-gray-200"
                id="desktop-search-input"
              />
              <Search className="absolute left-3 top-2.5 w-4 h-4 text-gray-400" />
            </div>
          </form>

          {/* Autocomplete Results Dropdown */}
          {showSearchDropdown && (
            <div className="absolute top-12 left-0 w-full glass-morphism rounded-xl border border-white/10 overflow-hidden shadow-2xl p-2 max-h-96 overflow-y-auto">
              <div className="text-[10px] text-gray-400 font-mono px-3 py-1 uppercase tracking-widest border-b border-white/5 mb-2">
                Live Results
              </div>
              {searchResults.length === 0 ? (
                <div className="text-xs text-gray-400 py-3 text-center">No movies found matching "{searchQuery}"</div>
              ) : (
                searchResults.map(movie => (
                  <div
                    key={movie.id}
                    onClick={() => handleSelectResult(movie)}
                    className="flex items-center space-x-3 p-2 hover:bg-white/5 rounded-lg cursor-pointer transition-colors"
                  >
                    <img src={movie.poster} alt={movie.title} className="w-9 h-12 object-cover rounded-md" />
                    <div className="flex-1 min-w-0">
                      <h4 className="text-xs font-semibold text-white truncate">{movie.title}</h4>
                      <p className="text-[10px] text-gray-400 truncate">{movie.genre.join(', ')} • {movie.year}</p>
                    </div>
                    <div className="text-xs font-mono text-neon-blue">★ {movie.rating}</div>
                  </div>
                ))
              )}
            </div>
          )}
        </div>

        {/* CONTROLS & AUTH */}
        <div className="flex items-center space-x-4">
          
          {/* SEARCH (MOBILE ICON) */}
          <button 
            onClick={() => onNavigate('search', { query: '' })} 
            className="md:hidden p-2 text-gray-300 hover:text-neon-blue transition-colors"
            id="mobile-search-trigger"
          >
            <Search className="w-5 h-5" />
          </button>

          {currentUser ? (
            <>
              {/* NOTIFICATION BELL */}
              <div ref={notifRef} className="relative">
                <button
                  onClick={() => setShowNotifDropdown(!showNotifDropdown)}
                  className="relative p-2 rounded-full hover:bg-white/5 text-gray-300 hover:text-neon-blue transition-colors cursor-pointer"
                  id="notif-bell-btn"
                >
                  <Bell className="w-5 h-5" />
                  {unreadCount > 0 && (
                    <span className="absolute top-1 right-1 w-4 h-4 rounded-full bg-red-500 text-[9px] text-white flex items-center justify-center font-bold font-mono">
                      {unreadCount}
                    </span>
                  )}
                </button>

                {showNotifDropdown && (
                  <div className="absolute right-0 top-12 w-80 glass-morphism rounded-2xl border border-white/10 overflow-hidden shadow-2xl z-50">
                    <div className="flex items-center justify-between px-4 py-3 border-b border-white/5 bg-black/40">
                      <h3 className="font-semibold text-sm text-white">Notifications</h3>
                      {unreadCount > 0 && <span className="text-[10px] font-mono bg-neon-blue/20 text-neon-blue px-2 py-0.5 rounded-full">{unreadCount} New</span>}
                    </div>
                    <div className="divide-y divide-white/5 max-h-80 overflow-y-auto">
                      {notifications.length === 0 ? (
                        <div className="py-8 text-center text-xs text-gray-400">All caught up! No notifications.</div>
                      ) : (
                        notifications.map(notif => (
                          <div
                            key={notif.id}
                            onClick={() => {
                              markAsRead(notif.id);
                              setShowNotifDropdown(false);
                            }}
                            className={`p-3 text-left transition-colors cursor-pointer hover:bg-white/5 ${!notif.read ? 'bg-white/[0.02]' : ''}`}
                          >
                            <div className="flex items-start justify-between gap-2">
                              <h4 className="text-xs font-semibold text-gray-100 flex items-center gap-1.5">
                                {!notif.read && <span className="w-1.5 h-1.5 rounded-full bg-neon-blue flex-shrink-0 animate-pulse" />}
                                {notif.title}
                              </h4>
                              <span className="text-[9px] text-gray-500 font-mono whitespace-nowrap">{notif.time}</span>
                            </div>
                            <p className="text-[11px] text-gray-400 mt-1 line-clamp-2 leading-relaxed">{notif.message}</p>
                          </div>
                        ))
                      )}
                    </div>
                  </div>
                )}
              </div>

              {/* USER PROFILE DRIVER */}
              <div ref={profileRef} className="relative">
                <button
                  onClick={() => setShowProfileDropdown(!showProfileDropdown)}
                  className="flex items-center space-x-2 p-1 rounded-full hover:bg-white/5 border border-white/5 transition-colors cursor-pointer"
                  id="profile-dropdown-btn"
                >
                  <img
                    src={currentUser.photoURL}
                    alt={currentUser.displayName}
                    className="w-8 h-8 rounded-full object-cover border border-neon-blue/25"
                  />
                  <span className="hidden md:block text-xs font-medium text-gray-300 max-w-24 truncate">
                    {currentUser.displayName}
                  </span>
                </button>

                {showProfileDropdown && (
                  <div className="absolute right-0 top-12 w-56 glass-morphism rounded-2xl border border-white/10 overflow-hidden shadow-2xl z-50">
                    <div className="px-4 py-3 border-b border-white/5 bg-black/20 text-left">
                      <p className="text-xs font-semibold text-white truncate">{currentUser.displayName}</p>
                      <p className="text-[10px] text-gray-400 truncate">{currentUser.email}</p>
                    </div>
                    <div className="p-1.5 text-left">
                      <button
                        onClick={() => { onNavigate('profile'); setShowProfileDropdown(false); }}
                        className="w-full flex items-center space-x-2 px-3 py-2 text-xs text-gray-300 hover:text-white hover:bg-white/5 rounded-lg transition-colors cursor-pointer"
                      >
                        <User className="w-4 h-4 text-gray-400" />
                        <span>My Profile</span>
                      </button>
                      <button
                        onClick={() => { onNavigate('favorites'); setShowProfileDropdown(false); }}
                        className="w-full flex items-center space-x-2 px-3 py-2 text-xs text-gray-300 hover:text-white hover:bg-white/5 rounded-lg transition-colors cursor-pointer"
                      >
                        <Heart className="w-4 h-4 text-gray-400" />
                        <span>My Favorites</span>
                      </button>
                      <button
                        onClick={() => { onNavigate('history'); setShowProfileDropdown(false); }}
                        className="w-full flex items-center space-x-2 px-3 py-2 text-xs text-gray-300 hover:text-white hover:bg-white/5 rounded-lg transition-colors cursor-pointer"
                      >
                        <Clock className="w-4 h-4 text-gray-400" />
                        <span>Watch History</span>
                      </button>
                      <button
                        onClick={() => { onNavigate('settings'); setShowProfileDropdown(false); }}
                        className="w-full flex items-center space-x-2 px-3 py-2 text-xs text-gray-300 hover:text-white hover:bg-white/5 rounded-lg transition-colors cursor-pointer"
                      >
                        <Settings className="w-4 h-4 text-gray-400" />
                        <span>Account Settings</span>
                      </button>
                    </div>
                    <div className="p-1.5 border-t border-white/5">
                      <button
                        onClick={() => { onLogout(); setShowProfileDropdown(false); }}
                        className="w-full flex items-center space-x-2 px-3 py-2 text-xs text-red-400 hover:text-red-300 hover:bg-red-500/10 rounded-lg transition-colors cursor-pointer text-left"
                      >
                        <LogOut className="w-4 h-4" />
                        <span>Logout</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </>
          ) : (
            <div className="flex items-center space-x-2">
              <button
                onClick={() => onOpenAuth('login')}
                className="hidden sm:block text-xs font-semibold px-4 py-2 text-gray-300 hover:text-white transition-colors cursor-pointer"
                id="login-btn-top"
              >
                Log In
              </button>
              <button
                onClick={() => onOpenAuth('register')}
                className="text-xs font-semibold bg-linear-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white px-4 py-2 rounded-full transition-all duration-300 shadow-md shadow-cyan-500/10 hover:shadow-cyan-500/25 active:scale-95 cursor-pointer"
                id="register-btn-top"
              >
                Register
              </button>
            </div>
          )}

          {/* MOBILE MENU ICON */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 text-gray-300 hover:text-neon-blue transition-colors cursor-pointer"
            id="mobile-hamburger-btn"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>

        </div>
      </div>

      {/* MOBILE DRAWER */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed top-[69px] left-0 w-full h-[calc(100vh-69px)] glass-morphism-heavy z-40 flex flex-col p-6 animate-fade-in">
          {/* Mobile Search */}
          <form onSubmit={handleSearchSubmit} className="mb-6">
            <div className="relative">
              <input
                type="text"
                placeholder="Search movies, TV shows, anime..."
                value={searchQuery}
                onChange={handleSearchChange}
                className="w-full text-sm py-2.5 pl-10 pr-4 rounded-xl glass-input text-gray-100"
                id="mobile-search-input-field"
              />
              <Search className="absolute left-3.5 top-3 w-4 h-4 text-gray-400" />
            </div>
          </form>

          {/* Menu Links */}
          <div className="flex flex-col space-y-5 text-lg font-medium text-left">
            <button
              onClick={() => { onNavigate('home'); setMobileMenuOpen(false); }}
              className="flex items-center justify-between text-gray-200 hover:text-neon-blue transition-colors border-b border-white/5 pb-2"
            >
              <span>Home Feed</span>
              <ChevronRight className="w-5 h-5 text-gray-500" />
            </button>
            <button
              onClick={() => { onNavigate('category', { category: 'Movie' }); setMobileMenuOpen(false); }}
              className="flex items-center justify-between text-gray-200 hover:text-neon-blue transition-colors border-b border-white/5 pb-2"
            >
              <span>Movies</span>
              <ChevronRight className="w-5 h-5 text-gray-500" />
            </button>
            <button
              onClick={() => { onNavigate('category', { category: 'TV Series' }); setMobileMenuOpen(false); }}
              className="flex items-center justify-between text-gray-200 hover:text-neon-blue transition-colors border-b border-white/5 pb-2"
            >
              <span>TV Series</span>
              <ChevronRight className="w-5 h-5 text-gray-500" />
            </button>
            <button
              onClick={() => { onNavigate('category', { category: 'Anime' }); setMobileMenuOpen(false); }}
              className="flex items-center justify-between text-gray-200 hover:text-neon-blue transition-colors border-b border-white/5 pb-2"
            >
              <span>Anime Series</span>
              <ChevronRight className="w-5 h-5 text-gray-500" />
            </button>
            <button
              onClick={() => { onNavigate('favorites'); setMobileMenuOpen(false); }}
              className="flex items-center justify-between text-gray-200 hover:text-neon-blue transition-colors border-b border-white/5 pb-2"
            >
              <span>Favorites & Watch Later</span>
              <ChevronRight className="w-5 h-5 text-gray-500" />
            </button>
          </div>

          {/* User profile controls inside mobile menu */}
          <div className="mt-auto">
            {currentUser ? (
              <div className="flex flex-col gap-3">
                <div 
                  onClick={() => { onNavigate('profile'); setMobileMenuOpen(false); }} 
                  className="flex items-center gap-3 p-3 bg-white/5 rounded-xl border border-white/5 cursor-pointer"
                >
                  <img src={currentUser.photoURL} alt={currentUser.displayName} className="w-10 h-10 rounded-full" />
                  <div className="text-left">
                    <p className="text-sm font-semibold text-white">{currentUser.displayName}</p>
                    <p className="text-xs text-gray-400">View Profile</p>
                  </div>
                </div>
                <button
                  onClick={() => { onLogout(); setMobileMenuOpen(false); }}
                  className="w-full flex items-center justify-center space-x-2 py-3 bg-red-500/10 hover:bg-red-500/20 text-red-400 rounded-xl transition-colors font-semibold text-sm"
                >
                  <LogOut className="w-4 h-4" />
                  <span>Log Out</span>
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-3 mb-4">
                <button
                  onClick={() => { onOpenAuth('login'); setMobileMenuOpen(false); }}
                  className="py-3 bg-white/5 hover:bg-white/10 rounded-xl text-sm font-semibold text-white transition-colors"
                >
                  Log In
                </button>
                <button
                  onClick={() => { onOpenAuth('register'); setMobileMenuOpen(false); }}
                  className="py-3 bg-linear-to-r from-cyan-500 to-blue-600 rounded-xl text-sm font-semibold text-white transition-colors"
                >
                  Register
                </button>
              </div>
            )}
            <p className="text-center text-[10px] text-gray-500 font-mono mt-4">
              © 2026 RG MOVIES. All Rights Reserved.
            </p>
          </div>
        </div>
      )}

    </header>
  );
}
