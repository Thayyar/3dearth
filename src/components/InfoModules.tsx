import React, { useState } from "react";
import { CityData } from "../data/cities";
import { Globe, Compass, Sun, Map, Clock, Star, Landmark } from "lucide-react";

// --- GESTURES GRID MODULE ---
export const StepCards: React.FC = () => {
  const steps = [
    {
      num: "01",
      emoji: "🖐️",
      name: "Open palm",
      desc: "Raise your open palm over the webcam frame. Gently pivot left, right, up, or down — the Earth tracks your direct spatial momentum."
    },
    {
      num: "02",
      emoji: "☝️",
      name: "One finger",
      desc: "Extend your index finger while curling other nodes (point mode). The planet freezes, immediately locking onto the nearest city."
    },
    {
      num: "03",
      emoji: "👌",
      name: "OK sign",
      desc: "Pinch your thumb and index tips together while raising other fingers. Instantly toggles a golden star for the currently viewed city."
    },
    {
      num: "04",
      emoji: "✊",
      name: "Fist sign",
      desc: "Curl all fingers fully. The tracking system signs off, showing all city dots and leaving the Earth to slowly resume auto-rotation."
    }
  ];

  return (
    <section className="space-y-6 pt-6">
      <div className="space-y-2 text-left">
        <span className="font-mono text-xs uppercase tracking-wider text-neutral-500 font-bold block">
          Module 01 · Hand Interaction
        </span>
        <h2 className="font-display font-medium text-3xl tracking-tight text-neutral-900">
          Four gestures. One planet that listens.
        </h2>
        <p className="font-sans text-sm text-neutral-600 max-w-2xl">
          Interact seamlessly in real-time. MediaPipe interprets hand joints and locks targets without ever touching physical peripherals.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {steps.map((s) => (
          <div
            key={s.num}
            className="group relative bg-white border border-neutral-200/80 rounded-2xl p-5 hover:border-neutral-900 transition-all duration-300 flex flex-col justify-between text-left space-y-4"
          >
            {/* Top row */}
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs text-neutral-400 font-bold">{s.num}</span>
              <div className="w-10 h-10 rounded-xl bg-neutral-100 flex items-center justify-center text-xl group-hover:bg-neutral-950 transition-colors duration-300">
                <span className="group-hover:scale-110 transition-transform duration-300" role="img" aria-hidden="true">
                  {s.emoji}
                </span>
              </div>
            </div>

            {/* Content text */}
            <div className="space-y-1.5 flex-1 select-none">
              <h4 className="font-display font-semibold text-base text-neutral-900">
                {s.name}
              </h4>
              <p className="font-sans text-xs text-neutral-500 leading-relaxed">
                {s.desc}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};


// --- GEOGRAPHY 101 CONCEPT CARDS ---
export const ConceptCards: React.FC = () => {
  const concepts = [
    {
      tag: "GRID SYSTEM",
      chip: "lat: -90° → 90°",
      title: "Cartographic Coordinates",
      desc: "Cartography segments the spherical coordinates of Earth into degrees of latitude mapping distance north or south of the Equator, and degrees of longitude mapping distance east or west of the Prime Meridian in Greenwich, London.",
      icon: <Compass className="w-4 h-4 text-neutral-700" />
    },
    {
      tag: "THERMAL BELTS",
      chip: "5 major climates",
      title: "Climatology Layout",
      desc: "The tilt axial alignment classifies solar light into major atmospheric belts: the Tropical Zone at the equator, dual Arid subtropics, Temperate zones governing the mid-latitudes, cold Continental belts, and Polar regimes at both rotational caps.",
      icon: <Sun className="w-4 h-4 text-neutral-700" />
    },
    {
      tag: "CHRONOMETRIC",
      chip: "24 standard zones",
      title: "Universal Rotational Time",
      desc: "As the Earth completes one full counter-clockwise rotation every 24 hours, the surface is chronometrically split into 24 distinct time zones relative to Coordinated Universal Time (UTC), with localized adjustments governed by IANA specifications.",
      icon: <Clock className="w-4 h-4 text-neutral-700" />
    }
  ];

  return (
    <section className="space-y-6 pt-12 border-t border-neutral-200/60">
      <div className="space-y-2 text-left">
        <span className="font-mono text-xs uppercase tracking-wider text-neutral-500 font-bold block">
          Module 02 · Fundamentals
        </span>
        <h2 className="font-display font-medium text-3xl tracking-tight text-neutral-900">
          Curated Cartography 101.
        </h2>
        <p className="font-sans text-sm text-neutral-600 max-w-2xl">
          Core geographic structures translating coordinate geometry, environmental belts, and universal solar time coordinates.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {concepts.map((c) => (
          <div
            key={c.tag}
            className="bg-white border border-neutral-200/80 rounded-2xl p-5 flex flex-col justify-between text-left space-y-4 shadow-[0_1px_2px_rgba(0,0,0,0.02)]"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[9px] font-bold text-neutral-400 tracking-wider">
                  {c.tag}
                </span>
                <span className="font-mono text-[10px] font-semibold text-neutral-600 bg-neutral-100 border border-neutral-200/60 px-2 py-0.5 rounded-full">
                  {c.chip}
                </span>
              </div>
              <h3 className="font-display font-medium text-lg text-neutral-900 flex items-center gap-2">
                {c.icon}
                {c.title}
              </h3>
              <p className="font-sans text-xs text-neutral-500 leading-relaxed text-left text-justify select-none">
                {c.desc}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};


// --- CITIES ATLAS GRID MODULE ---
interface CitiesAtlasProps {
  cities: CityData[];
  onSelectCity: (city: CityData) => void;
  selectedCity: CityData | null;
}

export const CitiesAtlas: React.FC<CitiesAtlasProps> = ({
  cities,
  onSelectCity,
  selectedCity
}) => {
  const [activeContinent, setActiveContinent] = useState<string>("All");

  const continents = ["All", "Asia", "Europe", "North America", "South America", "Africa", "Oceania"];

  const filteredCities = activeContinent === "All" 
    ? cities 
    : cities.filter(c => c.continent === activeContinent);

  return (
    <section className="space-y-6 pt-12 border-t border-neutral-200/60">
      <div className="space-y-2 text-left">
        <span className="font-mono text-xs uppercase tracking-wider text-neutral-500 font-bold block">
          Module 03 · The Atlas Index
        </span>
        <h2 className="font-display font-medium text-3xl tracking-tight text-neutral-900">
          70 cities, six continents.
        </h2>
        <p className="font-sans text-sm text-neutral-600 max-w-2xl">
          Inspect metropolises with real-time weather and geo-coordinates. Click a city chip below to instantly steer the planetary sphere toward its focal coordinates.
        </p>
      </div>

      {/* Continent filters */}
      <div className="flex flex-wrap gap-1.5 justify-start">
        {continents.map((cont) => (
          <button
            key={cont}
            onClick={() => setActiveContinent(cont)}
            className={`font-mono text-[10px] uppercase font-bold tracking-wider px-3.5 py-1.5 rounded-full border transition-all ${
              activeContinent === cont
                ? "bg-neutral-950 border-neutral-950 text-white"
                : "bg-white border-neutral-200 text-neutral-600 hover:border-neutral-400"
            }`}
          >
            {cont}
          </button>
        ))}
      </div>

      {/* Responsive grid of CityChips */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-2">
        {filteredCities.map((city) => {
          const isSelected = selectedCity?.id === city.id;

          return (
            <button
              key={city.id}
              onClick={() => onSelectCity(city)}
              className={`group px-3 py-2.5 rounded-xl border flex items-center justify-between text-left transition-all duration-200 ${
                isSelected
                  ? "bg-neutral-950 border-neutral-950 text-white shadow-xl"
                  : "bg-white border-neutral-200/80 text-neutral-800 hover:border-neutral-400 hover:bg-neutral-50"
              }`}
            >
              <div className="flex items-center gap-2 min-w-0">
                <span className="text-base shrink-0" role="img" aria-label={`Flag of ${city.country}`}>{city.flag}</span>
                <span className="font-sans text-xs font-semibold truncate">
                  {city.name}
                </span>
              </div>
              <span className={`font-mono text-[8px] tracking-wide shrink-0 font-bold ${isSelected ? "text-emerald-400" : "text-neutral-400 group-hover:text-neutral-600"}`}>
                {city.lat.toFixed(0)}°, {city.lng.toFixed(0)}°
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
};
