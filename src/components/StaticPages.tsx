import React, { useState } from 'react';
import { Mail, ShieldAlert, FileText, Info, Send, CheckCircle2, MapPin, Phone, HelpCircle } from 'lucide-react';

// --- ABOUT PAGE ---
export function AboutPage() {
  return (
    <div className="w-full max-w-4xl mx-auto px-4 py-8 text-left animate-fade-in" id="about-page">
      <div className="flex items-center space-x-3 border-b border-white/5 pb-4 mb-6">
        <Info className="w-6 h-6 text-neon-blue" />
        <h1 className="text-2xl md:text-3xl font-bold font-display text-white">About RG MOVIES</h1>
      </div>

      <div className="space-y-6 text-sm text-gray-300 leading-relaxed">
        <p className="text-base text-white font-medium">
          Welcome to the world's premier streaming dashboard, meticulously engineered for fast loading, glassmorphic beauty, and complete device responsiveness.
        </p>
        
        <p>
          RG MOVIES is an experimental user panel designed to demonstrate top-tier React engineering practices, styled with Tailwind CSS and powered by fully offline localStorage simulations that replicate enterprise backend states.
        </p>

        <h3 className="text-lg font-bold font-display text-white mt-8">Core Features</h3>
        <ul className="list-disc pl-5 space-y-2 text-gray-400">
          <li><strong className="text-white">Seamless Widescreen Video Player:</strong> Custom-built HTML5 playback integration supporting customizable stream resolutions, subtitling toggles, and auto-next episode loops.</li>
          <li><strong className="text-white">Persistent Favorites Engine:</strong> Keep track of your most loved movies, TV shows, and animes across your active browser sessions.</li>
          <li><strong className="text-white">Continue Watching Integration:</strong> Leave a video midway and return to it anytime; our persistence layer remembers exactly where you paused.</li>
          <li><strong className="text-white">Live Search Autocomplete:</strong> Find matching titles instantly as you type with real-time card suggestions.</li>
        </ul>

        <h3 className="text-lg font-bold font-display text-white mt-8">Technology Stack</h3>
        <p>
          This single page application utilizes React 19, Tailwind CSS v4, Lucide Icons, and Motion transition animations. It is engineered to load under 1.2 seconds in standard mobile viewports and remains fully PWA-ready.
        </p>
      </div>
    </div>
  );
}

