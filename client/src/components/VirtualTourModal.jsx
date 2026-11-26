import React, { useState, useRef, useEffect, useCallback } from 'react';
import * as THREE from 'three';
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
  Navigation,
  Volume2,
  VolumeX,
  Smartphone,
  Eye,
  Crosshair,
  Film
} from 'lucide-react';

// ============================================================================
// 8 AUTHENTIC WOXSEN UNIVERSITY LOCATIONS WITH 3D SPHERICAL HOTSPOTS (YAW, PITCH)
// ============================================================================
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
    initialYaw: 0,
    initialPitch: 0,
    description:
      'One of India\'s largest academic libraries, the Vithal Gandhi Centre is an architectural landmark spanning over 70,000 sq. ft. Fully automated with RFID kiosks and self-checkout stations, it houses over 30,000 print volumes and provides digital access to 2+ million e-books, journals, and Bloomberg databases.',
    highlights: [
      'RFID Automated Self-Checkout',
      '2M+ Digital E-Resources & Journals',
      'Quiet Reading Lounges & Study Pods',
      'Collaborative Brainstorming Arenas'
    ],
    // 3D Spherical Hotspots in Yaw & Pitch angles (-180 to +180 deg)
    hotspots: [
      { id: 'bloomberg', label: 'Bloomberg Finance Lab', yaw: 48, pitch: -4, target: 'bloomberg' },
      { id: 'classrooms', label: 'Executive Classrooms', yaw: -65, pitch: -2, target: 'classrooms' },
      { id: 'tradetower', label: 'Trade Tower Incubator', yaw: 135, pitch: 3, target: 'tradetower' }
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
    initialYaw: 15,
    initialPitch: -2,
    description:
      'One of South Asia\'s largest academic Bloomberg Finance Labs, equipped with 20 licensed Bloomberg Terminals. Provides students with real-time global equities, forex, fixed-income, and derivatives feeds for hands-on market analytics and portfolio simulation.',
    highlights: [
      '20 Live Bloomberg Terminals',
      'Real-Time Equities & Forex Simulation',
      'Bloomberg Market Concepts (BMC) Prep',
      'Student Investment Fund Analytics'
    ],
    hotspots: [
      { id: 'library', label: 'Central Library', yaw: -50, pitch: -3, target: 'library' },
      { id: 'tradetower', label: 'Trade Tower Incubator', yaw: 75, pitch: -1, target: 'tradetower' },
      { id: 'classrooms', label: 'Executive Classrooms', yaw: -140, pitch: 0, target: 'classrooms' }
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
    initialYaw: -20,
    initialPitch: 0,
    description:
      'A cutting-edge research studio fitted with humanoid robots, industrial robotic arms, high-precision SLA/FDM 3D printers, computer vision testing tracks, and AR/VR immersive headsets for hands-on artificial intelligence and robotics experimentation.',
    highlights: [
      'Humanoid Robotics & Cobots',
      'High-Precision 3D Printers',
      'Computer Vision Rig & AR/VR Suites',
      'NVIDIA GPU Compute Clusters'
    ],
    hotspots: [
      { id: 'classrooms', label: 'Executive Classrooms', yaw: -70, pitch: -2, target: 'classrooms' },
      { id: 'sports', label: 'The League Arena', yaw: 85, pitch: -4, target: 'sports' },
      { id: 'tradetower', label: 'Trade Tower Incubator', yaw: 160, pitch: 2, target: 'tradetower' }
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
    initialYaw: 30,
    initialPitch: -5,
    description:
      'A world-class sports complex featuring an ICC-standard cricket ground with day-night floodlights, FIFA-standard football pitch, 8 synthetic tennis courts, an Olympic-size swimming pool, and indoor arenas for badminton, squash, and basketball.',
    highlights: [
      'ICC-Standard Cricket Ground',
      'FIFA-Standard Football Turf',
      '8 ITF Synthetic Tennis Courts',
      'Olympic-Size Swimming Pool'
    ],
    hotspots: [
      { id: 'housing', label: 'Student Residences', yaw: -60, pitch: 0, target: 'housing' },
      { id: 'dining', label: 'Multi-Cuisine Dining', yaw: 70, pitch: -3, target: 'dining' },
      { id: 'robotics', label: 'AI & Robotics Studio', yaw: 140, pitch: 2, target: 'robotics' }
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
    initialYaw: 0,
    initialPitch: -6,
    description:
      'Amphitheatre-style tiered classrooms modeled after Harvard and Babson pedagogical formats. Engineered for acoustic clarity with dual laser projection, digital smartboards, and hybrid tele-presence microphones for global guest lectures.',
    highlights: [
      'Horseshoe Tiered Seating',
      'Acoustic Dampening & Dual Projection',
      'Hybrid Lecture Capture & Tele-Presence',
      'Ergonomic Swivel Executive Desks'
    ],
    hotspots: [
      { id: 'library', label: 'Central Library', yaw: -55, pitch: -2, target: 'library' },
      { id: 'robotics', label: 'AI & Robotics Studio', yaw: 65, pitch: -1, target: 'robotics' },
      { id: 'bloomberg', label: 'Bloomberg Finance Lab', yaw: 125, pitch: 0, target: 'bloomberg' }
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
    initialYaw: 10,
    initialPitch: 0,
    description:
      'Modern, air-conditioned single, double, and triple-occupancy residences with attached en-suite bathrooms, ergonomic study stations, high-speed Wi-Fi, laundry facilities, 24/7 security, and dedicated recreation rooms.',
    highlights: [
      'Fully Air-Conditioned En-Suite Rooms',
      '24/7 Biometric Security & CCTV',
      'Automated Laundry Services',
      'Common Lounges & Indoor Games'
    ],
    hotspots: [
      { id: 'dining', label: 'Multi-Cuisine Dining', yaw: -50, pitch: -3, target: 'dining' },
      { id: 'sports', label: 'The League Arena', yaw: 75, pitch: -2, target: 'sports' }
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
    initialYaw: -10,
    initialPitch: -4,
    description:
      'A multi-level dining pavilion offering fresh, hygienic, and nutritious culinary options including North Indian, South Indian, Continental, and Asian cuisines, complemented by live food counters and campus coffee bars.',
    highlights: [
      'FSSAI A+ Certified Hygiene Standards',
      'Diverse North, South & Continental Menus',
      'Live Waffle, Chaat & Snack Counters',
      'Spacious Outdoor Patio Seating'
    ],
    hotspots: [
      { id: 'housing', label: 'Student Residences', yaw: -60, pitch: 0, target: 'housing' },
      { id: 'library', label: 'Central Library', yaw: 70, pitch: -1, target: 'library' },
      { id: 'sports', label: 'The League Arena', yaw: -150, pitch: -3, target: 'sports' }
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
    initialYaw: 0,
    initialPitch: 0,
    description:
      'Woxsen\'s premier startup incubator fostering innovative student and alumni ventures. Provides dedicated co-working hubs, legal and patent filing mentorship, angel investment demo days, and seed funding support.',
    highlights: [
      'Seed Capital Grants for Student Ventures',
      'IP & Patent Advisory Clinic',
      'Angel Investor Pitch Days',
      'Co-Working Pods & Meeting Rooms'
    ],
    hotspots: [
      { id: 'bloomberg', label: 'Bloomberg Finance Lab', yaw: -45, pitch: -2, target: 'bloomberg' },
      { id: 'robotics', label: 'AI & Robotics Studio', yaw: 60, pitch: 0, target: 'robotics' },
      { id: 'library', label: 'Central Library', yaw: -130, pitch: -1, target: 'library' }
    ],
    mapCoord: { x: 50, y: 26 }
  }
};

export default function VirtualTourModal({ isOpen, onClose, initialLocation = 'library' }) {
  if (!isOpen) return null;

  const [currentId, setCurrentId] = useState(initialLocation in TOUR_LOCATIONS ? initialLocation : 'library');
  const [isAutoRotate, setIsAutoRotate] = useState(true);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showInfo, setShowInfo] = useState(true);
  const [showMiniMap, setShowMiniMap] = useState(true);
  const [audioEnabled, setAudioEnabled] = useState(false);
  const [gyroEnabled, setGyroEnabled] = useState(false);
  const [currentHeading, setCurrentHeading] = useState(0); // 0-360 degrees
  const [currentPitch, setCurrentPitch] = useState(0); // -85 to +85 degrees
  const [currentFov, setCurrentFov] = useState(75);
  const [projectedHotspots, setProjectedHotspots] = useState([]);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [showDroneVideo, setShowDroneVideo] = useState(false);

  const containerRef = useRef(null);
  const canvasMountRef = useRef(null);

  // Three.js internal references
  const threeRef = useRef({
    scene: null,
    camera: null,
    renderer: null,
    sphereMesh: null,
    nadirMesh: null,
    textureLoader: null,
    cachedTextures: {},
    lon: 0,
    lat: 0,
    targetLon: 0,
    targetLat: 0,
    targetFov: 75,
    isUserInteracting: false,
    onPointerDownPointerX: 0,
    onPointerDownPointerY: 0,
    onPointerDownLon: 0,
    onPointerDownLat: 0,
    velLon: 0,
    velLat: 0,
    reqId: null
  });

  const loc = TOUR_LOCATIONS[currentId] || TOUR_LOCATIONS.library;
  const locationKeys = Object.keys(TOUR_LOCATIONS);
  const currentIndex = locationKeys.indexOf(currentId);

  // Synthesize gentle spatial chime when switching rooms
  const playRoomArrivalChime = useCallback(() => {
    if (!audioEnabled || typeof window === 'undefined') return;
    try {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (!AudioContext) return;
      const ctx = new AudioContext();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(523.25, ctx.currentTime); // C5
      osc.frequency.exponentialRampToValueAtTime(659.25, ctx.currentTime + 0.15); // E5
      osc.frequency.exponentialRampToValueAtTime(783.99, ctx.currentTime + 0.35); // G5

      gain.gain.setValueAtTime(0.08, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.7);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.75);
    } catch (e) {
      // AudioContext might be blocked until user gesture
    }
  }, [audioEnabled]);

  // ============================================================================
  // THREE.JS SPHERICAL PANORAMA ENGINE INITIALIZATION
  // ============================================================================
  useEffect(() => {
    if (!canvasMountRef.current) return;

    const width = canvasMountRef.current.clientWidth || window.innerWidth;
    const height = canvasMountRef.current.clientHeight || window.innerHeight;

    // 1. Scene & Camera
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x05070f);

    const camera = new THREE.PerspectiveCamera(75, width / height, 0.1, 2000);
    camera.target = new THREE.Vector3(0, 0, 0);

    // 2. WebGL Renderer
    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: false,
      powerPreference: 'high-performance'
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.outputColorSpace = THREE.SRGBColorSpace;

    // Clean previous canvases if any
    while (canvasMountRef.current.firstChild) {
      canvasMountRef.current.removeChild(canvasMountRef.current.firstChild);
    }
    canvasMountRef.current.appendChild(renderer.domElement);

    // 3. Texture Loader
    const textureLoader = new THREE.TextureLoader();

    // 4. Inverted Panoramic Sphere Geometry
    const sphereGeometry = new THREE.SphereGeometry(500, 60, 40);
    // Invert geometry on the X axis so face normals point inward towards camera
    sphereGeometry.scale(-1, 1, 1);

    const sphereMaterial = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      side: THREE.FrontSide
    });

    const sphereMesh = new THREE.Mesh(sphereGeometry, sphereMaterial);
    scene.add(sphereMesh);

    // 5. Official Woxsen Nadir Ground Patch (Looking Straight Down)
    // In professional virtual tours, a circular branded logo covers the tripod floor at -90 deg pitch
    const nadirTexture = textureLoader.load('/resources/logo_without.png');
    nadirTexture.colorSpace = THREE.SRGBColorSpace;
    const nadirGeometry = new THREE.CircleGeometry(110, 32);
    const nadirMaterial = new THREE.MeshBasicMaterial({
      map: nadirTexture,
      transparent: true,
      opacity: 0.85,
      side: THREE.DoubleSide
    });
    const nadirMesh = new THREE.Mesh(nadirGeometry, nadirMaterial);
    nadirMesh.position.set(0, -485, 0);
    nadirMesh.rotation.x = -Math.PI / 2;
    scene.add(nadirMesh);

    // 6. Store in ref
    const t = threeRef.current;
    t.scene = scene;
    t.camera = camera;
    t.renderer = renderer;
    t.sphereMesh = sphereMesh;
    t.nadirMesh = nadirMesh;
    t.textureLoader = textureLoader;
    t.lon = loc.initialYaw || 0;
    t.lat = loc.initialPitch || 0;
    t.targetLon = t.lon;
    t.targetLat = t.lat;
    t.targetFov = 75;

    // 7. Load Initial Texture
    loadSphereTexture(loc.image);

    // 8. Animation & Render Loop
    let lastTime = performance.now();

    const animate = () => {
      t.reqId = requestAnimationFrame(animate);

      const now = performance.now();
      const delta = (now - lastTime) / 1000;
      lastTime = now;

      // Auto-rotation when user is not dragging
      if (isAutoRotate && !t.isUserInteracting) {
        t.targetLon += 0.08;
      }

      // Smooth damping / interpolation towards target angles
      if (!t.isUserInteracting) {
        t.targetLon += t.velLon;
        t.targetLat += t.velLat;
        t.velLon *= 0.92;
        t.velLat *= 0.92;
      }

      // Clamp pitch to prevent pole inversion (-85° to +85°)
      t.targetLat = Math.max(-85, Math.min(85, t.targetLat));

      // Continuous wrap on longitude (0° to 360°)
      t.lon += (t.targetLon - t.lon) * 0.12;
      t.lat += (t.targetLat - t.lat) * 0.12;

      // Smooth FOV interpolation
      camera.fov += (t.targetFov - camera.fov) * 0.12;
      camera.updateProjectionMatrix();

      // Convert spherical coordinates (lon, lat) to 3D Cartesian coordinates
      const phi = THREE.MathUtils.degToRad(90 - t.lat);
      const theta = THREE.MathUtils.degToRad(t.lon);

      camera.target.x = 500 * Math.sin(phi) * Math.cos(theta);
      camera.target.y = 500 * Math.cos(phi);
      camera.target.z = 500 * Math.sin(phi) * Math.sin(theta);
      camera.lookAt(camera.target);

      // Render 3D Scene
      renderer.render(scene, camera);

      // Update UI Telemetry (Heading, Pitch, FOV)
      const normalizedLon = Math.round(((t.lon % 360) + 360) % 360);
      setCurrentHeading(normalizedLon);
      setCurrentPitch(Math.round(t.lat));
      setCurrentFov(Math.round(camera.fov));

      // Project 3D Hotspots into 2D Screen Space
      projectHotspots();
    };

    animate();

    // 9. Resize Listener
    const handleResize = () => {
      if (!canvasMountRef.current) return;
      const w = canvasMountRef.current.clientWidth;
      const h = canvasMountRef.current.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener('resize', handleResize);

    // Cleanup
    return () => {
      window.removeEventListener('resize', handleResize);
      if (t.reqId) cancelAnimationFrame(t.reqId);
      if (renderer.domElement && renderer.domElement.parentNode) {
        renderer.domElement.parentNode.removeChild(renderer.domElement);
      }
      renderer.dispose();
      sphereGeometry.dispose();
      sphereMaterial.dispose();
      nadirGeometry.dispose();
      nadirMaterial.dispose();
    };
  }, []);

  // ============================================================================
  // LOAD & SWAP SPHERE TEXTURE (EQUIRECTANGULAR / HIGH-RES CYLINDRICAL WRAP)
  // ============================================================================
  const loadSphereTexture = (url) => {
    const t = threeRef.current;
    if (!t.sphereMesh || !t.textureLoader) return;

    setIsTransitioning(true);

    if (t.cachedTextures[url]) {
      t.sphereMesh.material.map = t.cachedTextures[url];
      t.sphereMesh.material.needsUpdate = true;
      setTimeout(() => setIsTransitioning(false), 200);
      playRoomArrivalChime();
      return;
    }

    t.textureLoader.load(
      url,
      (texture) => {
        texture.colorSpace = THREE.SRGBColorSpace;
        texture.minFilter = THREE.LinearFilter;
        texture.magFilter = THREE.LinearFilter;
        texture.generateMipmaps = false;
        t.cachedTextures[url] = texture;

        t.sphereMesh.material.map = texture;
        t.sphereMesh.material.needsUpdate = true;
        setTimeout(() => setIsTransitioning(false), 200);
        playRoomArrivalChime();
      },
      undefined,
      (err) => {
        console.warn('Sphere texture load failed, retrying fallback:', err);
        setIsTransitioning(false);
      }
    );
  };

  // Switch location handler with smooth 3D camera warp
  const handleSwitchLocation = (targetId) => {
    if (targetId === currentId || !(targetId in TOUR_LOCATIONS)) return;

    const nextLoc = TOUR_LOCATIONS[targetId];
    const t = threeRef.current;

    // Smooth transition: zoom slightly forward, swap image, settle
    setIsTransitioning(true);
    t.targetFov = Math.max(45, t.targetFov - 15);

    setTimeout(() => {
      setCurrentId(targetId);
      t.targetLon = nextLoc.initialYaw || 0;
      t.targetLat = nextLoc.initialPitch || 0;
      t.targetFov = 75;
      loadSphereTexture(nextLoc.image);
    }, 250);
  };

  // ============================================================================
  // PROJECT 3D SPHERICAL HOTSPOTS INTO 2D SCREEN PIXELS
  // ============================================================================
  const projectHotspots = () => {
    const t = threeRef.current;
    if (!t.camera || !canvasMountRef.current || !loc.hotspots) return;

    const w = canvasMountRef.current.clientWidth;
    const h = canvasMountRef.current.clientHeight;

    const projected = loc.hotspots
      .map((hs) => {
        // Spherical coordinates to 3D point
        const phi = THREE.MathUtils.degToRad(90 - hs.pitch);
        const theta = THREE.MathUtils.degToRad(hs.yaw);

        const v = new THREE.Vector3(
          480 * Math.sin(phi) * Math.cos(theta),
          480 * Math.cos(phi),
          480 * Math.sin(phi) * Math.sin(theta)
        );

        // Project 3D vector to camera view
        v.project(t.camera);

        // If behind camera (v.z > 1), do not render
        if (v.z > 1) return null;

        const x = (v.x * 0.5 + 0.5) * w;
        const y = (-(v.y * 0.5) + 0.5) * h;

        return {
          ...hs,
          screenX: x,
          screenY: y,
          visible: true
        };
      })
      .filter(Boolean);

    setProjectedHotspots(projected);
  };

  // ============================================================================
  // MOUSE & TOUCH 360 PANNING HANDLERS (RIGHT, LEFT, UP, DOWN)
  // ============================================================================
  const handlePointerDown = (e) => {
    // Only primary button
    if (e.button !== undefined && e.button !== 0) return;

    const t = threeRef.current;
    t.isUserInteracting = true;

    const clientX = e.clientX || (e.touches && e.touches[0].clientX) || 0;
    const clientY = e.clientY || (e.touches && e.touches[0].clientY) || 0;

    t.onPointerDownPointerX = clientX;
    t.onPointerDownPointerY = clientY;
    t.onPointerDownLon = t.lon;
    t.onPointerDownLat = t.lat;
    t.velLon = 0;
    t.velLat = 0;
  };

  const handlePointerMove = (e) => {
    const t = threeRef.current;
    if (!t.isUserInteracting) return;

    const clientX = e.clientX || (e.touches && e.touches[0].clientX) || 0;
    const clientY = e.clientY || (e.touches && e.touches[0].clientY) || 0;

    const dx = clientX - t.onPointerDownPointerX;
    const dy = clientY - t.onPointerDownPointerY;

    // Scale factor adjusted by current FOV (more precise when zoomed in)
    const factor = (t.camera ? t.camera.fov / 75 : 1) * 0.18;

    const newLon = (t.onPointerDownPointerX - clientX) * factor + t.onPointerDownLon;
    const newLat = (clientY - t.onPointerDownPointerY) * factor + t.onPointerDownLat;

    t.velLon = (newLon - t.targetLon) * 0.4;
    t.velLat = (newLat - t.targetLat) * 0.4;

    t.targetLon = newLon;
    t.targetLat = newLat;
  };

  const handlePointerUp = () => {
    const t = threeRef.current;
    t.isUserInteracting = false;
  };

  // Mouse Wheel Optical FOV Zoom
  const handleWheel = (e) => {
    e.preventDefault();
    const t = threeRef.current;
    const zoomDelta = e.deltaY * 0.05;
    t.targetFov = Math.max(35, Math.min(95, t.targetFov + zoomDelta));
  };

  // Gyroscope / Device Motion Handler
  const toggleGyroscope = async () => {
    if (gyroEnabled) {
      setGyroEnabled(false);
      window.removeEventListener('deviceorientation', handleOrientation);
      return;
    }

    if (
      typeof DeviceOrientationEvent !== 'undefined' &&
      typeof DeviceOrientationEvent.requestPermission === 'function'
    ) {
      try {
        const response = await DeviceOrientationEvent.requestPermission();
        if (response === 'granted') {
          setGyroEnabled(true);
          window.addEventListener('deviceorientation', handleOrientation);
        } else {
          alert('Device motion permission was not granted.');
        }
      } catch (e) {
        console.warn('Orientation permission error:', e);
      }
    } else if ('ondeviceorientation' in window) {
      setGyroEnabled(true);
      window.addEventListener('deviceorientation', handleOrientation);
    } else {
      alert('Device orientation sensors are not available on this device.');
    }
  };

  const handleOrientation = (e) => {
    if (!gyroEnabled || e.alpha === null) return;
    const t = threeRef.current;
    // Map device gamma/beta to pitch and alpha to yaw
    t.targetLon = -e.alpha;
    t.targetLat = Math.max(-85, Math.min(85, e.beta - 90));
  };

  // Clean gyro on unmount
  useEffect(() => {
    return () => {
      window.removeEventListener('deviceorientation', handleOrientation);
    };
  }, [gyroEnabled]);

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

  // Reset to neutral forward view
  const handleResetView = () => {
    const t = threeRef.current;
    t.targetLon = loc.initialYaw || 0;
    t.targetLat = loc.initialPitch || 0;
    t.targetFov = 75;
    t.velLon = 0;
    t.velLat = 0;
  };

  // Next and Prev Room
  const handleNext = () => {
    const nextIdx = (currentIndex + 1) % locationKeys.length;
    handleSwitchLocation(locationKeys[nextIdx]);
  };

  const handlePrev = () => {
    const prevIdx = (currentIndex - 1 + locationKeys.length) % locationKeys.length;
    handleSwitchLocation(locationKeys[prevIdx]);
  };

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 120,
        background: 'rgba(5, 7, 15, 0.94)',
        backdropFilter: 'blur(16px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: isFullscreen ? 0 : '16px'
      }}
    >
      <div
        ref={containerRef}
        style={{
          width: '100%',
          maxWidth: isFullscreen ? '100vw' : '1280px',
          height: isFullscreen ? '100vh' : '90vh',
          background: '#05070f',
          borderRadius: isFullscreen ? 0 : '20px',
          border: isFullscreen ? 'none' : '1px solid rgba(255, 255, 255, 0.12)',
          boxShadow: '0 30px 80px rgba(0, 0, 0, 0.85)',
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
          position: 'relative'
        }}
      >
        {/* ================================================================== */}
        {/* TOP FLOATING CONTROL BAR: BRANDING, COMPASS, ZOOM, GYRO, AUDIO    */}
        {/* ================================================================== */}
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            padding: '16px 20px',
            background: 'linear-gradient(180deg, rgba(5,7,15,0.92) 0%, rgba(5,7,15,0) 100%)',
            zIndex: 20,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            pointerEvents: 'auto'
          }}
        >
          {/* Title, Category & Zone Counter */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div
              style={{
                width: '40px',
                height: '40px',
                borderRadius: '12px',
                background: 'linear-gradient(135deg, #ec4899, #8b5cf6)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'white',
                boxShadow: '0 4px 16px rgba(236, 72, 153, 0.4)'
              }}
            >
              <Compass
                size={22}
                style={{
                  transform: `rotate(${-currentHeading}deg)`,
                  transition: 'transform 0.1s linear'
                }}
              />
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
                    background: 'rgba(236, 72, 153, 0.18)',
                    padding: '2px 8px',
                    borderRadius: '6px'
                  }}
                >
                  {loc.category}
                </span>

                <span style={{ fontSize: '11px', color: '#94a3b8' }}>
                  Zone {currentIndex + 1} of {locationKeys.length}
                </span>

                {/* Live Compass Heading Pill */}
                <span
                  style={{
                    fontSize: '11px',
                    fontFamily: 'monospace',
                    fontWeight: '700',
                    color: '#38bdf8',
                    background: 'rgba(56, 189, 248, 0.12)',
                    padding: '2px 7px',
                    borderRadius: '6px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '4px'
                  }}
                >
                  <Crosshair size={12} />
                  {currentHeading}° {currentHeading >= 315 || currentHeading < 45 ? 'N' : currentHeading >= 45 && currentHeading < 135 ? 'E' : currentHeading >= 135 && currentHeading < 225 ? 'S' : 'W'} | Pitch: {currentPitch}°
                </span>
              </div>

              <h2
                style={{
                  fontSize: '18px',
                  fontWeight: '800',
                  color: '#f8fafc',
                  margin: '2px 0 0 0',
                  textShadow: '0 2px 8px rgba(0,0,0,0.9)'
                }}
              >
                {loc.name}
              </h2>
            </div>
          </div>

          {/* Quick Action Viewer Controls */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            {/* 4K FPV Drone Tour Video Modal Button */}
            <button
              onClick={() => setShowDroneVideo(!showDroneVideo)}
              title="Watch Official Woxsen 4K FPV Drone Flythrough Tour"
              style={{
                background: showDroneVideo ? 'rgba(239, 68, 68, 0.3)' : 'rgba(239, 68, 68, 0.15)',
                border: '1px solid ' + (showDroneVideo ? 'rgba(239, 68, 68, 0.7)' : 'rgba(239, 68, 68, 0.35)'),
                color: '#f87171',
                padding: '8px 12px',
                borderRadius: '10px',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                fontSize: '12px',
                fontWeight: '700',
                backdropFilter: 'blur(8px)',
                boxShadow: '0 2px 10px rgba(239, 68, 68, 0.2)'
              }}
            >
              <Film size={15} />
              <span className="hidden-mobile">{showDroneVideo ? 'Exit Drone Video' : 'FPV Drone Flythrough'}</span>
            </button>

            {/* Auto Pan Toggle */}
            <button
              onClick={() => setIsAutoRotate(!isAutoRotate)}
              title={isAutoRotate ? 'Pause 360° Auto-Pan' : 'Resume 360° Auto-Pan'}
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

            {/* Audio Toggle */}
            <button
              onClick={() => {
                setAudioEnabled(!audioEnabled);
                if (!audioEnabled) playRoomArrivalChime();
              }}
              title={audioEnabled ? 'Mute Tour Chimes' : 'Enable Spatial Audio Chimes'}
              style={{
                background: audioEnabled ? 'rgba(168, 85, 247, 0.25)' : 'rgba(255, 255, 255, 0.08)',
                border: '1px solid ' + (audioEnabled ? 'rgba(168, 85, 247, 0.5)' : 'rgba(255, 255, 255, 0.12)'),
                color: audioEnabled ? '#c084fc' : '#cbd5e1',
                padding: '8px',
                borderRadius: '10px',
                cursor: 'pointer'
              }}
            >
              {audioEnabled ? <Volume2 size={16} /> : <VolumeX size={16} />}
            </button>

            {/* Gyroscope VR Motion Toggle (Mobile/Tablet) */}
            <button
              onClick={toggleGyroscope}
              title={gyroEnabled ? 'Turn Off Gyroscope VR' : 'Enable Gyroscope Motion'}
              style={{
                background: gyroEnabled ? 'rgba(34, 197, 94, 0.25)' : 'rgba(255, 255, 255, 0.08)',
                border: '1px solid ' + (gyroEnabled ? 'rgba(34, 197, 94, 0.5)' : 'rgba(255, 255, 255, 0.12)'),
                color: gyroEnabled ? '#4ade80' : '#cbd5e1',
                padding: '8px',
                borderRadius: '10px',
                cursor: 'pointer'
              }}
            >
              <Smartphone size={16} />
            </button>

            {/* Zoom In */}
            <button
              onClick={() => {
                const t = threeRef.current;
                t.targetFov = Math.max(35, t.targetFov - 10);
              }}
              title="Zoom In (Optical FOV)"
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

            {/* Zoom Out */}
            <button
              onClick={() => {
                const t = threeRef.current;
                t.targetFov = Math.min(95, t.targetFov + 10);
              }}
              title="Zoom Out (Wide FOV)"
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

            {/* Reset View */}
            <button
              onClick={handleResetView}
              title="Reset View Orientation"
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

            {/* Toggle Specs Drawer */}
            <button
              onClick={() => setShowInfo(!showInfo)}
              title="Toggle Facility Specifications"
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

            {/* Toggle Campus Radar Map */}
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

            {/* Fullscreen */}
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

            {/* Close */}
            <button
              onClick={onClose}
              title="Close Tour"
              style={{
                background: 'rgba(239, 68, 68, 0.18)',
                border: '1px solid rgba(239, 68, 68, 0.4)',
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

        {/* ================================================================== */}
        {/* THREE.JS WEBGL 360 SPHERICAL PANORAMA CANVAS                       */}
        {/* ================================================================== */}
        <div
          ref={canvasMountRef}
          style={{
            flex: 1,
            width: '100%',
            height: '100%',
            position: 'relative',
            cursor: 'grab',
            touchAction: 'none'
          }}
          onMouseDown={handlePointerDown}
          onMouseMove={handlePointerMove}
          onMouseUp={handlePointerUp}
          onTouchStart={handlePointerDown}
          onTouchMove={handlePointerMove}
          onTouchEnd={handlePointerUp}
          onWheel={handleWheel}
        />

        {/* ================================================================== */}
        {/* DYNAMIC 3D SPHERICAL HOTSPOTS OVERLAY                              */}
        {/* ================================================================== */}
        {projectedHotspots.map((hs) => {
          const targetItem = TOUR_LOCATIONS[hs.target];
          return (
            <div
              key={hs.id}
              onClick={() => handleSwitchLocation(hs.target)}
              title={`Teleport to ${hs.label}`}
              style={{
                position: 'absolute',
                left: `${hs.screenX}px`,
                top: `${hs.screenY}px`,
                transform: 'translate(-50%, -50%)',
                zIndex: 15,
                cursor: 'pointer',
                pointerEvents: 'auto',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                background: 'rgba(15, 23, 42, 0.88)',
                border: '2px solid #ec4899',
                borderRadius: '30px',
                padding: '7px 14px',
                boxShadow: '0 0 24px rgba(236, 72, 153, 0.8), 0 4px 12px rgba(0,0,0,0.6)',
                backdropFilter: 'blur(8px)',
                transition: 'transform 0.15s ease-out, background 0.15s',
                animation: 'pulseGlow 2.5s infinite'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translate(-50%, -50%) scale(1.12)';
                e.currentTarget.style.background = '#ec4899';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translate(-50%, -50%) scale(1)';
                e.currentTarget.style.background = 'rgba(15, 23, 42, 0.88)';
              }}
            >
              <div
                style={{
                  width: '10px',
                  height: '10px',
                  borderRadius: '50%',
                  background: '#34d399',
                  boxShadow: '0 0 10px #34d399'
                }}
              />
              <span style={{ fontSize: '12px', fontWeight: '800', color: '#ffffff', whiteSpace: 'nowrap' }}>
                {hs.label}
              </span>
              <Sparkles size={13} style={{ color: '#f472b6' }} />
            </div>
          );
        })}

        {/* Transitioning Fade Overlay */}
        {isTransitioning && (
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background: 'radial-gradient(circle, rgba(5,7,15,0.7) 0%, rgba(5,7,15,0.95) 100%)',
              zIndex: 18,
              pointerEvents: 'none',
              animation: 'fadeInOut 0.4s ease-in-out'
            }}
          />
        )}

        {/* Quick Prev / Next Arrows */}
        <button
          onClick={handlePrev}
          title="Previous Facility"
          style={{
            position: 'absolute',
            left: '16px',
            top: '50%',
            transform: 'translateY(-50%)',
            width: '46px',
            height: '46px',
            borderRadius: '50%',
            background: 'rgba(15, 23, 42, 0.8)',
            border: '1px solid rgba(255, 255, 255, 0.2)',
            color: 'white',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            zIndex: 16,
            backdropFilter: 'blur(8px)',
            transition: 'transform 0.2s, background 0.2s'
          }}
          onMouseEnter={(e) => (e.currentTarget.style.background = 'rgba(236, 72, 153, 0.85)')}
          onMouseLeave={(e) => (e.currentTarget.style.background = 'rgba(15, 23, 42, 0.8)')}
        >
          <ChevronLeft size={26} />
        </button>

        <button
          onClick={handleNext}
          title="Next Facility"
          style={{
            position: 'absolute',
            right: '16px',
            top: '50%',
            transform: 'translateY(-50%)',
            width: '46px',
            height: '46px',
            borderRadius: '50%',
            background: 'rgba(15, 23, 42, 0.8)',
            border: '1px solid rgba(255, 255, 255, 0.2)',
            color: 'white',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            zIndex: 16,
            backdropFilter: 'blur(8px)',
            transition: 'transform 0.2s, background 0.2s'
          }}
          onMouseEnter={(e) => (e.currentTarget.style.background = 'rgba(236, 72, 153, 0.85)')}
          onMouseLeave={(e) => (e.currentTarget.style.background = 'rgba(15, 23, 42, 0.8)')}
        >
          <ChevronRight size={26} />
        </button>

        {/* ================================================================== */}
        {/* INTERACTIVE CAMPUS RADAR MINI-MAP & VIEWING CONE                   */}
        {/* ================================================================== */}
        {showMiniMap && (
          <div
            style={{
              position: 'absolute',
              top: '80px',
              right: '20px',
              width: '220px',
              background: 'rgba(10, 15, 26, 0.92)',
              border: '1px solid rgba(255, 255, 255, 0.15)',
              borderRadius: '16px',
              padding: '12px',
              boxShadow: '0 12px 36px rgba(0,0,0,0.7)',
              backdropFilter: 'blur(12px)',
              zIndex: 16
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
                <Navigation size={14} style={{ color: '#38bdf8' }} />
                <span style={{ fontSize: '11px', fontWeight: '800', color: '#e2e8f0', textTransform: 'uppercase' }}>
                  200-Acre Master Plan
                </span>
              </div>
              <span style={{ fontSize: '10px', color: '#94a3b8' }}>Live Radar</span>
            </div>

            {/* Radar Canvas with viewing angle cone */}
            <div
              style={{
                position: 'relative',
                width: '100%',
                height: '135px',
                background: 'radial-gradient(ellipse at center, #1e293b 0%, #0a0f1d 100%)',
                borderRadius: '10px',
                border: '1px dashed rgba(255, 255, 255, 0.15)',
                overflow: 'hidden'
              }}
            >
              {/* Concentric Radar Rings */}
              <div
                style={{
                  position: 'absolute',
                  top: '50%',
                  left: '50%',
                  width: '90px',
                  height: '90px',
                  marginTop: '-45px',
                  marginLeft: '-45px',
                  borderRadius: '50%',
                  border: '1px solid rgba(56, 189, 248, 0.2)',
                  pointerEvents: 'none'
                }}
              />
              <div
                style={{
                  position: 'absolute',
                  top: '50%',
                  left: '50%',
                  width: '50px',
                  height: '50px',
                  marginTop: '-25px',
                  marginLeft: '-25px',
                  borderRadius: '50%',
                  border: '1px solid rgba(56, 189, 248, 0.3)',
                  pointerEvents: 'none'
                }}
              />

              {/* Real-time Dynamic Radar Viewing Cone pointing in camera's heading direction */}
              <div
                style={{
                  position: 'absolute',
                  left: `${loc.mapCoord.x}%`,
                  top: `${loc.mapCoord.y}%`,
                  width: '80px',
                  height: '80px',
                  marginLeft: '-40px',
                  marginTop: '-40px',
                  transform: `rotate(${currentHeading}deg)`,
                  pointerEvents: 'none',
                  transition: 'transform 0.1s linear'
                }}
              >
                <div
                  style={{
                    width: '100%',
                    height: '50%',
                    background: 'conic-gradient(from 150deg at 50% 100%, rgba(236, 72, 153, 0.45) 0deg, transparent 60deg)',
                    clipPath: 'polygon(50% 100%, 0% 0%, 100% 0%)'
                  }}
                />
              </div>

              {/* Pins for each facility */}
              {Object.values(TOUR_LOCATIONS).map((p) => {
                const isActive = p.id === currentId;
                return (
                  <button
                    key={p.id}
                    onClick={() => handleSwitchLocation(p.id)}
                    title={p.name}
                    style={{
                      position: 'absolute',
                      left: `${p.mapCoord.x}%`,
                      top: `${p.mapCoord.y}%`,
                      transform: 'translate(-50%, -50%)',
                      width: isActive ? '16px' : '10px',
                      height: isActive ? '16px' : '10px',
                      borderRadius: '50%',
                      background: isActive ? '#ec4899' : '#38bdf8',
                      border: isActive ? '2px solid white' : '1px solid rgba(255,255,255,0.7)',
                      boxShadow: isActive ? '0 0 12px #ec4899' : 'none',
                      cursor: 'pointer',
                      padding: 0,
                      zIndex: isActive ? 6 : 2,
                      transition: 'all 0.2s'
                    }}
                  />
                );
              })}
            </div>

            <div style={{ marginTop: '8px', fontSize: '10.5px', color: '#94a3b8', textAlign: 'center' }}>
              <span style={{ color: '#ec4899', fontWeight: '700' }}>●</span> Viewing:{' '}
              <strong style={{ color: '#f1f5f9' }}>{loc.name.split(' ')[0]}</strong>
            </div>
          </div>
        )}

        {/* ================================================================== */}
        {/* FACILITY SPECIFICATION & INFORMATION DRAWER                         */}
        {/* ================================================================== */}
        {showInfo && (
          <div
            style={{
              position: 'absolute',
              left: '20px',
              bottom: '100px',
              maxWidth: '430px',
              background: 'rgba(10, 15, 26, 0.94)',
              border: '1px solid rgba(255, 255, 255, 0.15)',
              borderRadius: '16px',
              padding: '16px',
              boxShadow: '0 16px 45px rgba(0,0,0,0.75)',
              backdropFilter: 'blur(14px)',
              zIndex: 16
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
              <span style={{ fontSize: '11px', fontWeight: '800', color: '#38bdf8', letterSpacing: '0.5px' }}>
                WOXSEN 360° FACILITY SPECIFICATION
              </span>
              <span style={{ fontSize: '11px', color: '#94a3b8' }}>
                GPS: {loc.gps}
              </span>
            </div>

            <p style={{ fontSize: '12.5px', color: '#cbd5e1', lineHeight: '1.5', margin: '0 0 12px 0' }}>
              {loc.description}
            </p>

            {/* Metrics */}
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

            {/* Badges */}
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

            {/* Actions */}
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
              <button
                onClick={() => setShowDroneVideo(true)}
                style={{
                  width: '100%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '6px',
                  padding: '8px',
                  borderRadius: '8px',
                  background: 'rgba(239, 68, 68, 0.18)',
                  border: '1px solid rgba(239, 68, 68, 0.4)',
                  color: '#f87171',
                  fontSize: '11.5px',
                  fontWeight: '700',
                  cursor: 'pointer',
                  marginBottom: '4px'
                }}
              >
                <Film size={13} />
                Watch Official 4K FPV Drone Campus Flythrough (YouTube)
              </button>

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

        {/* 360 Full Navigation Instruction Pill */}
        <div
          style={{
            position: 'absolute',
            bottom: '96px',
            left: '50%',
            transform: 'translateX(-50%)',
            background: 'rgba(5, 7, 15, 0.75)',
            border: '1px solid rgba(255, 255, 255, 0.18)',
            borderRadius: '24px',
            padding: '6px 16px',
            color: '#cbd5e1',
            fontSize: '11px',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            pointerEvents: 'none',
            backdropFilter: 'blur(8px)',
            boxShadow: '0 4px 15px rgba(0,0,0,0.5)'
          }}
        >
          <Eye size={13} style={{ color: '#38bdf8' }} />
          <span>Drag or swipe <strong>Right, Left, Up, Down</strong> to look around in 360° WebGL • Scroll to zoom</span>
        </div>

        {/* ================================================================== */}
        {/* BOTTOM THUMBNAIL NAVIGATION CAROUSEL                               */}
        {/* ================================================================== */}
        <div
          style={{
            padding: '12px 18px',
            background: 'rgba(5, 7, 15, 0.96)',
            borderTop: '1px solid rgba(255, 255, 255, 0.1)',
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            overflowX: 'auto',
            zIndex: 20
          }}
        >
          {locationKeys.map((key) => {
            const item = TOUR_LOCATIONS[key];
            const isSelected = key === currentId;
            return (
              <button
                key={key}
                onClick={() => handleSwitchLocation(key)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  padding: '6px 12px',
                  borderRadius: '10px',
                  background: isSelected
                    ? 'linear-gradient(135deg, rgba(236, 72, 153, 0.35), rgba(139, 92, 246, 0.35))'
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
                    width: '42px',
                    height: '30px',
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

        {/* ================================================================== */}
        {/* 4K FPV DRONE CAMPUS FLYTHROUGH VIDEO OVERLAY (YOUTUBE)             */}
        {/* ================================================================== */}
        {showDroneVideo && (
          <div
            style={{
              position: 'absolute',
              inset: 0,
              zIndex: 35,
              background: 'rgba(5, 7, 15, 0.95)',
              backdropFilter: 'blur(16px)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '24px'
            }}
          >
            <div
              style={{
                width: '100%',
                maxWidth: '960px',
                background: '#090d16',
                borderRadius: '18px',
                border: '1px solid rgba(255, 255, 255, 0.15)',
                overflow: 'hidden',
                boxShadow: '0 30px 80px rgba(0,0,0,0.85)',
                display: 'flex',
                flexDirection: 'column'
              }}
            >
              <div
                style={{
                  padding: '14px 20px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
                  background: 'rgba(15, 23, 42, 0.8)'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <div
                    style={{
                      width: '32px',
                      height: '32px',
                      borderRadius: '8px',
                      background: 'rgba(239, 68, 68, 0.2)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: '#f87171'
                    }}
                  >
                    <Film size={18} />
                  </div>
                  <div>
                    <h3 style={{ fontSize: '14px', fontWeight: '800', color: '#f8fafc', margin: 0 }}>
                      Fly with Us Through Woxsen University : Full Campus Tour of World-Class Infrastructure!
                    </h3>
                    <p style={{ fontSize: '11px', color: '#94a3b8', margin: '2px 0 0 0' }}>
                      Official Woxsen University 4K FPV Drone Flythrough • Duration: 3m 20s
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => setShowDroneVideo(false)}
                  title="Close Video"
                  style={{
                    background: 'rgba(255, 255, 255, 0.08)',
                    border: '1px solid rgba(255, 255, 255, 0.15)',
                    borderRadius: '8px',
                    color: '#cbd5e1',
                    padding: '6px',
                    cursor: 'pointer'
                  }}
                >
                  <X size={18} />
                </button>
              </div>

              {/* 16:9 Responsive Video Iframe */}
              <div style={{ position: 'relative', paddingBottom: '56.25%', height: 0, overflow: 'hidden' }}>
                <iframe
                  src="https://www.youtube.com/embed/rt-t2BOYGJM?autoplay=1&rel=0"
                  title="Fly with Us Through Woxsen University : Full Campus Tour"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                  style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    width: '100%',
                    height: '100%',
                    border: 'none'
                  }}
                />
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
