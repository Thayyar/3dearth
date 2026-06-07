import React from "react";
import { Globe } from "lucide-react";

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="pt-16 pb-12 border-t border-neutral-200/60 mt-16 flex flex-col sm:flex-row items-center justify-between gap-4 font-sans text-xs text-neutral-500">
      
      {/* Brand logo & caption */}
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 rounded-full bg-neutral-900 flex items-center justify-center text-white">
          <Globe className="w-4 h-4 text-emerald-400" />
        </div>
        <div className="text-left">
          <div className="font-display font-bold text-neutral-900 text-sm leading-tight tracking-tight">
            Geo·Lab
          </div>
          <div className="font-mono text-[9px] uppercase tracking-wider text-neutral-400 font-bold leading-none mt-0.5">
            An open educational tool · MediaPipe + Three.js
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="font-mono text-[10px] text-neutral-400 select-none">
        © {currentYear} GEO·LAB SPACE AGENCY. ALL RIGHTS RESERVED.
      </div>
    </footer>
  );
};
