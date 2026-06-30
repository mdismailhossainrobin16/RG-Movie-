import { UserProfile, UserSession, Notification } from '../types';

// Mock DB initial state
const DEFAULT_NOTIFICATIONS: Notification[] = [
  {
    id: 'n1',
    title: 'New Movie Available!',
    message: 'Neon Horizon: 2099 is now streaming in premium Ultra HD 4K.',
    time: '2 hours ago',
    read: false,
    type: 'release'
  },
  {
    id: 'n2',
    title: 'Anime Alert 🌸',
    message: 'Spirit of the Blade: Ronin Rising Episode 3 is now subbed in English.',
    time: '1 day ago',
    read: false,
    type: 'release'
  },
  {
    id: 'n3',
    title: 'Welcome to RG MOVIES!',
    message: 'Enjoy unlimited movies and TV series with glassmorphic UI.',
    time: '2 days ago',
    read: true,
    type: 'system'
  }
];

export const db = {
  // --- ACCOUNT AUTHENTICATION SIMULATION ---
  getUsers(): any[] {
    const users = localStorage.getItem('rg_movies_users');
    return users ? JSON.parse(users) : [];
  },

  registerUser(email: string, pass: string, name: string): UserProfile {
    if (!email || !pass || !name) {
      throw new Error('Please enter all required fields.');
    }
    if (pass.length < 6) {
      throw new Error('Password must be at least 6 characters long.');
    }
    const users = this.getUsers();
    if (users.find(u => u.email.toLowerCase() === email.toLowerCase())) {
      throw new Error('An account with this email already exists.');
    }

    const newUser: UserProfile = {
      uid: 'u_' + Math.random().toString(36).substr(2, 9),
      email: email,
      displayName: name,
      photoURL: `https://api.dicebear.com/7.x/adventurer/svg?seed=${encodeURIComponent(name)}`,
      bio: 'New premium streamer',
      language: 'English',
      notificationsEnabled: true
    };

    users.push({ ...newUser, password: pass });
    localStorage.setItem('rg_movies_users', JSON.stringify(users));

    // Sign in right away
    this.saveSession(newUser);
    return newUser;
  },

  loginUser(email: string, pass: string): UserProfile {
    const users = this.getUsers();
    const found = users.find(u => u.email.toLowerCase() === email.toLowerCase() && u.password === pass);
    if (!found) {
      throw new Error('Invalid email or password.');
    }

    const profile: UserProfile = {
      uid: found.uid,
      email: found.email,
      displayName: found.displayName,
      photoURL: found.photoURL,
      bio: found.bio || '',
      language: found.language || 'English',
      notificationsEnabled: found.notificationsEnabled !== false
    };

    this.saveSession(profile);
    return profile;
  },

  loginGoogle(): UserProfile {
    // Generate simple Google user
    const googleUser: UserProfile = {
      uid: 'google_' + Math.random().toString(36).substr(2, 9),
      email: 'ska413479@gmail.com',
      displayName: 'Google User',
      photoURL: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=150',
      bio: 'Logged in with Google securely',
      language: 'English',
      notificationsEnabled: true
    };

    // Add to registered list if not exist
    const users = this.getUsers();
    if (!users.find(u => u.email === googleUser.email)) {
      users.push({ ...googleUser, password: 'google_oauth_bypass' });
      localStorage.setItem('rg_movies_users', JSON.stringify(users));
    }

    this.saveSession(googleUser);
    return googleUser;
  },

  resetPassword(email: string): string {
    const users = this.getUsers();
    const found = users.find(u => u.email.toLowerCase() === email.toLowerCase());
    if (!found) {
      throw new Error('No user found with this email address.');
    }
    // Simulate email verification link
    return `A password reset link has been dispatched to ${email}.`;
  },

  logout(): void {
    localStorage.removeItem('rg_movies_session');
  },

  getCurrentSession(): UserProfile | null {
    const sess = localStorage.getItem('rg_movies_session');
    return sess ? JSON.parse(sess) : null;
  },

  saveSession(user: UserProfile): void {
    localStorage.setItem('rg_movies_session', JSON.stringify(user));
  },

  updateProfile(displayName: string, bio: string, photoURL: string): UserProfile {
    const current = this.getCurrentSession();
    if (!current) throw new Error('Not logged in.');

    const users = this.getUsers();
    const idx = users.findIndex(u => u.uid === current.uid);
    if (idx !== -1) {
      users[idx].displayName = displayName;
      users[idx].bio = bio;
      if (photoURL) users[idx].photoURL = photoURL;
      localStorage.setItem('rg_movies_users', JSON.stringify(users));
    }

    current.displayName = displayName;
    current.bio = bio;
    if (photoURL) current.photoURL = photoURL;
    this.saveSession(current);

    return current;
  },

  changePassword(oldPass: string, newPass: string): void {
    const current = this.getCurrentSession();
    if (!current) throw new Error('Not logged in.');

    const users = this.getUsers();
    const idx = users.findIndex(u => u.uid === current.uid);
    if (idx === -1) throw new Error('Account not found.');

    if (users[idx].password !== oldPass) {
      throw new Error('Current password is incorrect.');
    }
    if (newPass.length < 6) {
      throw new Error('New password must be at least 6 characters long.');
    }

    users[idx].password = newPass;
    localStorage.setItem('rg_movies_users', JSON.stringify(users));
  },

  updateSettings(language: string, notificationsEnabled: boolean): UserProfile {
    const current = this.getCurrentSession();
    if (!current) throw new Error('Not logged in.');

    const users = this.getUsers();
    const idx = users.findIndex(u => u.uid === current.uid);
    if (idx !== -1) {
      users[idx].language = language;
      users[idx].notificationsEnabled = notificationsEnabled;
      localStorage.setItem('rg_movies_users', JSON.stringify(users));
    }

    current.language = language;
    current.notificationsEnabled = notificationsEnabled;
    this.saveSession(current);

    return current;
  },

  // --- FAVORITES MANAGEMENT ---
  getFavorites(): string[] {
    const current = this.getCurrentSession();
    if (!current) return [];
    const favs = localStorage.getItem(`rg_movies_favs_${current.uid}`);
    return favs ? JSON.parse(favs) : [];
  },

  toggleFavorite(movieId: string): string[] {
    const current = this.getCurrentSession();
    if (!current) throw new Error('Please log in to manage your favorites.');
    const key = `rg_movies_favs_${current.uid}`;
    let favs = this.getFavorites();
    if (favs.includes(movieId)) {
      favs = favs.filter(id => id !== movieId);
    } else {
      favs.push(movieId);
    }
    localStorage.setItem(key, JSON.stringify(favs));
    return favs;
  },

  // --- WATCH HISTORY MANAGEMENT ---
  getWatchHistory(): { movieId: string; watchedAt: string }[] {
    const current = this.getCurrentSession();
    if (!current) return [];
    const hist = localStorage.getItem(`rg_movies_hist_${current.uid}`);
    return hist ? JSON.parse(hist) : [];
  },

  addToHistory(movieId: string): void {
    const current = this.getCurrentSession();
    if (!current) return;
    const key = `rg_movies_hist_${current.uid}`;
    let hist = this.getWatchHistory();
    // Remove if exists to push to front
    hist = hist.filter(h => h.movieId !== movieId);
    hist.unshift({ movieId, watchedAt: new Date().toISOString() });
    // Keep last 50 entries
    if (hist.length > 50) hist = hist.slice(0, 50);
    localStorage.setItem(key, JSON.stringify(hist));
  },

  clearHistory(): void {
    const current = this.getCurrentSession();
    if (!current) return;
    localStorage.removeItem(`rg_movies_hist_${current.uid}`);
  },

  // --- CONTINUE WATCHING ---
  getContinueWatching(): any[] {
    const current = this.getCurrentSession();
    if (!current) return [];
    const cw = localStorage.getItem(`rg_movies_cw_${current.uid}`);
    return cw ? JSON.parse(cw) : [];
  },

  updateContinueWatching(movieId: string, episodeId: string | undefined, time: number, progress: number): void {
    const current = this.getCurrentSession();
    if (!current) return;
    const key = `rg_movies_cw_${current.uid}`;
    let cw = this.getContinueWatching();
    cw = cw.filter(c => c.movieId !== movieId);
    cw.unshift({
      movieId,
      episodeId,
      time,
      progress,
      updatedAt: new Date().toISOString()
    });
    // Keep top 12 items
    if (cw.length > 12) cw = cw.slice(0, 12);
    localStorage.setItem(key, JSON.stringify(cw));
  },

  removeContinueWatching(movieId: string): void {
    const current = this.getCurrentSession();
    if (!current) return;
    const key = `rg_movies_cw_${current.uid}`;
    let cw = this.getContinueWatching();
    cw = cw.filter(c => c.movieId !== movieId);
    localStorage.setItem(key, JSON.stringify(cw));
  },

  // --- NOTIFICATIONS ---
  getNotifications(): Notification[] {
    const current = this.getCurrentSession();
    if (!current) return [];
    const key = `rg_movies_notifs_${current.uid}`;
    const stored = localStorage.getItem(key);
    if (!stored) {
      localStorage.setItem(key, JSON.stringify(DEFAULT_NOTIFICATIONS));
      return DEFAULT_NOTIFICATIONS;
    }
    return JSON.parse(stored);
  },

  markNotificationRead(id: string): Notification[] {
    const current = this.getCurrentSession();
    if (!current) return [];
    const key = `rg_movies_notifs_${current.uid}`;
    const notifs = this.getNotifications();
    const updated = notifs.map(n => n.id === id ? { ...n, read: true } : n);
    localStorage.setItem(key, JSON.stringify(updated));
    return updated;
  },

  addNotification(title: string, message: string, type: 'release' | 'system' | 'account'): void {
    const current = this.getCurrentSession();
    if (!current) return;
    const key = `rg_movies_notifs_${current.uid}`;
    const notifs = this.getNotifications();
    const newNotif: Notification = {
      id: 'n_' + Math.random().toString(36).substr(2, 9),
      title,
      message,
      time: 'Just now',
      read: false,
      type
    };
    notifs.unshift(newNotif);
    localStorage.setItem(key, JSON.stringify(notifs));
  }
};
