export interface CastMember {
  name: string;
  role: string;
  avatar: string;
}

export interface Episode {
  id: string;
  title: string;
  duration: string;
  thumbnail: string;
}

export interface Movie {
  id: string;
  title: string;
  poster: string;
  banner: string;
  rating: number; // Out of 10
  imdbRating: string;
  year: number;
  duration: string;
  country: string;
  badges: ('HD' | '4K' | 'SUB' | 'DUB')[];
  genre: string[];
  category: 'Movie' | 'TV Series' | 'Anime';
  description: string;
  trailer: string; // Video trailer URL
  videoUrl: string; // Video player stream URL (high quality stock looping video)
  cast: CastMember[];
  director: string;
  language: string;
  releaseDate: string;
  subtitles: string[];
  episodes?: Episode[];
}

export interface UserProfile {
  uid: string;
  email: string;
  displayName: string;
  photoURL: string;
  bio?: string;
  language: string;
  notificationsEnabled: boolean;
  twoFactorEnabled?: boolean;
}

export interface UserSession {
  user: UserProfile | null;
  favorites: string[]; // movie IDs
  watchHistory: {
    movieId: string;
    watchedAt: string; // ISO string
  }[];
  continueWatching: {
    movieId: string;
    episodeId?: string;
    progress: number; // percentage (0 - 100)
    time: number; // seconds
    updatedAt: string;
  }[];
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  time: string;
  read: boolean;
  type: 'release' | 'system' | 'account';
}

export interface Review {
  id: string;
  userName: string;
  userAvatar: string;
  rating: number;
  comment: string;
  date: string;
}
