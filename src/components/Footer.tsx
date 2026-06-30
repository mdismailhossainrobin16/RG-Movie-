import React from 'react';
import { Film, Github, Twitter, Youtube, ShieldAlert, BookOpen, Mail, HelpCircle, FileText } from 'lucide-react';

interface FooterProps {
  onNavigate: (view: string, extraData?: any) => void;
}

export default function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="relative mt-20 border-t border-white/5 bg-black/60 pt-16 pb-8 px-4 md:px-8">
      {/* Background radial highlight */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[150px] bg-blue-500/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 relative z-10 text-left">
        {/* Brand column */}
        <div className="space-y-4">
          <div className="flex items-center space-x-2 cursor-pointer" onClick={() => onNavigate('home')}>
            <div className="w-9 h-9 rounded-lg bg-linear-to-tr from-cyan-500 to-blue-600 flex items-center justify-center shadow-lg shadow-cyan-500/10">
              <Film className="w-5 h-5 text-white" />
            </div>
            <span className="text-lg font-bold tracking-wider text-white font-display">
              RG<span className="text-neon-blue">MOVIES</span>
            </span>
          </div>
          <p className="text-xs text-gray-400 leading-relaxed max-w-sm">
            RG MOVIES delivers an immersive cinematic experience directly to your browser. High-definition 4K streaming, offline bookmarks, dual-audio configurations, and high-fidelity glassmorphic streaming design.
          </p>
          <div className="flex items-center space-x-3 pt-2">
            <a href="#" className="p-2 bg-white/5 hover:bg-neon-blue/20 hover:text-neon-blue rounded-full transition-all duration-300">
              <Twitter className="w-4 h-4" />
            </a>
            <a href="#" className="p-2 bg-white/5 hover:bg-neon-blue/20 hover:text-neon-blue rounded-full transition-all duration-300">
              <Youtube className="w-4 h-4" />
            </a>
            <a href="#" className="p-2 bg-white/5 hover:bg-neon-blue/20 hover:text-neon-blue rounded-full transition-all duration-300">
              <Github className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Content Navigation */}
        <div className="space-y-3">
          <h4 className="text-sm font-semibold text-white tracking-wider uppercase font-display border-b border-white/5 pb-2">
            Explore Content
          </h4>
          <ul className="space-y-2 text-xs text-gray-400">
            <li>
              <button onClick={() => onNavigate('category', { category: 'Movie' })} className="hover:text-neon-blue transition-colors cursor-pointer flex items-center gap-2">
                <Film className="w-3 h-3" />
                <span>Feature Films</span>
              </button>
            </li>
            <li>
              <button onClick={() => onNavigate('category', { category: 'TV Series' })} className="hover:text-neon-blue transition-colors cursor-pointer flex items-center gap-2">
                <Film className="w-3 h-3" />
                <span>Premium TV Series</span>
              </button>
            </li>
            <li>
              <button onClick={() => onNavigate('category', { category: 'Anime' })} className="hover:text-neon-blue transition-colors cursor-pointer flex items-center gap-2">
                <Film className="w-3 h-3" />
                <span>Anime Collections</span>
              </button>
            </li>
            <li>
              <button onClick={() => onNavigate('favorites')} className="hover:text-neon-blue transition-colors cursor-pointer flex items-center gap-2">
                <HelpCircle className="w-3 h-3" />
                <span>My Saved Favorites</span>
              </button>
            </li>
          </ul>
        </div>

        {/* Support & Policies */}
        <div className="space-y-3">
          <h4 className="text-sm font-semibold text-white tracking-wider uppercase font-display border-b border-white/5 pb-2">
            Support & Legal
          </h4>
          <ul className="space-y-2 text-xs text-gray-400">
            <li>
              <button onClick={() => onNavigate('about')} className="hover:text-neon-blue transition-colors cursor-pointer flex items-center gap-2">
                <BookOpen className="w-3 h-3" />
                <span>About Our Platform</span>
              </button>
            </li>
            <li>
              <button onClick={() => onNavigate('contact')} className="hover:text-neon-blue transition-colors cursor-pointer flex items-center gap-2">
                <Mail className="w-3 h-3" />
                <span>Contact & Feedback</span>
              </button>
            </li>
            <li>
              <button onClick={() => onNavigate('dmca')} className="hover:text-neon-blue transition-colors cursor-pointer flex items-center gap-2 text-yellow-500/90 hover:text-yellow-400">
                <ShieldAlert className="w-3 h-3" />
                <span>DMCA Copyright Notice</span>
              </button>
            </li>
            <li>
              <button onClick={() => onNavigate('privacy')} className="hover:text-neon-blue transition-colors cursor-pointer flex items-center gap-2">
                <FileText className="w-3 h-3" />
                <span>Privacy Policy</span>
              </button>
            </li>
            <li>
              <button onClick={() => onNavigate('terms')} className="hover:text-neon-blue transition-colors cursor-pointer flex items-center gap-2">
                <FileText className="w-3 h-3" />
                <span>Terms & Conditions</span>
              </button>
            </li>
          </ul>
        </div>

        {/* Premium Streaming Quality Column */}
        <div className="space-y-3">
          <h4 className="text-sm font-semibold text-white tracking-wider uppercase font-display border-b border-white/5 pb-2">
            Streaming Hub Info
          </h4>
          <p className="text-xs text-gray-400 leading-relaxed">
            All files are simulated using ultra-fast, cloud-optimized video pipelines. Enjoy instant playbacks, configurable sub/dub tracks, and auto-resume.
          </p>
          <div className="flex flex-wrap gap-1.5 pt-1">
            <span className="text-[9px] font-mono font-bold bg-white/5 text-gray-300 px-2 py-0.5 rounded-md border border-white/5">FULL HD</span>
            <span className="text-[9px] font-mono font-bold bg-neon-blue/10 text-neon-blue px-2 py-0.5 rounded-md border border-neon-blue/20">4K SUITE</span>
            <span className="text-[9px] font-mono font-bold bg-purple-500/10 text-purple-400 px-2 py-0.5 rounded-md border border-purple-500/20">DUAL AUDIO</span>
          </div>
        </div>
      </div>

      {/* Under copyright bar */}
      <div className="max-w-7xl mx-auto mt-12 pt-6 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-gray-500 relative z-10">
        <p className="font-mono">
          © 2026 RG MOVIES. Developed as a premium User Interface. All rights reserved.
        </p>
        <div className="flex items-center space-x-4">
          <button onClick={() => onNavigate('privacy')} className="hover:text-gray-300 transition-colors">Privacy Policy</button>
          <span>•</span>
          <button onClick={() => onNavigate('terms')} className="hover:text-gray-300 transition-colors">Terms of Service</button>
          <span>•</span>
          <button onClick={() => onNavigate('dmca')} className="hover:text-gray-300 transition-colors">DMCA Compliance</button>
        </div>
      </div>
    </footer>
  );
}
