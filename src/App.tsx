import React, { useState, useEffect, useCallback, useRef } from "react";
import { HashRouter as Router, Routes, Route, Link } from "react-router-dom";

// Components
import { ThreeGlobe } from "./components/ThreeGlobe";
import { HandTracker } from "./components/HandTracker";
import { CityCard } from "./components/CityCard";
import { GestureHUD, StarredPanel, Legend, Crosshair } from "./components/GlobeStageOverlays";
import { StepCards, ConceptCards, CitiesAtlas } from "./components/InfoModules";
import { Footer } from "./components/Footer";

// Data
import { CITIES_DATA, CityData } from "./data/cities";
import { GestureState, DroppedPin } from "./types";
import { Globe, RefreshCw, Star, Compass, MapPin, Space, HelpCircle, ArrowLeft } from "lucide-react";

// Firebase Database Sync
import { onAuthStateChanged, User } from "firebase/auth";
import { 
  auth, 
  signInWithGoogle, 
  signOutUser, 
  starCityInDB, 
  unstarCityInDB, 
  loadUserStarredCities 
} from "./firebase";

// --- NOT FOUND ROUTE PAGE ---
const NotFound: React.FC = () => {
  return (
    <div className="min-h-screen bg-black text-[#f5f5f1] flex flex-col justify-center items-center py-24 px-6 text-center relative select-none">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-emerald-500/5 rounded-full filter blur-[120px] pointer-events-none" />
      
      {/* Glitchy targeting accents */}
      <div className="absolute top-12 left-12 font-mono text-[9px] uppercase tracking-widest text-neutral-500">
        SYS_STATUS: CRITICAL
      </div>

      <div className="space-y-6 max-w-md z-10">
        <span className="font-mono text-xs uppercase tracking-widest text-[#4ade80] bg-emerald-900/40 border border-emerald-500/30 px-3 py-1.5 rounded-full font-bold">
          CODE_404: AD_CORRUPTED
        </span>
        
        <h1 className="font-display font-medium text-7xl tracking-tighter text-white">
          Atlas coordinates lost.
        </h1>
        
        <p className="font-sans text-sm text-neutral-400 leading-relaxed text-justify sm:text-center select-text">
          The coordinate point you queried falls outside our tracked metropolitan grids. No landmass, telemetry, or weather indices mapped to this coordinate.
        </p>

        <div className="pt-4">
          <Link 
            to="/" 
            className="inline-flex items-center gap-2 border border-[#f5f5f1] text-[#f5f5f1] hover:bg-[#f5f5f1] hover:text-black font-sans font-medium text-sm py-2.5 px-6 rounded-full transition-all"
          >
            <ArrowLeft className="w-4 h-4" />
            Home coordinates
          </Link>
        </div>
      </div>
      
      {/* Subtle background grain overlay */}
      <div className="grain-overlay" />
    </div>
  );
};