// --- CONTACT PAGE ---
export function ContactPage() {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      setError('Please complete all required fields.');
      return;
    }
    setError('');
    setSubmitted(true);
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <div className="w-full max-w-4xl mx-auto px-4 py-8 text-left animate-fade-in" id="contact-page">
      <div className="flex items-center space-x-3 border-b border-white/5 pb-4 mb-6">
        <Mail className="w-6 h-6 text-neon-blue" />
        <h1 className="text-2xl md:text-3xl font-bold font-display text-white">Contact & Support</h1>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
        {/* INFO COLUMN */}
        <div className="md:col-span-2 space-y-6">
          <p className="text-sm text-gray-300 leading-relaxed">
            Have a question, feedback, or custom feature suggestion for RG MOVIES? File a message below and our developer support team will reach back.
          </p>

          <div className="space-y-4 text-xs font-mono text-gray-400">
            <div className="flex items-start space-x-3">
              <MapPin className="w-4 h-4 text-neon-blue flex-shrink-0" />
              <div>
                <p className="text-white font-semibold">Headquarters</p>
                <p className="mt-0.5">100 Cyberpunk Blvd, Suite 2099</p>
                <p>Neo Tokyo, Japan</p>
              </div>
            </div>

            <div className="flex items-start space-x-3">
              <Mail className="w-4 h-4 text-neon-blue flex-shrink-0" />
              <div>
                <p className="text-white font-semibold">Support Email</p>
                <p className="mt-0.5">support@rgmovies.com</p>
              </div>
            </div>

            <div className="flex items-start space-x-3">
              <Phone className="w-4 h-4 text-neon-blue flex-shrink-0" />
              <div>
                <p className="text-white font-semibold">Corporate Phone</p>
                <p className="mt-0.5">+1 (800) RG-MOVIES</p>
              </div>
            </div>
          </div>
        </div>

        {/* FORM COLUMN */}
        <div className="md:col-span-3">
          {submitted ? (
            <div className="glass-morphism rounded-2xl p-8 border-neon-blue/20 text-center space-y-4">
              <CheckCircle2 className="w-12 h-12 text-neon-blue mx-auto animate-bounce" />
              <h3 className="text-lg font-bold font-display text-white">Message Dispatched!</h3>
              <p className="text-xs text-gray-300 leading-relaxed">
                Thank you for contacting RG MOVIES. Our support department will review your ticket and reply within 24 working hours.
              </p>
              <button
                onClick={() => setSubmitted(false)}
                className="text-xs font-semibold text-neon-blue hover:underline cursor-pointer"
              >
                Send another message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="glass-morphism rounded-2xl p-6 border-white/5 space-y-4">
              {error && (
                <div className="p-3 bg-red-500/10 border border-red-500/20 text-red-400 text-xs rounded-lg font-mono">
                  {error}
                </div>
              )}

              <div className="grid grid-cols-2 gap-4">
                <div className="text-left">
                  <label className="text-[10px] font-mono text-gray-400 uppercase tracking-wider block mb-1">Full Name *</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full text-xs p-2.5 rounded-lg glass-input text-white"
                    placeholder="John Doe"
                    id="contact-name-input"
                  />
                </div>
                <div className="text-left">
                  <label className="text-[10px] font-mono text-gray-400 uppercase tracking-wider block mb-1">Email Address *</label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full text-xs p-2.5 rounded-lg glass-input text-white"
                    placeholder="john@example.com"
                    id="contact-email-input"
                  />
                </div>
              </div>

              <div className="text-left">
                <label className="text-[10px] font-mono text-gray-400 uppercase tracking-wider block mb-1">Subject (Optional)</label>
                <input
                  type="text"
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  className="w-full text-xs p-2.5 rounded-lg glass-input text-white"
                  placeholder="Billing, Feature request..."
                  id="contact-subject-input"
                />
              </div>

              <div className="text-left">
                <label className="text-[10px] font-mono text-gray-400 uppercase tracking-wider block mb-1">Your Message *</label>
                <textarea
                  rows={4}
                  required
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full text-xs p-2.5 rounded-lg glass-input text-white resize-none"
                  placeholder="Type your questions or suggestions here..."
                  id="contact-message-input"
                />
              </div>

              <button
                type="submit"
                className="w-full flex items-center justify-center space-x-2 bg-linear-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-semibold text-xs py-2.5 rounded-lg cursor-pointer transition-all duration-300 uppercase tracking-wider active:scale-95"
                id="contact-submit-btn"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Dispatch Ticket</span>
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

// --- PRIVACY POLICY PAGE ---
export function PrivacyPage() {
  return (
    <div className="w-full max-w-4xl mx-auto px-4 py-8 text-left animate-fade-in" id="privacy-page">
      <div className="flex items-center space-x-3 border-b border-white/5 pb-4 mb-6">
        <FileText className="w-6 h-6 text-neon-blue" />
        <h1 className="text-2xl md:text-3xl font-bold font-display text-white">Privacy Policy</h1>
      </div>

      <div className="space-y-6 text-sm text-gray-300 leading-relaxed font-sans">
        <p className="text-xs font-mono text-gray-400">Last Revised: June 30, 2026</p>
        
        <h3 className="text-base font-bold text-white uppercase tracking-wider font-display">1. Information We Collect</h3>
        <p>
          RG MOVIES operations are fully decentralized and local-first. We do not transmit or cache any private account credentials, emails, passwords, or bookmarks on high-tier external databases. All credentials, favorites, and session structures are securely cached directly inside your browser's local sandbox storage using standard HTML5 storage containers.
        </p>

        <h3 className="text-base font-bold text-white uppercase tracking-wider font-display">2. Cookies & Cache Tracking</h3>
        <p>
          We use local cache and browser cookies to maintain your login session active and preserve your Continue Watching stream progress. Clearing your browser cache or site storage variables will sign you out and delete your personal favorite arrays and histories.
        </p>

        <h3 className="text-base font-bold text-white uppercase tracking-wider font-display">3. Third Party Integrations</h3>
        <p>
          The profile photos utilized inside the user panel are dynamically requested from public open-source avatar generators such as Dicebear and Unsplash. We do not submit your private email parameters to these third-party operators.
        </p>

        <h3 className="text-base font-bold text-white uppercase tracking-wider font-display">4. Your Control Rights</h3>
        <p>
          You hold absolute control over your storage details. You can reset your favorites list, clear your watch histories, or close your accounts locally at any time directly through the Account Settings screen.
        </p>
      </div>
    </div>
  );
}

// --- TERMS & CONDITIONS PAGE ---
export function TermsPage() {
  return (
    <div className="w-full max-w-4xl mx-auto px-4 py-8 text-left animate-fade-in" id="terms-page">
      <div className="flex items-center space-x-3 border-b border-white/5 pb-4 mb-6">
        <FileText className="w-6 h-6 text-neon-blue" />
        <h1 className="text-2xl md:text-3xl font-bold font-display text-white">Terms & Conditions</h1>
      </div>

      <div className="space-y-6 text-sm text-gray-300 leading-relaxed font-sans">
        <p className="text-xs font-mono text-gray-400">Effective Date: June 30, 2026</p>

        <h3 className="text-base font-bold text-white uppercase tracking-wider font-display">1. Acceptance of Terms</h3>
        <p>
          By accessing or signing up for RG MOVIES streaming showcase, you consent to fulfill and be regulated under these service conditions. If you disagree with any terms, please close this browser tab.
        </p>

        <h3 className="text-base font-bold text-white uppercase tracking-wider font-display">2. Stream Quality & Compliance</h3>
        <p>
          All movie, anime, and series assets are mock streaming nodes utilized for client showcase evaluation. Content speeds and stream availability remain subject to local bandwidth fluctuations. Downloading, screen-capturing, or hot-linking to any of our stream trailers is strictly forbidden.
        </p>

        <h3 className="text-base font-bold text-white uppercase tracking-wider font-display">3. User Accounts & Security</h3>
        <p>
          You are responsible for keeping your credentials and password confidential. Any actions triggered from your active browser session are attributed directly to you. Should you detect unauthorized credentials access, please reset your password.
        </p>

        <h3 className="text-base font-bold text-white uppercase tracking-wider font-display">4. Modifications to Service</h3>
        <p>
          RG MOVIES reserves the rights to update catalog titles, episode parameters, features, and layout definitions at any point without notice.
        </p>
      </div>
    </div>
  );
}

// --- DMCA COMPLIANCE PAGE ---
export function DMCAPage() {
  return (
    <div className="w-full max-w-4xl mx-auto px-4 py-8 text-left animate-fade-in" id="dmca-page">
      <div className="flex items-center space-x-3 border-b border-white/5 pb-4 mb-6">
        <ShieldAlert className="w-6 h-6 text-yellow-500" />
        <h1 className="text-2xl md:text-3xl font-bold font-display text-white">DMCA Copyright Compliance</h1>
      </div>

      <div className="space-y-6 text-sm text-gray-300 leading-relaxed font-sans">
        <p className="text-xs font-mono text-gray-400">Safe Harbor Statement</p>

        <p>
          RG MOVIES takes intellectual property rights extremely seriously. This user panel operates as an experimental showcase. We do not host, store, or distribute copyright protected videos, movies, or files directly on our systems.
        </p>

        <p>
          All movie summaries, banners, and cast profiles displayed are derived from public data catalogs and copyright-free stock image sources (Unsplash). All stream links point strictly to open-source trailers, creative commons stock loops, or royalty-free video demonstrations.
        </p>

        <h3 className="text-base font-bold text-white uppercase tracking-wider font-display mt-8">Copyright Takedown Filing</h3>
        <p>
          If you believe any content displayed in this platform violates your intellectual property rights, please submit a formal DMCA Notice of Infringement containing the following points to our designated agent:
        </p>

        <ul className="list-decimal pl-5 space-y-2 text-gray-400 font-sans">
          <li>Detailed identification of the copyrighted work claimed to have been violated.</li>
          <li>Accurate descriptions and direct URL addresses of the specific material to be disabled.</li>
          <li>Your direct contact credentials (Full legal name, phone number, mailing address, and email).</li>
          <li>A clear statement indicating that you have a good faith belief that use of the material is not authorized by the copyright owner.</li>
          <li>A statement made under penalty of perjury that all details inside your notice are accurate.</li>
        </ul>

        <p className="p-4 bg-white/5 border border-white/5 rounded-xl font-mono text-xs text-gray-400 mt-6">
          Submit DMCA Claims to:<br />
          <strong>Email:</strong> copyright@rgmovies.com<br />
          <strong>Subject:</strong> RG MOVIES - Urgent Copyright Violation Notice
        </p>
      </div>
    </div>
  );
}
