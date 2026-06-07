import React from "react";
import { GestureState, DroppedPin } from "../types";
import { CityData } from "../data/cities";
import { Star, Navigation, MapPin, Eye, Zap, Moon, HelpCircle } from "lucide-react";

// --- GESTURE HUD OVERLAY (Bottom-Left) ---
interface GestureHUDProps {
  state: GestureState;
}

export const GestureHUD: React.FC<GestureHUDProps> = ({ state }) => {
  const getHelperMessage = (s: GestureState) => {
    switch (s) {
      case "STEERING":
        return "Manual steer. Move open palm to rotate globe.";
      case "INSPECT":
        return "Inspect active. Highlighting cities under central targeting crosshair.";
      case "AUTO_ROTATING":
        return "Fist detected. Releasing hands-on, resuming slow rotation.";
      case "PAUSED":
        return "👌 OK sign detected. Toggling starred status for current city.";
      default:
        return "No hand detected. Mouse dragging fully active.";
    }
  };

  const getStatusColorClass = (s: GestureState) => {
    switch (s) {
      case "STEERING":
        return "text-blue-400 border-blue-400 bg-blue-500/10";
      case "INSPECT":
        return "text-emerald-400 border-emerald-400 bg-emerald-500/10";
      case "PAUSED":
        return "text-amber-400 border-amber-400 bg-amber-500/10";
      case "AUTO_ROTATING":
        return "text-amber-400 border-amber-400 bg-amber-500/10";
      default:
        return "text-neutral-400 border-neutral-700 bg-neutral-800/20";
    }
  };

  return (
    <div className="absolute bottom-6 left-6 z-20 bg-neutral-950/85 backdrop-blur-md border border-neutral-800 rounded-xl p-3 max-w-[280px] text-white space-y-2 pointer-events-auto">
      <div className="flex items-center gap-1.5 justify-between">
        <span className="font-mono text-[9px] uppercase tracking-wider text-neutral-400 font-bold">GESTURE ENGINE</span>
        <span className={`font-mono text-[9px] font-bold px-2 py-0.5 rounded-full border ${getStatusColorClass(state)}`}>
          {state}
        </span>
      </div>

      <p className="font-sans text-[11px] text-neutral-300 leading-normal">
        {getHelperMessage(state)}
      </p>
    </div>
  );
};


// --- STARRED PANEL OVERLAY (Top-Left) ---
interface StarredPanelProps {
  starredIds: string[];
  cities: CityData[];
  onSelectCity: (city: CityData) => void;
  onClear: () => void;
}

export const StarredPanel: React.FC<StarredPanelProps> = ({
  starredIds,
  cities,
  onSelectCity,
  onClear
}) => {
  const starredCities = cities.filter(c => starredIds.includes(c.id));

  return (
    <div className="absolute top-6 left-6 z-20 bg-neutral-950/85 backdrop-blur-md border border-neutral-800 rounded-xl p-3 max-w-[240px] text-white flex flex-col pointer-events-auto">
      <div className="flex items-center justify-between gap-4 mb-2">
        <div className="flex items-center gap-1">
          <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
          <span className="font-mono text-[9px] uppercase tracking-wider text-neutral-400 font-bold">STARRED LABS</span>
        </div>
        {starredIds.length > 0 && (
          <button 
            onClick={onClear}
            className="font-mono text-[8.5px] uppercase text-amber-400 hover:text-white underline transition"
          >
            Clear ({starredIds.length})
          </button>
        )}
      </div>

      {starredCities.length === 0 ? (
        <p className="font-sans text-[10px] text-neutral-500 leading-normal mb-1">
          No pins starred. Perform the <span className="text-amber-400">👌 OK sign</span> over a targeted metropolis to star.
        </p>
      ) : (
        <div className="max-h-[140px] overflow-y-auto space-y-1.5 pr-1">
          {starredCities.map((city) => (
            <button
              onClick={() => onSelectCity(city)}
              key={city.id}
              className="w-full bg-neutral-900/50 hover:bg-neutral-800/80 border border-neutral-800/80 rounded-lg p-1.5 flex items-center justify-between text-left transition group"
            >
              <div className="flex items-center gap-1.5 min-w-0">
                <span className="text-sm shrink-0">{city.flag}</span>
                <span className="font-sans text-[11px] font-medium text-neutral-200 truncate group-hover:text-amber-400 transition-colors">
                  {city.name}
                </span>
              </div>
              <span className="font-mono text-[9px] text-neutral-500 font-semibold shrink-0">
                {city.lat.toFixed(0)}N
              </span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
};


// --- VIEWPORT LEGEND OVERLAY (Top-Right) ---
export const Legend: React.FC = () => {
  return (
    <div className="absolute top-6 right-6 z-20 bg-neutral-950/85 backdrop-blur-md border border-neutral-800 rounded-xl p-3 w-[160px] text-white font-mono text-[10px] space-y-2 pointer-events-auto">
      <span className="font-mono text-[9px] uppercase tracking-wider text-neutral-400 block font-bold">LEGEND HUD</span>
      
      <div className="space-y-1 text-neutral-300">
        <div className="flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-white ring-2 ring-neutral-950 inline-block shrink-0" />
          <span>● Major City</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 inline-block shrink-0 ring-1 ring-emerald-500/50 animate-pulse" />
          <span>◉ Current City</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-amber-400 text-[11px] font-bold leading-none inline-block shrink-0 scale-95">★</span>
          <span>Starred Lab</span>
        </div>
      </div>
    </div>
  );
};


// --- TARGETING CENTER CROSSHAIR OVERLAY (Center) ---
interface CrosshairProps {
  gestureState: GestureState;
  hasTarget: boolean;
}

export const Crosshair: React.FC<CrosshairProps> = ({ gestureState, hasTarget }) => {
  const isControllerActive = gestureState === "STEERING" || gestureState === "INSPECT" || gestureState === "PAUSED";
  
  if (!isControllerActive) return null;

  return (
    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10 pointer-events-none select-none flex items-center justify-center">
      {/* Concentric pulse rings scaling on target detection */}
      <div 
        className={`absolute rounded-full border border-dashed transition-all duration-300 ${
          hasTarget 
            ? "w-28 h-28 border-emerald-400/80 scale-110" 
            : "w-20 h-20 border-white/20 scale-100"
        }`} 
      />
      <div 
        className={`absolute rounded-full border transition-all duration-300 pointer-events-none ${
          hasTarget 
            ? "w-16 h-16 border-emerald-400/50 bg-emerald-500/5 scale-95" 
            : "w-12 h-12 border-white/10 scale-100"
        }`} 
      />
      
      {/* Absolute center targeting dot */}
      <div className={`w-1.5 h-1.5 rounded-full transition-colors duration-300 ${hasTarget ? "bg-emerald-400" : "bg-white/40"}`} />

      {/* Tiny crossbars */}
      <div className="absolute w-4 h-[1px] bg-white/40 -translate-x-1/2 left-1/2" />
      <div className="absolute h-4 w-[1px] bg-white/40 -translate-y-1/2 top-1/2" />

      {/* Micro focus locking tags */}
      {hasTarget && (
        <span className="absolute -bottom-7 font-mono text-[8px] uppercase tracking-widest text-emerald-400 animate-pulse font-bold">
          LOCKS_ACQUIRED
        </span>
      )}
    </div>
  );
};
