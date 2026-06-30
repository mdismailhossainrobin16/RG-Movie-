import React, { useState, useEffect, useRef } from 'react';
import { Play, Pause, Volume2, VolumeX, Maximize2, Minimize2, Tv, Layout, Subtitles, Settings, ChevronLeft, SkipForward, Clock, ToggleLeft, ToggleRight, Loader } from 'lucide-react';
import { Movie, Episode } from '../types';
import { db } from '../services/db';

interface VideoPlayerProps {
  movie: Movie;
  onNavigate: (view: string, extraData?: any) => void;
}

export default function VideoPlayer({ movie, onNavigate }: VideoPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.8);
  const [isMuted, setIsMuted] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [isTheaterMode, setIsTheaterMode] = useState(false);
  const [isPiP, setIsPiP] = useState(false);
  const [selectedSubtitle, setSelectedSubtitle] = useState('English');
  const [selectedQuality, setSelectedQuality] = useState('1080p');
  const [autoNext, setAutoNext] = useState(true);
  const [isLoading, setIsLoading] = useState(true);
  
  // Episode states if TV/Anime
  const hasEpisodes = movie.category === 'TV Series' || movie.category === 'Anime';
  const [currentEpisode, setCurrentEpisode] = useState<Episode | null>(null);

  // Dropdown toggles
  const [showSubtitlesMenu, setShowSubtitlesMenu] = useState(false);
  const [showQualityMenu, setShowQualityMenu] = useState(false);
  const [showControls, setShowControls] = useState(true);

  const videoRef = useRef<HTMLVideoElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const controlsTimeoutRef = useRef<number | null>(null);

  // Initialize episode on mount or movie change
  useEffect(() => {
    if (hasEpisodes && movie.episodes && movie.episodes.length > 0) {
      const cws = db.getContinueWatching();
      const existing = cws.find(c => c.movieId === movie.id);
      if (existing && existing.episodeId) {
        const ep = movie.episodes.find(e => e.id === existing.episodeId);
        if (ep) {
          setCurrentEpisode(ep);
          return;
        }
      }
      setCurrentEpisode(movie.episodes[0]);
    } else {
      setCurrentEpisode(null);
    }
  }, [movie, hasEpisodes]);

  // Load and play the video
  useEffect(() => {
    if (!videoRef.current) return;
    
    // Reset loading state and video element source
    setIsLoading(true);
    videoRef.current.load();

    const cws = db.getContinueWatching();
    const existing = cws.find(c => c.movieId === movie.id && (!currentEpisode || c.episodeId === currentEpisode.id));
    if (existing) {
      videoRef.current.currentTime = existing.time;
      setCurrentTime(existing.time);
    } else {
      videoRef.current.currentTime = 0;
      setCurrentTime(0);
    }

    db.addToHistory(movie.id);

    // Attempt to play the video as the user expects it to play immediately
    const startPlayback = async () => {
      try {
        if (videoRef.current) {
          await videoRef.current.play();
          setIsPlaying(true);
        }
      } catch (err) {
        console.warn("Auto-playback was prevented or failed:", err);
        setIsPlaying(false);
      } finally {
        setIsLoading(false);
      }
    };

    // Small delay to make sure source has loaded
    const playTimeout = setTimeout(() => {
      startPlayback();
    }, 100);

    return () => {
      clearTimeout(playTimeout);
    };
  }, [movie.id, currentEpisode?.id]);

  // Handle Controls Visibility timeout
  const handleMouseMove = () => {
    setShowControls(true);
    if (controlsTimeoutRef.current) {
      window.clearTimeout(controlsTimeoutRef.current);
    }
    controlsTimeoutRef.current = window.setTimeout(() => {
      if (isPlaying) setShowControls(false);
    }, 3500) as any;
  };

  useEffect(() => {
    return () => {
      if (controlsTimeoutRef.current) window.clearTimeout(controlsTimeoutRef.current);
    };
  }, [isPlaying]);

  // Video Actions
  const togglePlay = () => {
    if (!videoRef.current) return;
    if (isPlaying) {
      videoRef.current.pause();
      setIsPlaying(false);
    } else {
      videoRef.current.play().catch(() => {});
      setIsPlaying(true);
    }
  };

  const handleTimeUpdate = () => {
    if (!videoRef.current) return;
    const curr = videoRef.current.currentTime;
    setCurrentTime(curr);
    
    // Save progress to database continue watching
    const prog = duration > 0 ? (curr / duration) * 100 : 0;
    if (prog > 1 && prog < 98) {
      db.updateContinueWatching(movie.id, currentEpisode?.id, curr, prog);
    } else if (prog >= 98) {
      // Completed, remove continue watching but keep history
      db.removeContinueWatching(movie.id);
    }
  };

  const handleLoadedMetadata = () => {
    if (!videoRef.current) return;
    setDuration(videoRef.current.duration);
    setIsLoading(false);
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!videoRef.current) return;
    const time = parseFloat(e.target.value);
    videoRef.current.currentTime = time;
    setCurrentTime(time);
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseFloat(e.target.value);
    setVolume(val);
    if (videoRef.current) {
      videoRef.current.volume = val;
      videoRef.current.muted = val === 0;
    }
    setIsMuted(val === 0);
  };

  const toggleMute = () => {
    if (!videoRef.current) return;
    const nextMute = !isMuted;
    setIsMuted(nextMute);
    videoRef.current.muted = nextMute;
    if (!nextMute && volume === 0) {
      setVolume(0.5);
      videoRef.current.volume = 0.5;
    }
  };

  const toggleFullscreen = () => {
    if (!containerRef.current) return;
    if (!document.fullscreenElement) {
      containerRef.current.requestFullscreen().catch(() => {});
    } else {
      document.exitFullscreen().catch(() => {});
    }
  };

  const togglePictureInPicture = async () => {
    if (!videoRef.current) return;
    try {
      if (document.pictureInPictureElement) {
        await document.exitPictureInPicture();
        setIsPiP(false);
      } else {
        await videoRef.current.requestPictureInPicture();
        setIsPiP(true);
      }
    } catch (e) {
      console.warn("PiP not supported or failed", e);
    }
  };

  // Skip Episode or Auto Next Handler
  const playNextEpisode = () => {
    if (!hasEpisodes || !movie.episodes) return;
    const currIdx = movie.episodes.findIndex(e => e.id === currentEpisode?.id);
    if (currIdx !== -1 && currIdx < movie.episodes.length - 1) {
      const nextEp = movie.episodes[currIdx + 1];
      setCurrentEpisode(nextEp);
      setIsLoading(true);
      setCurrentTime(0);
      setIsPlaying(false);
      
      // Toast notification simulation
      db.addNotification(
        'Up Next Starting 🎬',
        `Now streaming ${movie.title} - ${nextEp.title}`,
        'release'
      );
      
      setTimeout(() => {
        if (videoRef.current) {
          videoRef.current.currentTime = 0;
          videoRef.current.play().then(() => {
            setIsPlaying(true);
            setIsLoading(false);
          }).catch(() => {
            setIsPlaying(false);
            setIsLoading(false);
          });
        }
      }, 500);
    }
  };

  const handleVideoEnded = () => {
    setIsPlaying(false);
    if (autoNext && hasEpisodes) {
      playNextEpisode();
    }
  };

  const formatTime = (timeInSecs: number) => {
    if (isNaN(timeInSecs)) return '0:00';
    const hrs = Math.floor(timeInSecs / 3600);
    const mins = Math.floor((timeInSecs % 3600) / 60);
    const secs = Math.floor(timeInSecs % 60);

    const formattedSecs = secs < 10 ? `0${secs}` : secs;

    if (hrs > 0) {
      const formattedMins = mins < 10 ? `0${mins}` : mins;
      return `${hrs}:${formattedMins}:${formattedSecs}`;
    }
    return `${mins}:${formattedSecs}`;
  };

  return (
    <div className={`w-full max-w-7xl mx-auto px-4 md:px-8 py-4 ${isTheaterMode ? 'max-w-none px-0 py-0' : ''}`}>
      
      {/* Back to Details trigger */}
      {!isTheaterMode && (
        <button
          onClick={() => onNavigate('details', { movieId: movie.id })}
          className="flex items-center space-x-2 text-xs font-semibold text-gray-400 hover:text-white transition-colors mb-4 cursor-pointer"
          id="back-to-details-btn"
        >
          <ChevronLeft className="w-4 h-4 text-neon-blue" />
          <span>Back to Movie Details</span>
        </button>
      )}

      {/* VIDEO STAGE CONTAINER */}
      <div
        ref={containerRef}
        onMouseMove={handleMouseMove}
        className={`relative w-full aspect-video bg-black rounded-2xl overflow-hidden border border-white/5 shadow-2xl transition-all duration-300 ${
          isTheaterMode ? 'rounded-none border-0 h-[65vh] md:h-[75vh]' : ''
        }`}
        id="video-player-container"
      >
        {/* Actual Video Tag */}
        <video
          ref={videoRef}
          src={movie.videoUrl}
          onTimeUpdate={handleTimeUpdate}
          onLoadedMetadata={handleLoadedMetadata}
          onEnded={handleVideoEnded}
          onClick={togglePlay}
          onWaiting={() => setIsLoading(true)}
          onPlaying={() => {
            setIsLoading(false);
            setIsPlaying(true);
          }}
          onCanPlay={() => setIsLoading(false)}
          onLoadedData={() => setIsLoading(false)}
          onSeeking={() => setIsLoading(true)}
          onSeeked={() => setIsLoading(false)}
          className="w-full h-full object-cover"
          playsInline
          preload="auto"
        />

        {/* LOADING INDICATOR Overlay */}
        {isLoading && (
          <div className="absolute inset-0 bg-black/60 flex flex-col items-center justify-center z-30 pointer-events-none">
            <Loader className="w-10 h-10 text-neon-blue animate-spin" />
            <p className="text-xs text-gray-400 font-mono mt-3 uppercase tracking-wider animate-pulse">
              Buffering stream...
            </p>
          </div>
        )}

        {/* CUSTOM STREAM CONTROLS LAYER */}
        <div
          className={`absolute inset-0 bg-linear-to-t from-black/90 via-black/15 to-black/40 z-20 flex flex-col justify-between p-4 transition-all duration-500 ${
            showControls ? 'opacity-100' : 'opacity-0 pointer-events-none'
          }`}
        >
          {/* TOP INFO ROW */}
          <div className="flex items-start justify-between">
            <div className="text-left">
              <span className="text-[9px] font-mono font-bold uppercase text-neon-blue bg-neon-blue/10 px-2 py-0.5 rounded-sm border border-neon-blue/20">
                {selectedQuality} Quality
              </span>
              <h2 className="text-sm md:text-base font-bold text-white mt-1.5 font-display">
                {movie.title} {hasEpisodes && currentEpisode ? ` - ${currentEpisode.title}` : ''}
              </h2>
            </div>

            {/* THEATER MODE/CLOSE */}
            <div className="flex items-center space-x-2">
              <button
                onClick={() => setIsTheaterMode(!isTheaterMode)}
                className={`p-2 rounded-lg transition-colors cursor-pointer ${isTheaterMode ? 'text-neon-blue bg-white/10' : 'text-gray-300 hover:bg-white/5'}`}
                title="Theater Mode"
              >
                <Tv className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* LARGE PLAY/PAUSE CENTER BUTTON (only shows when paused and controls active) */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
            <button
              onClick={togglePlay}
              className="w-14 h-14 rounded-full bg-linear-to-tr from-cyan-500/90 to-blue-600/90 hover:scale-110 text-white flex items-center justify-center shadow-lg hover:shadow-cyan-500/20 active:scale-95 transition-all duration-300 cursor-pointer"
            >
              {isPlaying ? <Pause className="w-6 h-6 fill-white" /> : <Play className="w-6 h-6 fill-white ml-0.5" />}
            </button>
          </div>

          {/* BOTTOM CONTROLS PANEL */}
          <div className="space-y-3">
            {/* PROGRESS TRACKER */}
            <div className="flex items-center space-x-3">
              <span className="text-[10px] font-mono text-gray-400">{formatTime(currentTime)}</span>
              <input
                type="range"
                min={0}
                max={duration || 100}
                value={currentTime}
                onChange={handleSeek}
                className="flex-1 accent-neon-blue cursor-pointer"
              />
              <span className="text-[10px] font-mono text-gray-400">{formatTime(duration)}</span>
            </div>

            {/* CONTROLS ROW */}
            <div className="flex items-center justify-between">
              
              {/* Left Controls */}
              <div className="flex items-center space-x-4">
                <button onClick={togglePlay} className="text-white hover:text-neon-blue transition-colors cursor-pointer">
                  {isPlaying ? <Pause className="w-5 h-5 fill-white" /> : <Play className="w-5 h-5 fill-white" />}
                </button>

                {hasEpisodes && (
                  <button onClick={playNextEpisode} className="text-white hover:text-neon-blue transition-colors cursor-pointer" title="Next Episode">
                    <SkipForward className="w-4 h-4" />
                  </button>
                )}

                {/* Volume slider */}
                <div className="flex items-center space-x-1.5 group">
                  <button onClick={toggleMute} className="text-white hover:text-neon-blue transition-colors cursor-pointer">
                    {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                  </button>
                  <input
                    type="range"
                    min={0}
                    max={1}
                    step={0.05}
                    value={isMuted ? 0 : volume}
                    onChange={handleVolumeChange}
                    className="w-16 accent-neon-blue opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  />
                </div>
              </div>

              {/* Right Controls */}
              <div className="flex items-center space-x-3.5 relative">
                
                {/* Auto Next Option */}
                {hasEpisodes && (
                  <button
                    onClick={() => setAutoNext(!autoNext)}
                    className="flex items-center space-x-1.5 text-[10px] font-mono font-semibold text-gray-300 hover:text-white transition-colors"
                  >
                    <span>AUTO NEXT</span>
                    {autoNext ? <ToggleRight className="w-6 h-6 text-neon-blue" /> : <ToggleLeft className="w-6 h-6 text-gray-500" />}
                  </button>
                )}

                {/* Subtitle toggle */}
                <div className="relative">
                  <button
                    onClick={() => {
                      setShowSubtitlesMenu(!showSubtitlesMenu);
                      setShowQualityMenu(false);
                    }}
                    className="flex items-center space-x-1 text-gray-300 hover:text-neon-blue text-[10px] font-mono font-semibold cursor-pointer"
                  >
                    <Subtitles className="w-4 h-4" />
                    <span className="hidden sm:inline">CC</span>
                  </button>

                  {showSubtitlesMenu && (
                    <div className="absolute bottom-8 right-0 w-32 glass-morphism rounded-xl border border-white/10 p-1.5 z-40 text-left">
                      <div className="text-[9px] font-mono text-gray-400 px-2 py-1 uppercase tracking-widest border-b border-white/5 mb-1">Subtitles</div>
                      <button
                        onClick={() => { setSelectedSubtitle('None'); setShowSubtitlesMenu(false); }}
                        className={`w-full text-left text-[11px] px-2 py-1 rounded-md transition-colors ${selectedSubtitle === 'None' ? 'text-neon-blue bg-white/5' : 'text-gray-300 hover:bg-white/5'}`}
                      >
                        None
                      </button>
                      {movie.subtitles.map(sub => (
                        <button
                          key={sub}
                          onClick={() => { setSelectedSubtitle(sub); setShowSubtitlesMenu(false); }}
                          className={`w-full text-left text-[11px] px-2 py-1 rounded-md transition-colors ${selectedSubtitle === sub ? 'text-neon-blue bg-white/5' : 'text-gray-300 hover:bg-white/5'}`}
                        >
                          {sub}
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                {/* Quality selection */}
                <div className="relative">
                  <button
                    onClick={() => {
                      setShowQualityMenu(!showQualityMenu);
                      setShowSubtitlesMenu(false);
                    }}
                    className="flex items-center space-x-1 text-gray-300 hover:text-neon-blue text-[10px] font-mono font-semibold cursor-pointer"
                  >
                    <Settings className="w-4 h-4" />
                    <span className="hidden sm:inline">{selectedQuality}</span>
                  </button>

                  {showQualityMenu && (
                    <div className="absolute bottom-8 right-0 w-32 glass-morphism rounded-xl border border-white/10 p-1.5 z-40 text-left">
                      <div className="text-[9px] font-mono text-gray-400 px-2 py-1 uppercase tracking-widest border-b border-white/5 mb-1">Stream Resolution</div>
                      {['360p', '480p', '720p', '1080p', '4K'].map(q => (
                        <button
                          key={q}
                          onClick={() => { setSelectedQuality(q); setShowQualityMenu(false); }}
                          className={`w-full text-left text-[11px] px-2 py-1 rounded-md transition-colors ${selectedQuality === q ? 'text-neon-blue bg-white/5' : 'text-gray-300 hover:bg-white/5'}`}
                        >
                          {q} {q === '4K' ? '🔥' : ''}
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                {/* PiP */}
                <button onClick={togglePictureInPicture} className="text-gray-300 hover:text-neon-blue transition-colors cursor-pointer" title="Picture in Picture">
                  <Layout className="w-4 h-4" />
                </button>

                {/* Fullscreen */}
                <button onClick={toggleFullscreen} className="text-gray-300 hover:text-neon-blue transition-colors cursor-pointer" title="Fullscreen">
                  <Maximize2 className="w-4 h-4" />
                </button>

              </div>

            </div>
          </div>

        </div>
      </div>

      {/* EPISODES LIST PANEL (IF TV OR ANIME) */}
      {hasEpisodes && movie.episodes && !isTheaterMode && (
        <div className="mt-8 text-left">
          <div className="flex items-center justify-between border-b border-white/5 pb-3 mb-4">
            <h3 className="text-lg font-bold font-display text-white">Episodes Selection</h3>
            <span className="text-xs font-mono text-gray-400">{movie.episodes.length} Episodes available</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {movie.episodes.map((ep) => {
              const isActive = currentEpisode?.id === ep.id;
              return (
                <div
                  key={ep.id}
                  onClick={() => {
                    setCurrentEpisode(ep);
                  }}
                  className={`flex items-center space-x-3 p-3.5 rounded-xl border cursor-pointer transition-all duration-300 ${
                    isActive
                      ? 'border-neon-blue bg-neon-blue/10 shadow-[0_0_15px_rgba(0,229,255,0.1)]'
                      : 'border-white/5 bg-bg-card hover:border-white/10 hover:bg-white/5'
                  }`}
                  id={`ep-select-${ep.id}`}
                >
                  <img src={ep.thumbnail} alt={ep.title} className="w-16 h-10 object-cover rounded-md flex-shrink-0" />
                  <div className="flex-1 min-w-0">
                    <p className={`text-xs font-bold truncate ${isActive ? 'text-neon-blue' : 'text-white'}`}>
                      {ep.title}
                    </p>
                    <p className="text-[10px] text-gray-400 font-mono mt-0.5">{ep.duration} • Streaming ready</p>
                  </div>
                  {isActive && <Play className="w-3.5 h-3.5 text-neon-blue fill-neon-blue" />}
                </div>
              );
            })}
          </div>
        </div>
      )}

    </div>
  );
}
