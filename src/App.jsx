import React, { useState, useEffect, useRef } from 'react';
import { 
  MapPin, Calendar as CalendarIcon, Users, ArrowRightLeft, 
  Search, Plus, X, ArrowRight, Star, Shield, Zap, 
  ChevronDown, Globe, Phone, Map, PlaneTakeoff, 
  PlaneLanding, Check, CreditCard, Clock, ChevronRight
} from 'lucide-react';

// --- Custom Hooks ---

// Intersection Observer for fade-in animations
const useIntersectionObserver = (options = {}) => {
  const [isIntersecting, setIsIntersecting] = useState(false);
  const targetRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsIntersecting(true);
        observer.unobserve(entry.target);
      }
    }, { threshold: 0.1, ...options });

    const currentTarget = targetRef.current;
    if (currentTarget) observer.observe(currentTarget);

    return () => {
      if (currentTarget) observer.unobserve(currentTarget);
    };
  }, [options]);

  return [targetRef, isIntersecting];
};

// --- Components ---

const FadeInSection = ({ children, className = '', delay = 0 }) => {
  const [ref, isVisible] = useIntersectionObserver();
  return (
    <div
      ref={ref}
      className={`transition-all duration-1000 ease-[cubic-bezier(0.4,0,0.2,1)] ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
      } ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
};

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-500 ${
      isScrolled 
        ? 'bg-[#0a0f1c]/80 backdrop-blur-xl border-b border-white/10 py-4 shadow-[0_10px_40px_rgba(0,0,0,0.3)]' 
        : 'bg-transparent py-6'
    }`}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8 flex items-center justify-between">
        <div className="flex items-center gap-2 group cursor-pointer">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-[#4facfe] to-[#00f2fe] flex items-center justify-center shadow-[0_0_20px_rgba(79,172,254,0.4)] group-hover:scale-105 transition-transform duration-300">
            <PlaneTakeoff className="text-white w-5 h-5" />
          </div>
          <span className="text-xl font-bold text-white tracking-tight">Aero<span className="text-transparent bg-clip-text bg-gradient-to-r from-[#4facfe] to-[#00f2fe]">Sphere</span></span>
        </div>

        <div className="hidden md:flex items-center gap-8">
          {['Flights', 'Hotels', 'Explore', 'Deals'].map((item, i) => (
            <div key={item} className="relative group cursor-pointer">
              <span className={`text-sm font-medium transition-colors duration-300 ${i === 0 ? 'text-transparent bg-clip-text bg-gradient-to-r from-[#4facfe] to-[#00f2fe]' : 'text-slate-300 group-hover:text-white'}`}>
                {item}
              </span>
              <div className={`absolute -bottom-1 left-1/2 w-0 h-0.5 bg-gradient-to-r from-[#4facfe] to-[#00f2fe] group-hover:w-full group-hover:left-0 transition-all duration-300 ease-out ${i === 0 ? 'w-full left-0' : ''}`}></div>
            </div>
          ))}
        </div>

        <div className="flex items-center gap-4">
          <button className="hidden md:flex text-sm font-medium text-slate-300 hover:text-white transition-colors duration-300">Log in</button>
          <button className="px-5 py-2.5 rounded-full text-sm font-medium text-white bg-gradient-to-r from-[#4facfe] to-[#00f2fe] hover:shadow-[0_0_20px_rgba(0,242,254,0.4)] hover:scale-105 transition-all duration-300 relative overflow-hidden group">
            <span className="relative z-10">Sign Up</span>
            <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out"></div>
          </button>
        </div>
      </div>
    </nav>
  );
};

const SearchPanel = () => {
  const [tripType, setTripType] = useState('round');
  const [isSwapped, setIsSwapped] = useState(false);
  const [segments, setSegments] = useState([{ id: 1 }]);
  const [focusedInput, setFocusedInput] = useState(null);

  const handleSwap = () => {
    setIsSwapped(!isSwapped);
  };

  const addSegment = () => setSegments([...segments, { id: Date.now() }]);
  const removeSegment = (id) => setSegments(segments.filter(s => s.id !== id));

  return (
    <div className="relative z-20 w-full max-w-5xl mx-auto -mt-24 px-4 sm:px-6">
      <div className="premium-glass rounded-3xl p-2 sm:p-4 shadow-2xl relative">
        
        {/* Glow effect behind panel */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-[80%] bg-cyan-500/20 blur-[100px] -z-10 rounded-full pointer-events-none"></div>

        {/* Tabs */}
        <div className="flex items-center gap-2 mb-6 px-4 pt-4">
          {['Round trip', 'One way', 'Multi-city'].map((type) => (
            <button
              key={type}
              onClick={() => setTripType(type === 'Round trip' ? 'round' : type === 'One way' ? 'one' : 'multi')}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                (tripType === 'round' && type === 'Round trip') || 
                (tripType === 'one' && type === 'One way') || 
                (tripType === 'multi' && type === 'Multi-city')
                  ? 'bg-white/10 text-white shadow-inner border border-white/20'
                  : 'text-slate-400 hover:text-white hover:bg-white/5'
              }`}
            >
              {type}
            </button>
          ))}
          <div className="ml-auto flex items-center gap-4">
            <button className="flex items-center gap-1.5 text-sm text-slate-300 hover:text-white transition-colors">
              <Users className="w-4 h-4" /> 1 Passenger <ChevronDown className="w-3 h-3" />
            </button>
            <button className="flex items-center gap-1.5 text-sm text-slate-300 hover:text-white transition-colors">
              Economy <ChevronDown className="w-3 h-3" />
            </button>
          </div>
        </div>

        {/* Dynamic Inputs */}
        <div className="space-y-4 px-2 pb-4">
          {segments.map((segment, index) => (
            <div key={segment.id} className="relative group">
              <div className="flex flex-col md:flex-row gap-2 relative">
                
                {/* Location Inputs Container */}
                <div className="flex-1 flex flex-col sm:flex-row bg-[#0a0f1c]/50 rounded-2xl border border-white/10 relative overflow-hidden focus-within:border-[#4facfe]/50 focus-within:shadow-[0_0_20px_rgba(79,172,254,0.15)] transition-all duration-300">
                  
                  {/* From Input */}
                  <div className={`relative flex-1 group/input transition-transform duration-300 ${focusedInput === `from-${segment.id}` ? 'scale-[1.02] bg-white/5' : ''}`}>
                    <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 group-focus-within/input:text-[#4facfe] transition-colors" />
                    <input 
                      type="text" 
                      className="input-peer w-full bg-transparent pt-7 pb-3 pl-12 pr-4 text-white outline-none placeholder-transparent"
                      placeholder="Leaving from"
                      onFocus={() => setFocusedInput(`from-${segment.id}`)}
                      onBlur={() => setFocusedInput(null)}
                      defaultValue={index === 0 ? (isSwapped ? "Dubai (DXB)" : "Bangalore (BLR)") : ""}
                    />
                    <label className="input-label absolute left-12 top-1/2 -translate-y-1/2 text-slate-400 text-sm pointer-events-none transition-all duration-300">
                      Leaving from
                    </label>
                  </div>

                  {/* Divider / Swap */}
                  <div className="relative w-full h-[1px] sm:w-[1px] sm:h-auto bg-white/10 flex items-center justify-center">
                    {index === 0 && tripType !== 'multi' && (
                      <button 
                        onClick={handleSwap}
                        className="absolute z-10 bg-[#1e293b] border border-white/10 p-1.5 rounded-full hover:bg-slate-700 transition-colors shadow-lg group/swap"
                      >
                        <ArrowRightLeft className={`w-4 h-4 text-slate-300 group-hover/swap:text-white transition-transform duration-500 ${isSwapped ? 'rotate-180' : ''}`} />
                      </button>
                    )}
                  </div>

                  {/* To Input */}
                  <div className={`relative flex-1 group/input transition-transform duration-300 ${focusedInput === `to-${segment.id}` ? 'scale-[1.02] bg-white/5' : ''}`}>
                    <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 group-focus-within/input:text-[#4facfe] transition-colors" />
                    <input 
                      type="text" 
                      className="input-peer w-full bg-transparent pt-7 pb-3 pl-12 pr-4 text-white outline-none placeholder-transparent"
                      placeholder="Going to"
                      onFocus={() => setFocusedInput(`to-${segment.id}`)}
                      onBlur={() => setFocusedInput(null)}
                      defaultValue={index === 0 ? (isSwapped ? "Bangalore (BLR)" : "Dubai (DXB)") : ""}
                    />
                    <label className="input-label absolute left-12 top-1/2 -translate-y-1/2 text-slate-400 text-sm pointer-events-none transition-all duration-300">
                      Going to
                    </label>
                  </div>
                </div>

                {/* Dates Container */}
                <div className="flex-1 flex bg-[#0a0f1c]/50 rounded-2xl border border-white/10 focus-within:border-[#4facfe]/50 focus-within:shadow-[0_0_20px_rgba(79,172,254,0.15)] transition-all duration-300">
                  <div className={`relative flex-1 group/input transition-transform duration-300 ${focusedInput === `date-${segment.id}` ? 'scale-[1.02] bg-white/5 rounded-2xl' : ''}`}>
                    <CalendarIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 group-focus-within/input:text-[#4facfe] transition-colors" />
                    <input 
                      type="text" 
                      className="input-peer w-full bg-transparent pt-7 pb-3 pl-12 pr-4 text-white outline-none placeholder-transparent"
                      placeholder="Departure"
                      onFocus={() => setFocusedInput(`date-${segment.id}`)}
                      onBlur={() => setFocusedInput(null)}
                      defaultValue="Thu, Oct 24"
                    />
                    <label className="input-label absolute left-12 top-1/2 -translate-y-1/2 text-slate-400 text-sm pointer-events-none transition-all duration-300">
                      {tripType === 'round' ? 'Dates' : 'Departure'}
                    </label>
                  </div>
                </div>

                {/* Search Button (Only on first row for single/round, or last for multi) */}
                {((tripType !== 'multi' && index === 0) || (tripType === 'multi' && index === segments.length - 1)) && (
                   <button className="h-full min-h-[64px] px-8 rounded-2xl text-white font-semibold text-lg btn-gradient flex items-center justify-center gap-2 flex-shrink-0 hover-lift">
                     <Search className="w-5 h-5" />
                     Search
                   </button>
                )}

                {/* Remove button for multi-city */}
                {tripType === 'multi' && segments.length > 1 && (
                  <button 
                    onClick={() => removeSegment(segment.id)}
                    className="absolute -right-3 -top-3 bg-red-500/20 text-red-400 p-1.5 rounded-full hover:bg-red-500 hover:text-white transition-colors border border-red-500/30 backdrop-blur-md"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>
          ))}

          {/* Multi-city add button */}
          {tripType === 'multi' && (
            <button 
              onClick={addSegment}
              className="w-full py-4 rounded-xl border border-dashed border-white/20 text-slate-300 hover:text-white hover:border-[#4facfe] hover:bg-[#4facfe]/5 transition-all duration-300 flex items-center justify-center gap-2"
            >
              <Plus className="w-4 h-4" /> Add another flight
            </button>
          )}
        </div>

        {/* Mock UX: Recent & Popular */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between px-4 pb-2 mt-4 border-t border-white/5 pt-4">
          <div className="flex items-center gap-3 text-xs">
            <span className="text-slate-500 font-medium">Recent:</span>
            <div className="flex items-center gap-1.5 bg-white/5 hover:bg-white/10 px-3 py-1.5 rounded-lg cursor-pointer transition-colors border border-white/5">
              <span className="text-slate-300">BLR</span>
              <ArrowRight className="w-3 h-3 text-slate-500" />
              <span className="text-slate-300">DXB</span>
            </div>
          </div>
          <div className="flex items-center gap-3 text-xs mt-3 sm:mt-0">
            <span className="text-slate-500 font-medium">Popular:</span>
            <span className="text-[#4facfe] hover:text-[#00f2fe] cursor-pointer transition-colors">Paris</span>
            <span className="text-slate-600">•</span>
            <span className="text-[#4facfe] hover:text-[#00f2fe] cursor-pointer transition-colors">Tokyo</span>
            <span className="text-slate-600">•</span>
            <span className="text-[#4facfe] hover:text-[#00f2fe] cursor-pointer transition-colors">New York</span>
          </div>
        </div>

      </div>
    </div>
  );
};

const DestinationCard = ({ title, location, price, image, isLarge, trending }) => (
  <div className={`relative rounded-3xl overflow-hidden group cursor-pointer hover-lift ${isLarge ? 'h-[28rem]' : 'h-64'}`}>
    <img src={image} alt={title} className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
    <div className="absolute inset-0 bg-gradient-to-t from-[#0a0f1c] via-[#0a0f1c]/40 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-300"></div>
    
    {trending && (
      <div className="absolute top-4 left-4 bg-white/10 backdrop-blur-md border border-white/20 px-3 py-1.5 rounded-full flex items-center gap-1.5">
        <Zap className="w-3 h-3 text-yellow-400" />
        <span className="text-xs font-semibold text-white">Trending</span>
      </div>
    )}

    <div className="absolute top-4 right-4 premium-glass px-3 py-1.5 rounded-full flex items-center gap-1">
      <span className="text-xs text-slate-300">from</span>
      <span className="text-sm font-bold text-white">${price}</span>
    </div>

    <div className="absolute bottom-0 left-0 p-6 w-full transform transition-transform duration-300 translate-y-2 group-hover:translate-y-0">
      <h3 className="text-2xl font-bold text-white mb-1">{title}</h3>
      <p className="text-slate-300 text-sm flex items-center gap-1.5">
        <MapPin className="w-3.5 h-3.5" /> {location}
      </p>
      
      <div className="mt-4 flex items-center gap-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100">
        <button className="text-xs font-semibold text-[#4facfe] hover:text-[#00f2fe] flex items-center gap-1">
          Explore Flights <ArrowRight className="w-3 h-3" />
        </button>
      </div>
    </div>
  </div>
);

const DealCard = ({ route, discount, airline, oldPrice, newPrice, image }) => (
  <div className="glass-card rounded-3xl p-4 shimmer-card group cursor-pointer hover-lift relative overflow-hidden">
    {/* Animated Gradient Border via pseudo elements (simulated with absolute div) */}
    <div className="absolute inset-0 bg-gradient-to-br from-[#4facfe]/20 to-[#00f2fe]/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
    
    <div className="relative h-40 rounded-2xl overflow-hidden mb-4">
      <img src={image} alt={route} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
      <div className="absolute top-3 right-3 bg-gradient-to-r from-red-500 to-pink-500 text-white text-xs font-bold px-2.5 py-1 rounded-full shadow-lg">
        {discount} OFF
      </div>
    </div>
    <div className="relative z-10">
      <div className="flex justify-between items-start mb-2">
        <h4 className="font-bold text-lg text-white">{route}</h4>
        <span className="text-xs text-slate-400 bg-white/5 px-2 py-1 rounded-md border border-white/5">{airline}</span>
      </div>
      <div className="flex items-end gap-2 mt-4">
        <span className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#4facfe] to-[#00f2fe]">${newPrice}</span>
        <span className="text-sm text-slate-500 line-through mb-1">${oldPrice}</span>
      </div>
    </div>
  </div>
);

const FeatureTile = ({ icon: Icon, title, desc, delay }) => (
  <FadeInSection delay={delay}>
    <div className="glass-card rounded-3xl p-8 relative overflow-hidden group hover-lift tilt-card">
      {/* Background soft blob */}
      <div className="absolute -right-8 -bottom-8 w-32 h-32 bg-gradient-to-br from-[#4facfe]/20 to-transparent rounded-full blur-2xl group-hover:scale-150 transition-transform duration-500"></div>
      
      <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-white/10 to-white/5 border border-white/10 flex items-center justify-center mb-6 shadow-lg group-hover:border-[#4facfe]/50 transition-colors duration-300">
        <Icon className="w-6 h-6 text-[#4facfe] group-hover:text-[#00f2fe] transition-colors" />
      </div>
      <h3 className="text-xl font-bold text-white mb-3">{title}</h3>
      <p className="text-slate-400 text-sm leading-relaxed">{desc}</p>
    </div>
  </FadeInSection>
);

// --- Main App Component ---

export default function App() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    const x = (e.clientX / window.innerWidth - 0.5) * 30; // Max 30px movement
    const y = (e.clientY / window.innerHeight - 0.5) * 30;
    setMousePos({ x, y });
  };

  return (
    <div className="min-h-screen bg-[#0a0f1c] selection:bg-[#4facfe]/30 selection:text-white" onMouseMove={handleMouseMove}>
      
      {/* --- INJECTED CSS --- */}
      <style dangerouslySetInnerHTML={{__html: `
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700&display=swap');

        :root {
            --primary-grad: linear-gradient(135deg, #4facfe, #00f2fe);
            --ease-custom: cubic-bezier(0.4, 0, 0.2, 1);
        }

        body {
            font-family: 'Plus Jakarta Sans', sans-serif;
        }

        .noise-bg {
            position: absolute;
            inset: 0;
            background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E");
            opacity: 0.05;
            pointer-events: none;
            mix-blend-mode: overlay;
        }

        @keyframes meshMove {
            0% { background-position: 0% 50%; }
            50% { background-position: 100% 50%; }
            100% { background-position: 0% 50%; }
        }
        
        .mesh-gradient {
            background: radial-gradient(at 40% 20%, rgba(79, 172, 254, 0.15) 0px, transparent 50%),
                        radial-gradient(at 80% 0%, rgba(0, 242, 254, 0.15) 0px, transparent 50%),
                        radial-gradient(at 0% 50%, rgba(79, 172, 254, 0.1) 0px, transparent 50%);
            background-size: 200% 200%;
            animation: meshMove 20s ease infinite;
        }

        .premium-glass {
            background: rgba(255, 255, 255, 0.03);
            backdrop-filter: blur(24px);
            -webkit-backdrop-filter: blur(24px);
            border: 1px solid rgba(255, 255, 255, 0.08);
            box-shadow: inset 0 1px 1px rgba(255, 255, 255, 0.1),
                        0 20px 40px rgba(0, 0, 0, 0.3);
        }

        .glass-card {
            background: rgba(255, 255, 255, 0.02);
            backdrop-filter: blur(12px);
            border: 1px solid rgba(255, 255, 255, 0.05);
            box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.05);
        }

        .input-peer:focus ~ .input-label,
        .input-peer:not(:placeholder-shown) ~ .input-label {
            transform: translateY(-1.2rem) scale(0.85);
            color: #4facfe;
        }

        .shimmer-card::before {
            content: '';
            position: absolute;
            top: 0; left: -100%; width: 50%; height: 100%;
            background: linear-gradient(to right, transparent, rgba(255,255,255,0.05), transparent);
            transform: skewX(-20deg);
            transition: 0.7s;
            z-index: 5;
            pointer-events: none;
        }
        .shimmer-card:hover::before { left: 150%; }

        .hover-lift { transition: transform 300ms var(--ease-custom), box-shadow 300ms var(--ease-custom); }
        .hover-lift:hover { transform: translateY(-6px); box-shadow: 0 20px 40px rgba(0,0,0,0.4); }
        
        .tilt-card { transition: transform 400ms cubic-bezier(0.23, 1, 0.32, 1); }
        .tilt-card:hover { transform: perspective(1000px) rotateX(2deg) rotateY(-2deg) scale3d(1.02, 1.02, 1.02); }

        .btn-gradient {
            background: var(--primary-grad);
            background-size: 200% auto;
            transition: all 0.4s ease;
        }
        .btn-gradient:hover {
            background-position: right center;
            box-shadow: 0 10px 20px rgba(79, 172, 254, 0.3);
        }
      `}} />

      <Navbar />

      {/* --- HERO SECTION --- */}
      <section className="relative w-full h-[85vh] min-h-[700px] flex flex-col items-center justify-center pt-20">
        {/* Layer 1: Base Image */}
        <div className="absolute inset-0 w-full h-full">
          <img 
            src="https://images.unsplash.com/photo-1436491865332-7a61a109cc05?q=80&w=2000&auto=format&fit=crop" 
            alt="Airport Runway" 
            className="w-full h-full object-cover object-center"
          />
        </div>
        
        {/* Layer 2: Dark Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#0a0f1c]/80 via-[#0a0f1c]/60 to-[#0a0f1c] z-0"></div>
        
        {/* Layer 3: Animated Mesh & Noise */}
        <div className="absolute inset-0 mesh-gradient opacity-80 z-0 mix-blend-screen"></div>
        <div className="absolute inset-0 noise-bg z-0"></div>

        {/* Hero Content */}
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto mb-16">
          <span className="inline-block py-1 px-3 rounded-full border border-white/10 bg-white/5 backdrop-blur-md text-slate-300 text-xs font-semibold tracking-wider uppercase mb-6 shadow-lg">
            Elevate Your Journey
          </span>
          <h1 className="text-5xl md:text-7xl font-bold text-white tracking-tight mb-6 leading-tight">
            The world is waiting.<br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#4facfe] to-[#00f2fe]">
              Find your next flight.
            </span>
          </h1>
          <p className="text-lg md:text-xl text-slate-300 font-light max-w-2xl mx-auto">
            Experience seamless booking with AI-powered insights, multi-city planning, and premium deals updated in real-time.
          </p>
        </div>
      </section>

      {/* --- SEARCH PANEL --- */}
      <SearchPanel />

      {/* --- DESTINATIONS GRID --- */}
      <section className="py-24 px-6 lg:px-8 max-w-7xl mx-auto relative">
        <div className="absolute top-1/4 left-0 w-96 h-96 bg-[#4facfe]/10 blur-[120px] rounded-full pointer-events-none -z-10"></div>
        
        <FadeInSection>
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Trending Destinations</h2>
              <p className="text-slate-400 max-w-xl">Curated locations based on your preferences and global trends. Discover places that match your vibe.</p>
            </div>
            <button className="hidden md:flex items-center gap-2 text-[#4facfe] hover:text-[#00f2fe] transition-colors font-medium group">
              View all <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </FadeInSection>

        {/* Asymmetric Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="md:col-span-1 flex flex-col gap-6">
            <FadeInSection delay={100}>
              <DestinationCard 
                title="Dubai" location="United Arab Emirates" price="450" 
                image="https://images.unsplash.com/photo-1512453979798-5ea266f8880c?q=80&w=800&auto=format&fit=crop" 
                trending 
              />
            </FadeInSection>
            <FadeInSection delay={200}>
              <DestinationCard 
                title="Maldives" location="South Asia" price="890" 
                image="https://images.unsplash.com/photo-1514282401047-d79a71a590e8?q=80&w=800&auto=format&fit=crop" 
              />
            </FadeInSection>
          </div>
          
          <div className="md:col-span-2 flex flex-col gap-6">
            <FadeInSection delay={150}>
              <DestinationCard 
                title="Tokyo" location="Japan" price="620" isLarge 
                image="https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?q=80&w=1000&auto=format&fit=crop" 
              />
            </FadeInSection>
            <div className="grid grid-cols-2 gap-6 h-64">
              <FadeInSection delay={300} className="h-full">
                <DestinationCard 
                  title="Paris" location="France" price="510" 
                  image="https://images.unsplash.com/photo-1502602868884-2a6c0e5cd2cb?q=80&w=800&auto=format&fit=crop" 
                />
              </FadeInSection>
              <FadeInSection delay={400} className="h-full">
                <DestinationCard 
                  title="Bali" location="Indonesia" price="380" 
                  image="https://images.unsplash.com/photo-1537996194471-e657df975ab4?q=80&w=800&auto=format&fit=crop" 
                />
              </FadeInSection>
            </div>
          </div>
          
          <div className="md:col-span-1 flex flex-col gap-6">
            <FadeInSection delay={200}>
              <DestinationCard 
                title="New York" location="United States" price="550" 
                image="https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?q=80&w=800&auto=format&fit=crop" 
              />
            </FadeInSection>
            <FadeInSection delay={300}>
              <DestinationCard 
                title="Santorini" location="Greece" price="720" 
                image="https://images.unsplash.com/photo-1613395877344-13d4a8e0d49e?q=80&w=800&auto=format&fit=crop" 
              />
            </FadeInSection>
          </div>
        </div>
      </section>

      {/* --- EXCLUSIVE DEALS --- */}
      <section className="py-20 bg-[#0c1222] border-y border-white/5 relative">
        <div className="absolute right-0 top-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#00f2fe]/5 blur-[150px] rounded-full pointer-events-none"></div>
        
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <FadeInSection>
            <div className="flex flex-col items-center text-center mb-16">
              <span className="text-[#4facfe] font-semibold tracking-wider uppercase text-sm mb-2 flex items-center gap-2">
                <Zap className="w-4 h-4" /> Flash Offers
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-white">Exclusive Deals</h2>
            </div>
          </FadeInSection>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <FadeInSection delay={100}>
              <DealCard 
                route="London (LHR) → Tokyo (HND)" airline="Emirates" 
                discount="25%" oldPrice="1,200" newPrice="899" 
                image="https://images.unsplash.com/photo-1533050487297-09b450131914?q=80&w=800&auto=format&fit=crop"
              />
            </FadeInSection>
            <FadeInSection delay={200}>
              <DealCard 
                route="New York (JFK) → Paris (CDG)" airline="Air France" 
                discount="15%" oldPrice="850" newPrice="720" 
                image="https://images.unsplash.com/photo-1431274172761-fca41d930114?q=80&w=800&auto=format&fit=crop"
              />
            </FadeInSection>
            <FadeInSection delay={300}>
              <DealCard 
                route="Dubai (DXB) → Maldives (MLE)" airline="Qatar Airways" 
                discount="30%" oldPrice="1,500" newPrice="1,050" 
                image="https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?q=80&w=800&auto=format&fit=crop"
              />
            </FadeInSection>
          </div>
        </div>
      </section>

      {/* --- WHY CHOOSE US --- */}
      <section className="py-24 px-6 lg:px-8 max-w-7xl mx-auto relative overflow-hidden">
        <div className="text-center mb-16">
          <FadeInSection>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Why Book With AeroSphere?</h2>
            <p className="text-slate-400 max-w-2xl mx-auto">Experience the next generation of travel booking. Smart, secure, and tailored to you.</p>
          </FadeInSection>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <FeatureTile 
            icon={Shield} title="Bank-Grade Security" delay={100}
            desc="Your data and transactions are protected by military-grade encryption. Book with absolute peace of mind."
          />
          <FeatureTile 
            icon={Clock} title="Smart Price Tracking" delay={200}
            desc="Our AI algorithms predict price drops and notify you instantly, ensuring you never overpay for a flight."
          />
          <FeatureTile 
            icon={Globe} title="Global Support 24/7" delay={300}
            desc="Travel hiccup? Our dedicated concierge team is available round-the-clock anywhere in the world."
          />
        </div>
      </section>

      {/* --- APP CTA (PARALLAX) --- */}
      <section className="py-20 px-6 lg:px-8 max-w-6xl mx-auto">
        <FadeInSection>
          <div className="relative rounded-[2.5rem] overflow-hidden bg-gradient-to-br from-[#1e293b] to-[#0a0f1c] border border-white/10 shadow-2xl flex flex-col md:flex-row items-center p-12 md:p-16">
            
            {/* Mesh Background for CTA */}
            <div className="absolute inset-0 opacity-30">
              <div className="absolute -top-40 -left-40 w-96 h-96 bg-[#4facfe] rounded-full mix-blend-screen filter blur-[100px] animate-pulse"></div>
              <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-[#00f2fe] rounded-full mix-blend-screen filter blur-[100px] animate-pulse" style={{ animationDelay: '2s' }}></div>
            </div>

            <div className="relative z-10 md:w-1/2 mb-12 md:mb-0">
              <h2 className="text-4xl font-bold text-white mb-6 leading-tight">
                Your journey in <br/> your pocket.
              </h2>
              <p className="text-slate-300 mb-8 max-w-md text-lg">
                Download the AeroSphere app for exclusive mobile-only deals, offline boarding passes, and real-time flight tracking.
              </p>
              <div className="flex gap-4">
                <button className="px-6 py-3 rounded-xl bg-white text-[#0a0f1c] font-bold hover:bg-slate-200 transition-colors flex items-center gap-2">
                   Download iOS
                </button>
                <button className="px-6 py-3 rounded-xl bg-white/10 text-white font-bold border border-white/20 hover:bg-white/20 transition-colors flex items-center gap-2">
                   Download Android
                </button>
              </div>
            </div>

            <div className="relative z-10 md:w-1/2 flex justify-center perspective-[1000px]">
               {/* Parallax Phone Mockup */}
               <div 
                 className="relative w-64 h-[500px] rounded-[3rem] border-8 border-slate-800 bg-[#0a0f1c] shadow-[0_30px_60px_rgba(0,0,0,0.6),inset_0_0_20px_rgba(255,255,255,0.1)] overflow-hidden transition-transform duration-200 ease-out"
                 style={{ transform: `translate(${mousePos.x}px, ${mousePos.y}px) rotateY(${-mousePos.x / 2}deg) rotateX(${mousePos.y / 2}deg)` }}
               >
                 {/* Notch */}
                 <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-6 bg-slate-800 rounded-b-3xl z-20"></div>
                 {/* Screen Content Mock */}
                 <img src="https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?q=80&w=400&auto=format&fit=crop" className="absolute inset-0 w-full h-1/2 object-cover opacity-60" alt="App Background" />
                 <div className="absolute inset-0 bg-gradient-to-t from-[#0a0f1c] via-[#0a0f1c]/80 to-transparent z-10"></div>
                 
                 <div className="relative z-20 p-6 pt-16 h-full flex flex-col">
                    <div className="text-white text-lg font-bold mb-4">Upcoming Flight</div>
                    <div className="glass-card rounded-2xl p-4 mb-4 border border-white/10">
                       <div className="flex justify-between items-center mb-2">
                         <span className="text-2xl font-bold text-white">JFK</span>
                         <PlaneTakeoff className="w-5 h-5 text-[#4facfe]" />
                         <span className="text-2xl font-bold text-white">CDG</span>
                       </div>
                       <div className="text-xs text-slate-400 flex justify-between">
                         <span>08:00 AM</span>
                         <span>Direct • 7h 20m</span>
                         <span>09:20 PM</span>
                       </div>
                    </div>
                    
                    <div className="mt-auto">
                       <button className="w-full py-3 rounded-xl btn-gradient text-white font-semibold text-sm">
                         View Boarding Pass
                       </button>
                    </div>
                 </div>
               </div>
               
               {/* Phone glow shadow */}
               <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-96 bg-[#4facfe]/30 blur-[80px] -z-10 rounded-full"></div>
            </div>
          </div>
        </FadeInSection>
      </section>

      {/* --- FOOTER --- */}
      <footer className="pt-20 pb-10 px-6 lg:px-8 border-t border-white/5 bg-[#050811] relative overflow-hidden">
        {/* Soft gradient divider at top of footer */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-px bg-gradient-to-r from-transparent via-[#4facfe]/50 to-transparent"></div>

        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-8 mb-16">
            <div className="col-span-2 md:col-span-2">
              <div className="flex items-center gap-2 mb-6">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-[#4facfe] to-[#00f2fe] flex items-center justify-center">
                  <PlaneTakeoff className="text-white w-4 h-4" />
                </div>
                <span className="text-xl font-bold text-white tracking-tight">Aero<span className="text-transparent bg-clip-text bg-gradient-to-r from-[#4facfe] to-[#00f2fe]">Sphere</span></span>
              </div>
              <p className="text-slate-400 text-sm leading-relaxed max-w-sm mb-8">
                Redefining the way you discover the world. Premium flight booking experiences powered by cutting-edge technology.
              </p>
              <div className="flex gap-4">
                {['Twitter', 'Instagram', 'LinkedIn'].map((social, i) => (
                  <div key={social} className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center cursor-pointer hover:bg-[#4facfe]/10 hover:border-[#4facfe]/50 hover:text-[#4facfe] transition-all duration-300 hover-lift text-slate-400">
                    <span className="text-xs font-medium">{social[0]}</span>
                  </div>
                ))}
              </div>
            </div>
            
            <div>
              <h4 className="text-white font-semibold mb-6">Explore</h4>
              <ul className="space-y-4">
                {['Destinations', 'Flight Schedules', 'Airlines', 'Travel Guides'].map(link => (
                  <li key={link}><a href="#" className="text-slate-400 text-sm hover:text-[#4facfe] transition-colors">{link}</a></li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-6">Services</h4>
              <ul className="space-y-4">
                {['Manage Booking', 'Check-in', 'Flight Status', 'Deals'].map(link => (
                  <li key={link}><a href="#" className="text-slate-400 text-sm hover:text-[#4facfe] transition-colors">{link}</a></li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-6">Company</h4>
              <ul className="space-y-4">
                {['About Us', 'Careers', 'Privacy Policy', 'Terms of Service'].map(link => (
                  <li key={link}><a href="#" className="text-slate-400 text-sm hover:text-[#4facfe] transition-colors">{link}</a></li>
                ))}
              </ul>
            </div>
          </div>

          <div className="flex flex-col md:flex-row items-center justify-between pt-8 border-t border-white/5">
            <p className="text-slate-500 text-sm mb-4 md:mb-0">
              © 2026 AeroSphere. All rights reserved.
            </p>
            <div className="flex items-center gap-6">
               <span className="text-slate-500 text-sm flex items-center gap-2 hover:text-white cursor-pointer transition-colors">
                 <Globe className="w-4 h-4" /> English (US)
               </span>
               <span className="text-slate-500 text-sm flex items-center gap-2 hover:text-white cursor-pointer transition-colors">
                 USD ($)
               </span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}