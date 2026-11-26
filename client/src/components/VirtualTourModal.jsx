import React, { useState, useRef, useEffect, useCallback } from 'react';
import {
  Compass,
  X,
  Maximize2,
  Minimize2,
  ZoomIn,
  ZoomOut,
  RotateCcw,
  Play,
  Pause,
  MapPin,
  ExternalLink,
  ChevronLeft,
  ChevronRight,
  Info,
  Layers,
  Sparkles,
  Navigation
} from 'lucide-react';

const TOUR_LOCATIONS = {
  library: {
    id: 'library',
    name: 'Vithal Gandhi Central Library',
    tagline: '70,000+ sq. ft. Knowledge & Research Sanctum',
    category: 'Academics & Research',
    image: '/resources/woxsen-library.webp',
    gps: '17.6538, 77.9220',
    area: '70,000+ sq. ft.',
    capacity: '1,200+ Readers',
    description:
      'One of India\'s largest academic libraries, the Vithal Gandhi Centre is an architectural masterpiece spanning over 70,000 sq. ft. Fully automated with RFID kiosks and self-checkout stations, it houses over 30,000 print volumes and provides digital access to 2+ million e-books, journals, and databases.',
    highlights: [
      'RFID Automated Self-Checkout',
      '2M+ Digital E-Resources & Journals',
      'Quiet Reading Lounges & Study Pods',
      'Collaborative Brainstorming Arenas'
    ],
    hotspots: [
      { id: 'bloomberg', label: 'Bloomberg Finance Lab', x: 22, y: 55, target: 'bloomberg' },
      { id: 'classrooms', label: 'Executive Classrooms', x: 76, y: 50, target: 'classrooms' }
    ],
    mapCoord: { x: 48, y: 38 }
  },
  bloomberg: {
    id: 'bloomberg',
    name: 'Bloomberg Finance Lab',
    tagline: 'South Asia\'s Premier Live Financial Trading Simulation',
    category: 'FinTech & Analytics',
    image: '/resources/woxsen-bloomberg.webp',
    gps: '17.6532, 77.9228',
    area: '3,500 sq. ft.',
    capacity: '20 Bloomberg Terminals',
    description:
      'One of the largest academic Bloomberg Finance Labs in South Asia, equipped with 20 licensed Bloomberg Terminals. Provides students with real-time global equities, forex, fixed-income, and derivatives data for hands-on market analysis and portfolio simulation.',
    highlights: [
      '20 Live Bloomberg Terminals',
      'Real-Time Equities & Forex Simulation',
      'Bloomberg Market Concepts (BMC) Prep',
      'Student Investment Fund Analytics'
    ],
    hotspots: [
      { id: 'library', label: 'Central Library', x: 18, y: 58, target: 'library' },
      { id: 'tradetower', label: 'Trade Tower Incubator', x: 82, y: 46, target: 'tradetower' }
    ],
    mapCoord: { x: 58, y: 44 }
  },
  robotics: {
    id: 'robotics',
    name: 'AI & Robotics Studio',
    tagline: 'Industry 4.0 Prototyping & Autonomous Systems',
    category: 'Technology & Engineering',
    image: '/resources/woxsen-robotics.webp',
    gps: '17.6542, 77.9231',
    area: '8,000 sq. ft.',
    capacity: '60 Engineering Researchers',
    description:
      'A cutting-edge research studio fitted with humanoid robots, industrial robotic arms, high-precision SLA/FDM 3D printers, computer vision testing tracks, and AR/VR immersive headsets for hands-on artificial intelligence and robotics experimentation.',
    highlights: [
      'Humanoid Robotics & Cobots',
      'High-Precision 3D Printers',
      'Computer Vision Rig & AR/VR Suites',
      'NVIDIA GPU Compute Clusters'
    ],
    hotspots: [
      { id: 'classrooms', label: 'Executive Classrooms', x: 24, y: 52, target: 'classrooms' },
      { id: 'sports', label: 'The League Arena', x: 76, y: 60, target: 'sports' }
    ],
    mapCoord: { x: 62, y: 32 }
  },
  sports: {
    id: 'sports',
    name: 'The League Sports Arena',
    tagline: '60-Acre Olympic-Standard Sports Infrastructure',
    category: 'Sports & Wellness',
    image: '/resources/woxsen-sports.webp',
    gps: '17.6515, 77.9210',
    area: '60 Acres',
    capacity: 'Olympic Standards',
    description:
      'A world-class sports complex featuring an ICC-standard cricket ground with day-night floodlights, FIFA-standard football pitch, 8 synthetic tennis courts, an Olympic-size swimming pool, and indoor arenas for badminton, squash, and basketball.',
    highlights: [
      'ICC-Standard Cricket Ground',
      'FIFA-Standard Football Turf',
      '8 ITF Synthetic Tennis Courts',
      'Olympic-Size Swimming Pool'
    ],
    hotspots: [
      { id: 'housing', label: 'Student Residences', x: 20, y: 45, target: 'housing' },
      { id: 'dining', label: 'Multi-Cuisine Dining', x: 80, y: 55, target: 'dining' }
    ],
    mapCoord: { x: 32, y: 72 }
  },
  classrooms: {
    id: 'classrooms',
    name: 'Executive Case-Study Classrooms',
    tagline: 'Harvard-Style Tiered Horseshoe Lecture Amphitheatres',
    category: 'Learning Spaces',
    image: '/resources/woxsen-classrooms.webp',
    gps: '17.6530, 77.9218',
    area: '2,200 sq. ft. per hall',
    capacity: '80 Students per Hall',
    description:
      'Amphitheatre-style tiered classrooms modeled after Harvard and Babson pedagogical formats. Engineered for acoustic clarity with dual laser projection, digital smartboards, and hybrid tele-presence microphones for global guest lectures.',
    highlights: [
      'Horseshoe Tiered Seating',
      'Acoustic Dampening & Dual Projection',
      'Hybrid Lecture Capture & Tele-Presence',
      'Ergonomic Swivel Executive Desks'
    ],
    hotspots: [
      { id: 'library', label: 'Central Library', x: 18, y: 48, target: 'library' },
      { id: 'robotics', label: 'AI & Robotics Studio', x: 82, y: 48, target: 'robotics' }
    ],
    mapCoord: { x: 42, y: 42 }
  },
  housing: {
    id: 'housing',
    name: 'Student Residences & Hostels',
    tagline: 'Fully Air-Conditioned Residential Suites & Community Living',
    category: 'Campus Living',
    image: '/resources/woxsen-housing.webp',
    gps: '17.6520, 77.9240',
    area: '10+ Residential Blocks',
    capacity: '3,000+ Students',
    description:
      'Modern, air-conditioned single, double, and triple-occupancy residences with attached en-suite bathrooms, ergonomic study stations, high-speed Wi-Fi, laundry facilities, 24/7 security, and dedicated recreation rooms.',
    highlights: [
      'Fully Air-Conditioned En-Suite Rooms',
      '24/7 Biometric Security & CCTV',
      'Automated Laundry Services',
      'Common Lounges & Indoor Games'
    ],
    hotspots: [
      { id: 'dining', label: 'Dining Hall', x: 28, y: 54, target: 'dining' },
      { id: 'sports', label: 'The League Arena', x: 74, y: 46, target: 'sports' }
    ],
    mapCoord: { x: 70, y: 64 }
  },
  dining: {
    id: 'dining',
    name: 'Multi-Cuisine Dining & Cafeteria',
    tagline: 'Dietitian-Curated Multi-Cuisine Food Court',
    category: 'Dining & Social',
    image: '/resources/woxsen-dining.webp',
    gps: '17.6528, 77.9235',
    area: '25,000 sq. ft.',
    capacity: '1,500 Diners',
    description:
      'A multi-level dining pavilion offering fresh, hygienic, and nutritious culinary options including North Indian, South Indian, Continental, and Asian cuisines, complemented by live food counters and campus coffee bars.',
    highlights: [
      'FSSAI A+ Certified Hygiene Standards',
      'Diverse North, South & Continental Menus',
      'Live Waffle, Chaat & Snack Counters',
      'Spacious Outdoor Patio Seating'
    ],
    hotspots: [
      { id: 'housing', label: 'Student Residences', x: 26, y: 50, target: 'housing' },
      { id: 'library', label: 'Central Library', x: 74, y: 46, target: 'library' }
    ],
    mapCoord: { x: 60, y: 58 }
  },
  tradetower: {
    id: 'tradetower',
    name: 'Trade Tower Startup Incubator',
    tagline: 'Venture Acceleration & Seed Capital Catalyst',
    category: 'Entrepreneurship',
    image: '/resources/woxsen-tradetower.webp',
    gps: '17.6540, 77.9225',
    area: '15,000 sq. ft.',
    capacity: '40+ Startups Incubated',
    description:
      'Woxsen\'s premier startup incubator fostering innovative student and alumni ventures. Provides dedicated co-working hubs, legal and patent filing mentorship, angel investment demo days, and seed funding support.',
    highlights: [
      'Seed Capital Grants for Student Ventures',
      'IP & Patent Advisory Clinic',
      'Angel Investor Pitch Days',
      'Co-Working Pods & Meeting Rooms'
    ],
    hotspots: [
      { id: 'bloomberg', label: 'Bloomberg Finance Lab', x: 28, y: 50, target: 'bloomberg' },
      { id: 'robotics', label: 'AI & Robotics Studio', x: 72, y: 50, target: 'robotics' }
    ],
    mapCoord: { x: 50, y: 26 }
  }
};

