import React, { useState } from 'react';
import { Mail, Lock, User, Eye, EyeOff, ShieldAlert, X, ChevronRight, Compass } from 'lucide-react';
import { db } from '../services/db';
import { UserProfile } from '../types';

interface AuthModalProps {
  isOpen: boolean;
  initialMode: 'login' | 'register' | 'forgot';
  onClose: () => void;
  onSuccess: (user: UserProfile) => void;
}

export default function AuthModal({ isOpen, initialMode, onClose, onSuccess }: AuthModalProps) {
  const [mode, setMode] = useState<'login' | 'register' | 'forgot'>(initialMode);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [displayName, setDisplayName] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const [emailVerified, setEmailVerified] = useState(false);

  // Synchronize initial mode when modal opens
  React.useEffect(() => {
    if (isOpen) {
      setMode(initialMode);
      setError('');
      setSuccessMsg('');
      setEmail('');
      setPassword('');
      setConfirmPassword('');
      setDisplayName('');
    }
  }, [isOpen, initialMode]);

  if (!isOpen) return null;

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    try {
      const user = db.loginUser(email, password);
      onSuccess(user);
      onClose();
    } catch (err: any) {
      setError(err.message || 'An error occurred during log in.');
    }
  };

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccessMsg('');

    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    try {
      const user = db.registerUser(email, password, displayName);
      
      // Simulate Email Verification step
      setEmailVerified(true);
      setSuccessMsg(`Account created! A simulation email verification link has been sent to ${email}.`);
      
      setTimeout(() => {
        onSuccess(user);
        onClose();
      }, 3500);
    } catch (err: any) {
      setError(err.message || 'An error occurred during registration.');
    }
  };

  const handleForgot = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccessMsg('');

    try {
      const msg = db.resetPassword(email);
      setSuccessMsg(msg);
    } catch (err: any) {
      setError(err.message || 'No account matched this email address.');
    }
  };

  const handleGoogleLogin = () => {
    setError('');
    try {
      const user = db.loginGoogle();
      onSuccess(user);
      onClose();
    } catch (err: any) {
      setError('Google Sign-In failed.');
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-fade-in" id="auth-modal">
      
      {/* GLASSMORPHISM FORM INNER CONTAINER */}
      <div className="relative w-full max-w-md glass-morphism rounded-3xl border border-white/10 shadow-2xl p-6 sm:p-8 overflow-hidden text-left">
        
        {/* Glow effect */}
        <div className="absolute top-0 right-0 w-[150px] h-[150px] bg-cyan-500/10 blur-[80px] rounded-full pointer-events-none" />
        
        {/* CLOSE BUTTON */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-gray-400 hover:text-white hover:bg-white/5 rounded-full transition-colors cursor-pointer"
          id="close-auth-modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* LOGO TITLE HEADER */}
        <div className="text-center mb-6">
          <span className="text-2xl font-black tracking-widest text-white font-display">
            RG<span className="text-neon-blue">MOVIES</span>
          </span>
          <p className="text-xs text-gray-400 mt-1 font-mono uppercase tracking-widest">
            {mode === 'login' ? 'Login Portal' : mode === 'register' ? 'Join Stream Hub' : 'Recover Account'}
          </p>
        </div>

        {/* STATUS INFO MESSAGES */}
        {error && (
          <div className="p-3 bg-red-500/10 border border-red-500/20 text-red-400 text-xs rounded-xl font-mono mb-4 flex items-start gap-2">
            <ShieldAlert className="w-4 h-4 flex-shrink-0 mt-0.5" />
            <span>{error}</span>
          </div>
        )}

        {successMsg && (
          <div className="p-3 bg-cyan-500/10 border border-cyan-500/20 text-neon-blue text-xs rounded-xl font-mono mb-4">
            <p className="font-semibold mb-1">✓ Action Confirmed</p>
            <p className="text-[11px] leading-relaxed">{successMsg}</p>
          </div>
        )}

        {/* LOGIN PORTAL VIEW */}
        {mode === 'login' && (
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="text-[10px] font-mono text-gray-400 uppercase tracking-wider block mb-1">Email Address</label>
              <div className="relative">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full text-xs py-2.5 pl-9 pr-4 rounded-xl glass-input"
                  placeholder="name@email.com"
                  id="login-email-field"
                />
                <Mail className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="text-[10px] font-mono text-gray-400 uppercase tracking-wider block">Password</label>
                <button
                  type="button"
                  onClick={() => setMode('forgot')}
                  className="text-[10px] font-mono text-neon-blue hover:underline cursor-pointer"
                  id="forgot-pass-trigger"
                >
                  Forgot Password?
                </button>
              </div>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full text-xs py-2.5 pl-9 pr-10 rounded-xl glass-input"
                  placeholder="Enter secure password"
                  id="login-pass-field"
                />
                <Lock className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-3 text-gray-400 hover:text-white cursor-pointer"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-linear-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-bold text-xs py-3 rounded-xl transition-all duration-300 uppercase tracking-widest shadow-lg shadow-cyan-500/15 hover:shadow-cyan-500/30 active:scale-95 cursor-pointer mt-6"
              id="login-submit"
            >
              Log In securely
            </button>
          </form>
        )}

        {/* REGISTER VIEW */}
        {mode === 'register' && (
          <form onSubmit={handleRegister} className="space-y-4">
            <div>
              <label className="text-[10px] font-mono text-gray-400 uppercase tracking-wider block mb-1">Display Name</label>
              <div className="relative">
                <input
                  type="text"
                  required
                  value={displayName}
                  onChange={(e) => setDisplayName(e.target.value)}
                  className="w-full text-xs py-2.5 pl-9 pr-4 rounded-xl glass-input"
                  placeholder="What should we call you?"
                  id="register-name-field"
                />
                <User className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
              </div>
            </div>

            <div>
              <label className="text-[10px] font-mono text-gray-400 uppercase tracking-wider block mb-1">Email Address</label>
              <div className="relative">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full text-xs py-2.5 pl-9 pr-4 rounded-xl glass-input"
                  placeholder="name@email.com"
                  id="register-email-field"
                />
                <Mail className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-[10px] font-mono text-gray-400 uppercase tracking-wider block mb-1">Password</label>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full text-xs py-2.5 pl-9 pr-10 rounded-xl glass-input"
                    placeholder="Min 6 chars"
                    id="register-pass-field"
                  />
                  <Lock className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
                </div>
              </div>
              <div>
                <label className="text-[10px] font-mono text-gray-400 uppercase tracking-wider block mb-1">Confirm</label>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    className="w-full text-xs py-2.5 pl-9 pr-4 rounded-xl glass-input"
                    placeholder="Repeat pass"
                    id="register-confirm-field"
                  />
                  <Lock className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
                </div>
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-linear-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-bold text-xs py-3 rounded-xl transition-all duration-300 uppercase tracking-widest shadow-lg shadow-cyan-500/15 hover:shadow-cyan-500/30 active:scale-95 cursor-pointer mt-6"
              id="register-submit"
            >
              Create Account
            </button>
          </form>
        )}

        {/* FORGOT PASSWORD VIEW */}
        {mode === 'forgot' && (
          <form onSubmit={handleForgot} className="space-y-4">
            <p className="text-xs text-gray-400 leading-relaxed">
              Input your active profile email below. We will transmit a password restoration link to that location immediately.
            </p>

            <div>
              <label className="text-[10px] font-mono text-gray-400 uppercase tracking-wider block mb-1">Email Address</label>
              <div className="relative">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full text-xs py-2.5 pl-9 pr-4 rounded-xl glass-input"
                  placeholder="name@email.com"
                  id="forgot-email-field"
                />
                <Mail className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-linear-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-bold text-xs py-3 rounded-xl transition-all duration-300 uppercase tracking-widest shadow-lg shadow-cyan-500/15 active:scale-95 cursor-pointer"
              id="forgot-submit"
            >
              Transmit Link
            </button>
          </form>
        )}

        {/* GOOGLE & SOCIAL BYPASS (NOT for forgot) */}
        {mode !== 'forgot' && (
          <>
            <div className="relative my-6 text-center">
              <span className="absolute inset-x-0 top-1/2 -translate-y-1/2 border-b border-white/5" />
              <span className="relative text-[9px] font-mono uppercase bg-[#08080c] px-3 text-gray-400">or continue with</span>
            </div>

            <button
              onClick={handleGoogleLogin}
              className="w-full flex items-center justify-center space-x-2 bg-white/5 hover:bg-white/10 border border-white/10 text-white text-xs font-semibold py-2.5 rounded-xl transition-all duration-300 cursor-pointer active:scale-95"
              id="google-oauth-btn"
            >
              <Compass className="w-4 h-4 text-neon-blue" />
              <span>Sign in with Google</span>
            </button>
          </>
        )}

        {/* NAVIGATION BOTTOM LINKS */}
        <div className="mt-6 text-center text-xs text-gray-400 font-sans border-t border-white/5 pt-4">
          {mode === 'login' && (
            <p>
              New to RG MOVIES?{' '}
              <button
                onClick={() => setMode('register')}
                className="text-neon-blue font-semibold hover:underline cursor-pointer"
              >
                Register now
              </button>
            </p>
          )}

          {(mode === 'register' || mode === 'forgot') && (
            <p>
              Already registered?{' '}
              <button
                onClick={() => setMode('login')}
                className="text-neon-blue font-semibold hover:underline cursor-pointer"
              >
                Login here
              </button>
            </p>
          )}
        </div>

      </div>
    </div>
  );
}