// --- HOME ATLAS LAB PAGE ---
const Home: React.FC = () => {
  // Navigation focused structures
  const [selectedCity, setSelectedCity] = useState<CityData | null>(null);
  const [hoveredCity, setHoveredCity] = useState<CityData | null>(null);

  // Controller states
  const [gestureState, setGestureState] = useState<GestureState>("NO_HAND");
  const [hasWebcam, setHasWebcam] = useState<boolean>(false);
  const [handCoords, setHandCoords] = useState<{ x: number; y: number }>({ x: 0.5, y: 0.5 });
  // Stars coordinates storage
  const [starredIds, setStarredIds] = useState<string[]>([]);
  const [currentGlobeCoords, setCurrentGlobeCoords] = useState<{ lat: number; lng: number }>({ lat: 0, lng: 0 });

  // Auth states
  const [user, setUser] = useState<User | null>(null);
  const [loadingAuth, setLoadingAuth] = useState<boolean>(true);

  // Track starred cities toggles requested right before/during sign in
  const pendingStarRef = useRef<string | null>(null);

  // Maintain up-to-date ref of starredIds to bypass closures and avoid rapid-click race conditions
  const starredIdsRef = useRef<string[]>([]);
  useEffect(() => {
    starredIdsRef.current = starredIds;
  }, [starredIds]);

  // Synchronize Google Auth and Fetch Database Stars
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      setUser(currentUser);
      setLoadingAuth(false);
      if (currentUser) {
        try {
          let dbStarredIds = await loadUserStarredCities(currentUser.uid);
          
          const pending = pendingStarRef.current;
          if (pending) {
            const exists = dbStarredIds.includes(pending);
            if (exists) {
              dbStarredIds = dbStarredIds.filter(id => id !== pending);
              await unstarCityInDB(currentUser.uid, pending);
            } else {
              dbStarredIds = [...dbStarredIds, pending];
              await starCityInDB(currentUser.uid, pending);
            }
            pendingStarRef.current = null;
          }
          
          setStarredIds(dbStarredIds);
        } catch (error) {
          console.error("Failed to load user stars from Firestore:", error);
        }
      } else {
        // doesn't connect to any account will reset all of the starred city
        setStarredIds([]);
        pendingStarRef.current = null;
      }
    });

    return () => unsubscribe();
  }, []);

  // Update center coordinate tracker
  const handleRotateCoordsChange = useCallback((lat: number, lng: number) => {
    setCurrentGlobeCoords({ lat, lng });
  }, []);

  const handleCitySelect = useCallback((city: CityData | null) => {
    setSelectedCity(city);
  }, []);

  const handleCityHover = useCallback((city: CityData | null) => {
    setHoveredCity(city);
  }, []);

  // Star and Unstar toggles synced to Database
  const handleToggleStar = useCallback(async (cityId: string) => {
    let currentUser = auth.currentUser;
    if (!currentUser) {
      pendingStarRef.current = cityId;
      try {
        currentUser = await signInWithGoogle();
      } catch (err) {
        console.error("Authentication signin triggered from Star action failed:", err);
        pendingStarRef.current = null;
        return;
      }
    }

    if (!currentUser) return;

    const exists = starredIdsRef.current.includes(cityId);
    
    // Update local state first to feel instantaneous
    setStarredIds(prev => exists ? prev.filter(id => id !== cityId) : [...prev, cityId]);

    try {
      if (exists) {
        await unstarCityInDB(currentUser.uid, cityId);
      } else {
        await starCityInDB(currentUser.uid, cityId);
      }
    } catch (error) {
      console.error("Failed to sync Star action to database:", error);
      // Rollback local state if database fails
      setStarredIds(prev => exists ? [...prev, cityId] : prev.filter(id => id !== cityId));
    }
  }, []);

  // OK Sign Gesture star dropping anchor
  const handleStarRequested = useCallback(() => {
    if (!selectedCity) return;
    handleToggleStar(selectedCity.id);
  }, [selectedCity, handleToggleStar]);

  const handleClearStars = useCallback(async () => {
    const currentUser = auth.currentUser;
    if (!currentUser) return;

    const listToClear = [...starredIdsRef.current];
    setStarredIds([]);

    try {
      for (const cityId of listToClear) {
        await unstarCityInDB(currentUser.uid, cityId);
      }
    } catch (error) {
      console.error("Failed to clear stars from database:", error);
      // Rollback if DB fails
      setStarredIds(listToClear);
    }
  }, []);

  // Educational metric strip definitions
  const statStrips = [
    { label: "CORE DIAMETER", value: "12,742 km", note: "Mean spherical bulk" },
    { label: "EQUATORIAL SPIN", value: "1,674 km/h", note: "Direct momentum velocity" },
    { label: "OBLIQUITY TILT", value: "23.4° AXIAL", note: "Climate cycle catalyst" },
    { label: "CITIES SYNCED", value: "70 METRO", note: "Real world indices" }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-12 select-none">
      
      {/* 1. HERO HEADER AREA AND CLOUD SYNC STATION */}
      <header className="flex flex-col md:flex-row md:items-start md:justify-between gap-6 pt-6 text-left">
        <div className="space-y-5 flex-1">
          <div className="inline-flex items-center gap-2 bg-neutral-900 text-white rounded-full px-4 py-1.5 border border-neutral-800">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            <span className="font-mono text-[9px] uppercase tracking-wider font-bold">
              Geographic Atlas · Interactive Lab
            </span>
          </div>

          <div className="space-y-4 max-w-4xl">
            <h1 className="text-display text-5xl sm:text-7xl lg:text-8xl font-normal text-neutral-950 leading-[0.95] tracking-tight">
              Hold the <span className="italic font-light">whole world</span> in your hand.
            </h1>
            <p className="font-sans text-sm md:text-base text-neutral-600 max-w-2xl leading-relaxed select-text">
              Steer the Earth atlas through camera space. Lock onto 70 global metropolises to query historical archives and live meteorological data, entirely driven via webcam.
            </p>
          </div>
        </div>

        {/* Database Authenticated Profile Controller */}
        <div className="bg-white border border-neutral-200/80 p-5 rounded-3xl shrink-0 w-full md:w-80 shadow-[0_1.5px_3px_rgba(0,0,0,0.01)] flex flex-col justify-between">
          <div className="flex items-center gap-1.5 font-mono text-[9px] text-neutral-400 font-bold tracking-wider uppercase mb-4">
            <Globe className="w-3.5 h-3.5 text-emerald-500 animate-pulse" />
            <span>CLOUD SYNC STATION</span>
          </div>
          
          {loadingAuth ? (
            <div className="flex items-center gap-2 py-3">
              <RefreshCw className="w-4 h-4 animate-spin text-emerald-500" />
              <span className="font-sans text-xs text-neutral-500 font-medium">Connecting to datastore...</span>
            </div>
          ) : user ? (
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                {user.photoURL ? (
                  <img src={user.photoURL} alt={user.displayName || "User"} referrerPolicy="no-referrer" className="w-9 h-9 rounded-full ring-2 ring-emerald-500/20" />
                ) : (
                  <div className="w-9 h-9 rounded-full bg-emerald-500 text-white font-mono text-xs flex items-center justify-center font-bold uppercase shadow-sm">
                    {user.email?.[0] || "U"}
                  </div>
                )}
                <div className="min-w-0">
                  <div className="font-sans text-xs font-semibold text-neutral-900 truncate">
                    {user.displayName || "Explorer Agent"}
                  </div>
                  <div className="font-mono text-[9px] text-neutral-400 truncate">
                    {user.email}
                  </div>
                </div>
              </div>
              
              <div className="border-t border-neutral-100 pt-3 flex flex-col gap-1.5">
                <span className="font-mono text-[8px] uppercase tracking-wider font-bold text-neutral-400 block">DATABASE SYNC STATUS</span>
                <span className="font-sans text-[10px] text-emerald-600 font-medium block">✓ Read/Write operations live</span>
                
                <button
                  id="sign-out-btn"
                  onClick={async () => {
                    try {
                      await signOutUser();
                    } catch (err) {
                      console.error("Signout failed:", err);
                    }
                  }}
                  className="mt-2 w-full text-center border border-neutral-200 hover:border-red-200 text-neutral-600 hover:text-red-500 font-sans text-[11px] font-medium py-1.5 rounded-full transition-all cursor-pointer bg-neutral-50"
                >
                  Disconnect Profile
                </button>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              <p className="font-sans text-[11px] text-neutral-500 leading-normal">
                Connecting a Google profile registers secure cloud storage. Your starred places auto-save persistently across all devices.
              </p>
              <button
                id="sign-in-btn"
                onClick={async () => {
                  try {
                    await signInWithGoogle();
                  } catch (err) {
                    console.error("Login failed:", err);
                  }
                }}
                className="w-full flex items-center justify-center gap-2 bg-[#10b981] hover:bg-[#059669] text-white font-sans text-xs font-bold py-2.5 px-4 rounded-full shadow-sm hover:shadow transition-all cursor-pointer"
              >
                <div className="w-4 h-4 bg-white text-emerald-600 rounded-full flex items-center justify-center font-bold text-[10px] shadow-sm">G</div>
                Sync via Google Account
              </button>
            </div>
          )}
        </div>
      </header>

      {/* 2. THE GLOBE THEATER STAGE (THE MAIN EVENT) */}
      <main className="flex flex-col lg:flex-row gap-6 items-stretch relative" id="globe-theatre-stage">
        
        {/* The 3D view canvas wrapper holding the globe and all visual HUD overlays */}
        <div className="relative flex-1 min-w-0">
          <ThreeGlobe
            cities={CITIES_DATA}
            selectedCity={selectedCity}
            onCityHover={handleCityHover}
            onCitySelect={handleCitySelect}
            gestureState={gestureState}
            hasWebcam={hasWebcam}
            handX={handCoords.x}
            handY={handCoords.y}
            onRotateCoordsChange={handleRotateCoordsChange}
            starredCities={starredIds}
          />

          {/* TOP-LEFT OVERLAY: Pinned starred index */}
          <StarredPanel
            starredIds={starredIds}
            cities={CITIES_DATA}
            onSelectCity={handleCitySelect}
            onClear={handleClearStars}
          />

          {/* TOP-RIGHT OVERLAY: Map Legend */}
          <Legend />

          {/* CENTER OVERLAY: Concentric physical crosshair */}
          <Crosshair 
            gestureState={gestureState} 
            hasTarget={selectedCity !== null || hoveredCity !== null} 
          />

          {/* BOTTOM-LEFT OVERLAY: Visual Gesture HUD */}
          <GestureHUD
            state={gestureState}
          />

          {/* BOTTOM-RIGHT OVERLAY: Controller Webcam skeletal preview */}
          <div className="absolute bottom-6 right-6 z-20">
            <HandTracker
              onGestureChange={setGestureState}
              onHandMove={(x, y) => setHandCoords({ x, y })}
              currentGlobeCoords={currentGlobeCoords}
              onStarRequested={handleStarRequested}
              hasWebcamPermission={hasWebcam}
              onWebcamPermissionChange={setHasWebcam}
            />
          </div>
        </div>

        {/* SIDE BAR CARD PANEL: Details readout that adapts without covering the Globe */}
        {selectedCity && (
          <div className="w-full lg:w-[380px] shrink-0 h-[600px] lg:h-[820px] transition-all duration-300">
            <CityCard
              city={selectedCity}
              onClose={() => handleCitySelect(null)}
              isStarred={starredIds.includes(selectedCity.id)}
              onToggleStar={handleToggleStar}
            />
          </div>
        )}
      </main>

      {/* 3. FOUR COLUMN EDUCATIONAL STATS STRIP */}
      <section className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {statStrips.map((item, index) => (
          <div
            key={index}
            className="bg-white border border-neutral-200/80 rounded-2xl p-5 text-left flex flex-col justify-between space-y-1.5 shadow-[0_1.5px_3px_rgba(0,0,0,0.01)] hover:border-neutral-900 transition-colors duration-300"
          >
            <span className="font-mono text-[9px] font-bold text-neutral-400 tracking-wider">
              {item.label}
            </span>
            <div className="font-display font-bold text-2xl lg:text-3xl text-neutral-900 tracking-tight leading-none">
              {item.value}
            </div>
            <span className="font-sans text-[10px] text-neutral-500">
              {item.note}
            </span>
          </div>
        ))}
      </section>

      {/* 4. MODULE 01: STEP CARDS */}
      <StepCards />

      {/* 5. MODULE 02: CONCEPT CARDS */}
      <ConceptCards />

      {/* 6. MODULE 03: THE CITIES ATLAS INDEX */}
      <CitiesAtlas
        cities={CITIES_DATA}
        onSelectCity={handleCitySelect}
        selectedCity={selectedCity}
      />

      {/* 7. BRAND LAB FOOTER */}
      <Footer />
    </div>
  );
};


// --- APP CORE ROUTING ---
export default function App() {
  return (
    <Router>
      <div className="min-h-screen bg-[#f5f5f1] relative">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/404" element={<NotFound />} />
          <Route path="*" element={<Link to="/404" replace /> /* Safe Routing fallback */} />
        </Routes>
        
        {/* Subtle 5% opacity physical grain filter */}
        <div className="grain-overlay" />
      </div>
    </Router>
  );
}