export default function VirtualTourModal({ isOpen, onClose, initialLocation = 'library' }) {
  if (!isOpen) return null;

  const [currentId, setCurrentId] = useState(initialLocation in TOUR_LOCATIONS ? initialLocation : 'library');
  const [panX, setPanX] = useState(0); // -100 to 100 percentage
  const [panY, setPanY] = useState(0);
  const [zoom, setZoom] = useState(1);
  const [isAutoRotate, setIsAutoRotate] = useState(true);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showInfo, setShowInfo] = useState(true);
  const [showMiniMap, setShowMiniMap] = useState(true);
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });

  const containerRef = useRef(null);
  const autoRotateTimerRef = useRef(null);

  const loc = TOUR_LOCATIONS[currentId] || TOUR_LOCATIONS.library;
  const locationKeys = Object.keys(TOUR_LOCATIONS);
  const currentIndex = locationKeys.indexOf(currentId);

  // Auto rotation effect
  useEffect(() => {
    if (!isAutoRotate || isDragging) return;

    autoRotateTimerRef.current = setInterval(() => {
      setPanX((prev) => {
        let next = prev + 0.15;
        if (next > 40) return -40;
        return next;
      });
    }, 40);

    return () => {
      if (autoRotateTimerRef.current) clearInterval(autoRotateTimerRef.current);
    };
  }, [isAutoRotate, isDragging]);

  // Mouse pan handlers
  const handleMouseDown = (e) => {
    if (e.button !== 0) return;
    setIsDragging(true);
    setDragStart({ x: e.clientX, y: e.clientY });
  };

  const handleMouseMove = useCallback((e) => {
    if (!isDragging) return;
    const dx = e.clientX - dragStart.x;
    const dy = e.clientY - dragStart.y;

    setPanX((prev) => Math.max(-50, Math.min(50, prev + dx * 0.12)));
    setPanY((prev) => Math.max(-30, Math.min(30, prev + dy * 0.08)));
    setDragStart({ x: e.clientX, y: e.clientY });
  }, [isDragging, dragStart]);

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  // Touch pan handlers
  const handleTouchStart = (e) => {
    if (e.touches.length === 1) {
      setIsDragging(true);
      setDragStart({ x: e.touches[0].clientX, y: e.touches[0].clientY });
    }
  };

  const handleTouchMove = (e) => {
    if (!isDragging || e.touches.length !== 1) return;
    const dx = e.touches[0].clientX - dragStart.x;
    const dy = e.touches[0].clientY - dragStart.y;
    setPanX((prev) => Math.max(-50, Math.min(50, prev + dx * 0.15)));
    setPanY((prev) => Math.max(-30, Math.min(30, prev + dy * 0.1)));
    setDragStart({ x: e.touches[0].clientX, y: e.touches[0].clientY });
  };

  const handleTouchEnd = () => {
    setIsDragging(false);
  };

  const handleNext = () => {
    const nextIdx = (currentIndex + 1) % locationKeys.length;
    setCurrentId(locationKeys[nextIdx]);
    setPanX(0);
    setPanY(0);
  };

  const handlePrev = () => {
    const prevIdx = (currentIndex - 1 + locationKeys.length) % locationKeys.length;
    setCurrentId(locationKeys[prevIdx]);
    setPanX(0);
    setPanY(0);
  };

  const toggleFullscreen = () => {
    if (!containerRef.current) return;
    if (!document.fullscreenElement) {
      containerRef.current.requestFullscreen().catch(() => {});
      setIsFullscreen(true);
    } else {
      document.exitFullscreen().catch(() => {});
      setIsFullscreen(false);
    }
  };

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 120,
        background: 'rgba(5, 7, 15, 0.92)',
        backdropFilter: 'blur(12px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: isFullscreen ? 0 : '16px'
      }}
      onMouseUp={handleMouseUp}
    >
      <div
        ref={containerRef}
        style={{
          width: '100%',
          maxWidth: isFullscreen ? '100vw' : '1240px',
          height: isFullscreen ? '100vh' : '90vh',
          background: '#090d16',
          borderRadius: isFullscreen ? 0 : '20px',
          border: isFullscreen ? 'none' : '1px solid rgba(255, 255, 255, 0.12)',
          boxShadow: '0 25px 60px rgba(0, 0, 0, 0.7)',
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
          position: 'relative'
        }}
      >
        {/* Top Floating Control Bar */}
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            padding: '16px 20px',
            background: 'linear-gradient(180deg, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0) 100%)',
            zIndex: 15,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            pointerEvents: 'auto'
          }}
        >
          {/* Title & Badge */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div
              style={{
                width: '38px',
                height: '38px',
                borderRadius: '10px',
                background: 'linear-gradient(135deg, #ec4899, #8b5cf6)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'white',
                boxShadow: '0 4px 12px rgba(236, 72, 153, 0.35)'
              }}
            >
              <Compass size={22} className="spin-slow" />
            </div>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span
                  style={{
                    fontSize: '11px',
                    fontWeight: '800',
                    letterSpacing: '0.8px',
                    textTransform: 'uppercase',
                    color: '#ec4899',
                    background: 'rgba(236, 72, 153, 0.15)',
                    padding: '2px 8px',
                    borderRadius: '6px'
                  }}
                >
                  {loc.category}
                </span>
                <span style={{ fontSize: '12px', color: '#94a3b8' }}>
                  ({currentIndex + 1} of {locationKeys.length})
                </span>
              </div>
              <h2 style={{ fontSize: '18px', fontWeight: '800', color: '#f8fafc', margin: 0, textShadow: '0 2px 6px rgba(0,0,0,0.8)' }}>
                {loc.name}
              </h2>
            </div>
          </div>

          {/* Viewer Tools */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <button
              onClick={() => setIsAutoRotate(!isAutoRotate)}
              title={isAutoRotate ? 'Pause 360° Auto-Pan' : 'Play 360° Auto-Pan'}
              style={{
                background: isAutoRotate ? 'rgba(236, 72, 153, 0.25)' : 'rgba(255, 255, 255, 0.08)',
                border: '1px solid ' + (isAutoRotate ? 'rgba(236, 72, 153, 0.5)' : 'rgba(255, 255, 255, 0.12)'),
                color: isAutoRotate ? '#f472b6' : '#cbd5e1',
                padding: '8px 12px',
                borderRadius: '10px',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                fontSize: '12px',
                fontWeight: '600',
                backdropFilter: 'blur(8px)'
              }}
            >
              {isAutoRotate ? <Pause size={15} /> : <Play size={15} />}
              <span className="hidden-mobile">{isAutoRotate ? 'Auto-Pan On' : 'Auto-Pan Off'}</span>
            </button>

            <button
              onClick={() => setZoom((prev) => Math.min(1.6, prev + 0.15))}
              title="Zoom In"
              style={{
                background: 'rgba(255, 255, 255, 0.08)',
                border: '1px solid rgba(255, 255, 255, 0.12)',
                color: '#cbd5e1',
                padding: '8px',
                borderRadius: '10px',
                cursor: 'pointer'
              }}
            >
              <ZoomIn size={16} />
            </button>

            <button
              onClick={() => setZoom((prev) => Math.max(0.9, prev - 0.15))}
              title="Zoom Out"
              style={{
                background: 'rgba(255, 255, 255, 0.08)',
                border: '1px solid rgba(255, 255, 255, 0.12)',
                color: '#cbd5e1',
                padding: '8px',
                borderRadius: '10px',
                cursor: 'pointer'
              }}
            >
              <ZoomOut size={16} />
            </button>

            <button
              onClick={() => {
                setPanX(0);
                setPanY(0);
                setZoom(1);
              }}
              title="Reset View"
              style={{
                background: 'rgba(255, 255, 255, 0.08)',
                border: '1px solid rgba(255, 255, 255, 0.12)',
                color: '#cbd5e1',
                padding: '8px',
                borderRadius: '10px',
                cursor: 'pointer'
              }}
            >
              <RotateCcw size={16} />
            </button>

            <button
              onClick={() => setShowInfo(!showInfo)}
              title="Toggle Facility Specs"
              style={{
                background: showInfo ? 'rgba(59, 130, 246, 0.25)' : 'rgba(255, 255, 255, 0.08)',
                border: '1px solid ' + (showInfo ? 'rgba(59, 130, 246, 0.5)' : 'rgba(255, 255, 255, 0.12)'),
                color: showInfo ? '#60a5fa' : '#cbd5e1',
                padding: '8px',
                borderRadius: '10px',
                cursor: 'pointer'
              }}
            >
              <Info size={16} />
            </button>

            <button
              onClick={() => setShowMiniMap(!showMiniMap)}
              title="Toggle Campus Radar Map"
              style={{
                background: showMiniMap ? 'rgba(16, 185, 129, 0.25)' : 'rgba(255, 255, 255, 0.08)',
                border: '1px solid ' + (showMiniMap ? 'rgba(16, 185, 129, 0.5)' : 'rgba(255, 255, 255, 0.12)'),
                color: showMiniMap ? '#34d399' : '#cbd5e1',
                padding: '8px',
                borderRadius: '10px',
                cursor: 'pointer'
              }}
            >
              <Layers size={16} />
            </button>

            <button
              onClick={toggleFullscreen}
              title={isFullscreen ? 'Exit Fullscreen' : 'Enter Fullscreen'}
              style={{
                background: 'rgba(255, 255, 255, 0.08)',
                border: '1px solid rgba(255, 255, 255, 0.12)',
                color: '#cbd5e1',
                padding: '8px',
                borderRadius: '10px',
                cursor: 'pointer'
              }}
            >
              {isFullscreen ? <Minimize2 size={16} /> : <Maximize2 size={16} />}
            </button>

            <button
              onClick={onClose}
              title="Close Tour"
              style={{
                background: 'rgba(239, 68, 68, 0.15)',
                border: '1px solid rgba(239, 68, 68, 0.35)',
                color: '#f87171',
                padding: '8px',
                borderRadius: '10px',
                cursor: 'pointer'
              }}
            >
              <X size={16} />
            </button>
          </div>
        </div>

        {/* Panoramic Scene Viewport */}
        <div
          style={{
            flex: 1,
            position: 'relative',
            overflow: 'hidden',
            cursor: isDragging ? 'grabbing' : 'grab',
            userSelect: 'none'
          }}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
        >
          {/* Panoramic Image Canvas with 3D perspective / transform */}
          <div
            style={{
              position: 'absolute',
              inset: '-15%',
              width: '130%',
              height: '130%',
              transform: `translate3d(${panX * 1.5}px, ${panY * 1.2}px, 0) scale(${zoom})`,
              transition: isDragging ? 'none' : 'transform 0.4s cubic-bezier(0.25, 1, 0.5, 1)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}
          >
            <img
              src={loc.image}
              alt={loc.name}
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                pointerEvents: 'none',
                filter: 'brightness(0.96) contrast(1.05)'
              }}
              draggable={false}
            />

            {/* Hotspots Overlay */}
            {loc.hotspots &&
              loc.hotspots.map((hs) => {
                const targetLoc = TOUR_LOCATIONS[hs.target];
                return (
                  <button
                    key={hs.id}
                    onClick={(e) => {
                      e.stopPropagation();
                      setCurrentId(hs.target);
                      setPanX(0);
                      setPanY(0);
                    }}
                    title={`Teleport to: ${hs.label}`}
                    style={{
                      position: 'absolute',
                      left: `${hs.x}%`,
                      top: `${hs.y}%`,
                      transform: 'translate(-50%, -50%)',
                      background: 'rgba(15, 23, 42, 0.85)',
                      border: '2px solid #ec4899',
                      borderRadius: '30px',
                      padding: '8px 14px',
                      color: 'white',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px',
                      cursor: 'pointer',
                      boxShadow: '0 0 20px rgba(236, 72, 153, 0.7), 0 4px 10px rgba(0,0,0,0.5)',
                      backdropFilter: 'blur(8px)',
                      pointerEvents: 'auto',
                      transition: 'transform 0.2s, background 0.2s',
                      animation: 'pulseGlow 2.5s infinite'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.transform = 'translate(-50%, -50%) scale(1.1)';
                      e.currentTarget.style.background = '#ec4899';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.transform = 'translate(-50%, -50%) scale(1)';
                      e.currentTarget.style.background = 'rgba(15, 23, 42, 0.85)';
                    }}
                  >
                    <span
                      style={{
                        width: '10px',
                        height: '10px',
                        borderRadius: '50%',
                        background: '#34d399',
                        boxShadow: '0 0 8px #34d399'
                      }}
                    />
                    <span style={{ fontSize: '12px', fontWeight: '700', whiteSpace: 'nowrap' }}>
                      {hs.label}
                    </span>
                    <Sparkles size={13} style={{ color: '#f472b6' }} />
                  </button>
                );
              })}
          </div>

          {/* Quick Prev / Next Overlay Arrows */}
          <button
            onClick={handlePrev}
            title="Previous Location"
            style={{
              position: 'absolute',
              left: '16px',
              top: '50%',
              transform: 'translateY(-50%)',
              width: '44px',
              height: '44px',
              borderRadius: '50%',
              background: 'rgba(15, 23, 42, 0.75)',
              border: '1px solid rgba(255, 255, 255, 0.2)',
              color: 'white',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              zIndex: 10,
              backdropFilter: 'blur(8px)',
              transition: 'transform 0.2s, background 0.2s'
            }}
            onMouseEnter={(e) => (e.currentTarget.style.background = 'rgba(236, 72, 153, 0.8)')}
            onMouseLeave={(e) => (e.currentTarget.style.background = 'rgba(15, 23, 42, 0.75)')}
          >
            <ChevronLeft size={24} />
          </button>

          <button
            onClick={handleNext}
            title="Next Location"
            style={{
              position: 'absolute',
              right: '16px',
              top: '50%',
              transform: 'translateY(-50%)',
              width: '44px',
              height: '44px',
              borderRadius: '50%',
              background: 'rgba(15, 23, 42, 0.75)',
              border: '1px solid rgba(255, 255, 255, 0.2)',
              color: 'white',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              zIndex: 10,
              backdropFilter: 'blur(8px)',
              transition: 'transform 0.2s, background 0.2s'
            }}
            onMouseEnter={(e) => (e.currentTarget.style.background = 'rgba(236, 72, 153, 0.8)')}
            onMouseLeave={(e) => (e.currentTarget.style.background = 'rgba(15, 23, 42, 0.75)')}
          >
            <ChevronRight size={24} />
          </button>

          {/* Interactive Mini-Map Overlay */}
          {showMiniMap && (
            <div
              style={{
                position: 'absolute',
                top: '80px',
                right: '20px',
                width: '210px',
                background: 'rgba(10, 15, 26, 0.88)',
                border: '1px solid rgba(255, 255, 255, 0.15)',
                borderRadius: '14px',
                padding: '12px',
                boxShadow: '0 10px 30px rgba(0,0,0,0.6)',
                backdropFilter: 'blur(10px)',
                zIndex: 12
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  marginBottom: '8px'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <Navigation size={13} style={{ color: '#38bdf8' }} />
                  <span style={{ fontSize: '11px', fontWeight: '800', color: '#e2e8f0', textTransform: 'uppercase' }}>
                    Campus Radar
                  </span>
                </div>
                <span style={{ fontSize: '10px', color: '#94a3b8' }}>200 Acres</span>
              </div>

              {/* Schematic Map Canvas */}
              <div
                style={{
                  position: 'relative',
                  width: '100%',
                  height: '130px',
                  background: 'radial-gradient(ellipse at center, #1e293b 0%, #0f172a 100%)',
                  borderRadius: '8px',
                  border: '1px dashed rgba(255, 255, 255, 0.12)',
                  overflow: 'hidden'
                }}
              >
                {/* Master Plan Zones Outline */}
                <div
                  style={{
                    position: 'absolute',
                    inset: '10px',
                    border: '1px solid rgba(56, 189, 248, 0.15)',
                    borderRadius: '6px'
                  }}
                />

                {/* Radar sweep line */}
                <div
                  style={{
                    position: 'absolute',
                    top: '50%',
                    left: '50%',
                    width: '70px',
                    height: '70px',
                    marginTop: '-35px',
                    marginLeft: '-35px',
                    borderRadius: '50%',
                    border: '1px solid rgba(56, 189, 248, 0.25)',
                    pointerEvents: 'none'
                  }}
                />

                {/* Location Map Pins */}
                {Object.values(TOUR_LOCATIONS).map((p) => {
                  const isActive = p.id === currentId;
                  return (
                    <button
                      key={p.id}
                      onClick={() => {
                        setCurrentId(p.id);
                        setPanX(0);
                        setPanY(0);
                      }}
                      title={p.name}
                      style={{
                        position: 'absolute',
                        left: `${p.mapCoord.x}%`,
                        top: `${p.mapCoord.y}%`,
                        transform: 'translate(-50%, -50%)',
                        width: isActive ? '14px' : '9px',
                        height: isActive ? '14px' : '9px',
                        borderRadius: '50%',
                        background: isActive ? '#ec4899' : '#38bdf8',
                        border: isActive ? '2px solid white' : '1px solid rgba(255,255,255,0.6)',
                        boxShadow: isActive ? '0 0 10px #ec4899' : 'none',
                        cursor: 'pointer',
                        padding: 0,
                        zIndex: isActive ? 5 : 2,
                        transition: 'all 0.2s'
                      }}
                    />
                  );
                })}
              </div>

              <div style={{ marginTop: '8px', fontSize: '10.5px', color: '#94a3b8', textAlign: 'center' }}>
                <span style={{ color: '#ec4899', fontWeight: '700' }}>●</span> Current:{' '}
                <strong style={{ color: '#f1f5f9' }}>{loc.name.split(' ')[0]}</strong>
              </div>
            </div>
          )}

          {/* Location Info Drawer / Spec Card */}
          {showInfo && (
            <div
              style={{
                position: 'absolute',
                left: '20px',
                bottom: '100px',
                maxWidth: '430px',
                background: 'rgba(10, 15, 26, 0.92)',
                border: '1px solid rgba(255, 255, 255, 0.15)',
                borderRadius: '16px',
                padding: '16px',
                boxShadow: '0 15px 40px rgba(0,0,0,0.65)',
                backdropFilter: 'blur(12px)',
                zIndex: 12
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
                <span style={{ fontSize: '11px', fontWeight: '800', color: '#38bdf8', letterSpacing: '0.5px' }}>
                  CAMPUS FACILITY SPECIFICATION
                </span>
                <span style={{ fontSize: '11px', color: '#94a3b8' }}>
                  GPS: {loc.gps}
                </span>
              </div>

              <p style={{ fontSize: '12.5px', color: '#cbd5e1', lineHeight: '1.5', margin: '0 0 12px 0' }}>
                {loc.description}
              </p>

              {/* Stats Grid */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px', marginBottom: '12px' }}>
                <div style={{ background: 'rgba(255, 255, 255, 0.05)', padding: '6px 10px', borderRadius: '8px' }}>
                  <span style={{ fontSize: '10px', color: '#94a3b8', display: 'block' }}>Built-Up Area</span>
                  <strong style={{ fontSize: '12px', color: '#f8fafc' }}>{loc.area}</strong>
                </div>
                <div style={{ background: 'rgba(255, 255, 255, 0.05)', padding: '6px 10px', borderRadius: '8px' }}>
                  <span style={{ fontSize: '10px', color: '#94a3b8', display: 'block' }}>Capacity / Scale</span>
                  <strong style={{ fontSize: '12px', color: '#f8fafc' }}>{loc.capacity}</strong>
                </div>
              </div>

              {/* Highlight Badges */}
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '5px', marginBottom: '12px' }}>
                {loc.highlights.map((h, idx) => (
                  <span
                    key={idx}
                    style={{
                      fontSize: '10.5px',
                      background: 'rgba(236, 72, 153, 0.12)',
                      border: '1px solid rgba(236, 72, 153, 0.3)',
                      color: '#f472b6',
                      padding: '3px 7px',
                      borderRadius: '6px',
                      fontWeight: '600'
                    }}
                  >
                    ✓ {h}
                  </span>
                ))}
              </div>

              {/* Direct Action Links */}
              <div style={{ display: 'flex', gap: '8px' }}>
                <a
                  href={`https://maps.google.com/?q=${encodeURIComponent(loc.gps)}`}
                  target="_blank"
                  rel="noreferrer"
                  style={{
                    flex: 1,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '6px',
                    padding: '8px',
                    borderRadius: '8px',
                    background: 'rgba(56, 189, 248, 0.15)',
                    border: '1px solid rgba(56, 189, 248, 0.35)',
                    color: '#38bdf8',
                    fontSize: '11.5px',
                    fontWeight: '700',
                    textDecoration: 'none'
                  }}
                >
                  <MapPin size={13} />
                  Google Maps GPS
                </a>

                <a
                  href="https://woxsen.edu.in/campus-life/"
                  target="_blank"
                  rel="noreferrer"
                  style={{
                    flex: 1,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '6px',
                    padding: '8px',
                    borderRadius: '8px',
                    background: 'linear-gradient(135deg, #ec4899, #8b5cf6)',
                    color: 'white',
                    fontSize: '11.5px',
                    fontWeight: '700',
                    textDecoration: 'none'
                  }}
                >
                  Official Walkthrough
                  <ExternalLink size={12} />
                </a>
              </div>
            </div>
          )}

          {/* Drag instruction pill */}
          <div
            style={{
              position: 'absolute',
              bottom: '96px',
              left: '50%',
              transform: 'translateX(-50%)',
              background: 'rgba(0, 0, 0, 0.65)',
              border: '1px solid rgba(255, 255, 255, 0.15)',
              borderRadius: '20px',
              padding: '5px 14px',
              color: '#94a3b8',
              fontSize: '11px',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              pointerEvents: 'none',
              backdropFilter: 'blur(6px)'
            }}
          >
            <span>↔ Click and drag or swipe to pan 360° view</span>
          </div>
        </div>

        {/* Bottom Thumbnail Navigation Carousel */}
        <div
          style={{
            padding: '12px 18px',
            background: 'rgba(5, 7, 15, 0.95)',
            borderTop: '1px solid rgba(255, 255, 255, 0.1)',
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            overflowX: 'auto',
            zIndex: 15
          }}
        >
          {locationKeys.map((key) => {
            const item = TOUR_LOCATIONS[key];
            const isSelected = key === currentId;
            return (
              <button
                key={key}
                onClick={() => {
                  setCurrentId(key);
                  setPanX(0);
                  setPanY(0);
                }}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  padding: '6px 10px',
                  borderRadius: '10px',
                  background: isSelected
                    ? 'linear-gradient(135deg, rgba(236, 72, 153, 0.3), rgba(139, 92, 246, 0.3))'
                    : 'rgba(255, 255, 255, 0.04)',
                  border: isSelected
                    ? '1.5px solid #ec4899'
                    : '1px solid rgba(255, 255, 255, 0.08)',
                  cursor: 'pointer',
                  flexShrink: 0,
                  transition: 'all 0.2s',
                  textAlign: 'left'
                }}
              >
                <img
                  src={item.image}
                  alt={item.name}
                  style={{
                    width: '38px',
                    height: '28px',
                    borderRadius: '6px',
                    objectFit: 'cover'
                  }}
                />
                <div>
                  <strong
                    style={{
                      display: 'block',
                      fontSize: '11.5px',
                      color: isSelected ? '#f472b6' : '#e2e8f0',
                      whiteSpace: 'nowrap'
                    }}
                  >
                    {item.name}
                  </strong>
                  <span style={{ fontSize: '9.5px', color: '#94a3b8' }}>{item.category}</span>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
