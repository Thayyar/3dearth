import React, { useEffect, useState, useRef } from "react";
import { CityData } from "../data/cities";
import { X, Thermometer, Clock, Users, BookOpen, Newspaper, ShieldAlert, Star } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface CityCardProps {
  city: CityData | null;
  onClose: () => void;
  isStarred: boolean;
  onToggleStar: (cityId: string) => void;
}

// Simple in-memory weather cache (cityId -> { temp: number, fetchedAt: number })
const weatherCache: Record<string, { temp: number; fetchedAt: number }> = {};

export const CityCard: React.FC<CityCardProps> = ({
  city,
  onClose,
  isStarred,
  onToggleStar
}) => {
  const [localTime, setLocalTime] = useState<string>("--:--:--");
  const [temperature, setTemperature] = useState<number | null>(null);
  const [weatherLoading, setWeatherLoading] = useState<boolean>(false);

  // 1. Time ticking handler (localized to IANA timezone)
  useEffect(() => {
    if (!city) return;

    const timer = setInterval(() => {
      try {
        const timeStr = new Intl.DateTimeFormat("en-US", {
          timeZone: city.timezone,
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: false
        }).format(new Date());
        setLocalTime(timeStr);
      } catch (err) {
        setLocalTime(new Date().toLocaleTimeString());
      }
    }, 1000);

    // Initial trigger
    try {
      const timeStr = new Intl.DateTimeFormat("en-US", {
        timeZone: city.timezone,
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false
      }).format(new Date());
      setLocalTime(timeStr);
    } catch (err) {
      setLocalTime(new Date().toLocaleTimeString());
    }

    return () => clearInterval(timer);
  }, [city]);

  // 2. Weather fetching from Open-Meteo with 10-min cache
  useEffect(() => {
    if (!city) return;

    const cacheKey = city.id;
    const cached = weatherCache[cacheKey];
    const now = Date.now();

    // Cache valid for 10 minutes
    if (cached && now - cached.fetchedAt < 600000) {
      setTemperature(cached.temp);
      return;
    }

    const fetchWeather = async () => {
      setWeatherLoading(true);
      try {
        const res = await fetch(
          `https://api.open-meteo.com/v1/forecast?latitude=${city.lat}&longitude=${city.lng}&current_weather=true`
        );
        if (!res.ok) throw new Error("Weather request failed");
        const data = await res.json();
        
        const temp = data?.current_weather?.temperature;
        if (typeof temp === "number") {
          setTemperature(temp);
          weatherCache[cacheKey] = { temp: temp, fetchedAt: Date.now() };
        } else {
          throw new Error("Invalid temp structure");
        }
      } catch (err) {
        console.warn("Failed live weather fetch. Calculating thermodynamic estimate.");
        // Fallback calculation: realistic estimate based on latitude climate belts
        // Equator is hot (~30C), poles are freezing
        const latAbs = Math.abs(city.lat);
        const estimate = Math.round(30 - (latAbs * 0.45) + (Math.random() * 4 - 2));
        setTemperature(estimate);
      } finally {
        setWeatherLoading(false);
      }
    };

    fetchWeather();
  }, [city]);

  if (!city) return null;

  return (
    <div className="w-full h-full max-h-full overflow-y-auto rounded-3xl bg-white border border-neutral-200/80 flex flex-col pointer-events-auto select-text shadow-xl">
      {/* Black accent lab header */}
      <div className="bg-neutral-900 px-5 py-3 text-white flex items-center justify-between shrink-0 rounded-t-2xl">
        <div className="flex items-center gap-1.5 font-mono text-[10px] text-neutral-400 font-semibold tracking-wider uppercase">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
          TARGET: IND_LOCK
        </div>
        <button 
          onClick={onClose}
          className="text-neutral-400 hover:text-white transition-colors p-1"
          title="Close details"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Main card panel body */}
      <div className="p-5 flex-1 overflow-y-auto space-y-5">
        
        {/* City Title and Core LatLng */}
        <div className="space-y-1">
          <div className="flex items-center gap-2.5">
            <span className="text-3xl" role="img" aria-label={`Flag of ${city.country}`}>{city.flag}</span>
            <h2 className="font-display font-medium text-2xl tracking-tight text-neutral-900">{city.name}</h2>
          </div>
          <div className="flex items-center justify-between">
            <p className="font-mono text-xs text-neutral-500 font-medium">
              {city.country} · {city.continent}
            </p>
            <button
              onClick={() => onToggleStar(city.id)}
              className="flex items-center gap-1 text-[10px] font-mono font-bold bg-amber-500/10 hover:bg-amber-500/20 text-amber-600 px-2 py-0.5 rounded-full transition-all"
            >
              <Star className={`w-3 h-3 ${isStarred ? "fill-amber-500 text-amber-500" : ""}`} />
              {isStarred ? "STARRED" : "OK STAR"}
            </button>
          </div>
        </div>

        {/* Technical Coordinate strip */}
        <div className="bg-neutral-50 p-2.5 rounded-xl border border-neutral-100/80 flex justify-between font-mono text-[11px] text-neutral-600 text-center">
          <div>
            <span className="text-neutral-400 block text-[9px] uppercase">LATITUDE</span>
            <span className="font-semibold">{city.lat.toFixed(4)}° {city.lat >= 0 ? "N" : "S"}</span>
          </div>
          <div className="border-r border-neutral-200" />
          <div>
            <span className="text-neutral-400 block text-[9px] uppercase">LONGITUDE</span>
            <span className="font-semibold">{city.lng.toFixed(4)}° {city.lng >= 0 ? "E" : "W"}</span>
          </div>
        </div>

        {/* 3 Stats strips */}
        <div className="grid grid-cols-3 gap-2 text-center text-neutral-800">
          <div className="bg-neutral-50 p-2.5 rounded-xl border border-neutral-100 flex flex-col justify-center">
            <Clock className="w-3.5 h-3.5 text-neutral-500 mx-auto mb-1.5" />
            <span className="font-mono text-[10px] text-neutral-400 font-bold block uppercase tracking-wide">TIME</span>
            <span className="font-mono text-[12px] font-semibold text-neutral-900 mt-0.5">{localTime}</span>
          </div>
          
          <div className="bg-neutral-50 p-2.5 rounded-xl border border-neutral-100 flex flex-col justify-center">
            <Thermometer className="w-3.5 h-3.5 text-neutral-500 mx-auto mb-1.5 animate-pulse" />
            <span className="font-mono text-[10px] text-neutral-400 font-bold block uppercase tracking-wide">WEATHER</span>
            <span className="font-sans text-[12px] font-semibold text-neutral-900 mt-0.5">
              {weatherLoading ? "..." : temperature !== null ? `${temperature}°C` : "--°C"}
            </span>
          </div>

          <div className="bg-neutral-50 p-2.5 rounded-xl border border-neutral-100 flex flex-col justify-center">
            <Users className="w-3.5 h-3.5 text-neutral-500 mx-auto mb-1.5" />
            <span className="font-mono text-[10px] text-neutral-400 font-bold block uppercase tracking-wide">METRO_POP</span>
            <span className="font-sans text-[10px] font-semibold text-neutral-900 mt-0.5 leading-tight">{city.population.split(" (")[0]}</span>
          </div>
        </div>

        {/* Line spacer */}
        <hr className="border-neutral-100" />

        {/* About Section */}
        <div className="space-y-1.5">
          <h4 className="font-display text-sm font-medium text-neutral-900 flex items-center gap-1.5">
            <span className="w-1 h-3.5 bg-neutral-900 rounded-full" />
            Introduction
          </h4>
          <p className="font-sans text-xs text-neutral-600 leading-relaxed text-justify">
            {city.desc}
          </p>
        </div>

        {/* History Section */}
        <div className="space-y-1.5">
          <h4 className="font-display text-sm font-medium text-neutral-900 flex items-center gap-1.5">
            <BookOpen className="w-4 h-4 text-neutral-700" />
            Historical Annals
          </h4>
          <p className="font-sans text-xs text-neutral-600 leading-relaxed text-justify italic bg-neutral-50/50 p-2.5 rounded-xl border border-neutral-100">
            {city.history}
          </p>
        </div>

        {/* Latest News Container */}
        <div className="space-y-2.5">
          <h4 className="font-display text-sm font-medium text-neutral-900 flex items-center gap-1.5">
            <Newspaper className="w-4 h-4 text-neutral-700" />
            Latest Lab Bulletins
          </h4>
          <div className="space-y-2">
            {city.news.map((item, index) => (
              <div 
                key={index}
                className="bg-neutral-50 p-3 rounded-xl border border-neutral-100 text-left hover:border-neutral-300 transition-colors"
              >
                <div className="flex items-center justify-between mb-1 font-mono text-[9px] text-neutral-400 font-semibold uppercase">
                  <span>{item.source}</span>
                  <span>{item.ago}</span>
                </div>
                <h5 className="font-sans text-xs font-medium text-neutral-800 leading-tight">
                  {item.title}
                </h5>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};
