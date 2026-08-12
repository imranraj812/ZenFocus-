import React, { useState, useEffect } from "react";
import { ShieldAlert, ArrowLeft, Heart, Wind } from "lucide-react";
import { useTheme } from "../theme/ThemeContext";

interface BlockOverlayModalProps {
  appName: string;
  onClose: () => void;
}

export const BlockOverlayModal: React.FC<BlockOverlayModalProps> = ({ appName, onClose }) => {
  const { accent } = useTheme();
  const [breathingSeconds, setBreathingSeconds] = useState<number>(7);

  // Sync block count in offline localStorage cache on mount
  useEffect(() => {
    const prevCount = parseInt(localStorage.getItem("zenfocus_total_blocks_recorded") || "118", 10);
    const newCount = prevCount + 1;
    localStorage.setItem("zenfocus_total_blocks_recorded", newCount.toString());

    const prevSaved = parseInt(localStorage.getItem("zenfocus_time_saved_minutes") || "142", 10);
    localStorage.setItem("zenfocus_time_saved_minutes", (prevSaved + 5).toString());
    localStorage.setItem("zenfocus_last_blocked_app", appName);
    localStorage.setItem("zenfocus_last_block_timestamp", new Date().toISOString());
  }, [appName]);

  useEffect(() => {
    if (breathingSeconds > 0) {
      const timer = setTimeout(() => {
        setBreathingSeconds((prev) => prev - 1);
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, [breathingSeconds]);

  return (
    <div className="fixed inset-0 z-50 bg-[#121212] flex flex-col justify-between p-6 animate-fade-in text-white">
      {/* Top Bar */}
      <div className="flex items-center justify-between">
        <button
          onClick={onClose}
          className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-zinc-800/80 border border-white/10 text-xs font-bold text-zinc-300 hover:text-white hover:bg-zinc-700 cursor-pointer transition-all"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Exit Simulation</span>
        </button>

        <div className={`flex items-center gap-1.5 px-3 py-1 rounded-full ${accent.bgLightClass} border ${accent.borderClass} ${accent.textClass} text-xs font-semibold`}>
          <ShieldAlert className="w-3.5 h-3.5" />
          <span>ZenFocus Block Shield</span>
        </div>
      </div>

      {/* Center Breathing & Block Alert */}
      <div className="max-w-md mx-auto text-center space-y-6 my-auto">
        {/* Animated Glowing Ring */}
        <div className="relative w-32 h-32 mx-auto flex items-center justify-center">
          <div
            className="absolute inset-0 rounded-full animate-ping opacity-30"
            style={{ backgroundColor: accent.hex }}
          />
          <div
            className={`w-28 h-28 rounded-full ${accent.bgLightClass} border-2 ${accent.textClass} flex items-center justify-center shadow-2xl`}
            style={{ borderColor: accent.hex, boxShadow: `0 0 30px ${accent.glowColor}` }}
          >
            <Wind className="w-12 h-12 animate-pulse" />
          </div>
        </div>

        <div>
          <h2 className="text-xl font-extrabold text-white tracking-tight">
            {appName} Blocked
          </h2>
          <p className="text-xs text-zinc-400 mt-1 max-w-xs mx-auto">
            ZenFocus interrupted this trigger to protect your attention span and mental clarity.
          </p>
        </div>

        {/* Mindful Pause Box */}
        <div className="bg-[#1E1E1E] border border-white/10 rounded-2xl p-5 shadow-2xl space-y-3">
          <div className={`flex items-center justify-center gap-2 ${accent.textClass} text-xs font-bold uppercase tracking-wider`}>
            <Heart className="w-4 h-4 fill-current opacity-30" />
            <span>Mindful Breathing Pause</span>
          </div>

          <div className="text-4xl font-black text-white font-mono">
            00:0{breathingSeconds}
          </div>

          <p className="text-[11px] text-zinc-400">
            {breathingSeconds > 0
              ? "Take a slow, deep breath in... and out."
              : "Mindful pause completed. Choose focus."}
          </p>
        </div>
      </div>

      {/* Bottom Actions */}
      <div className="max-w-md mx-auto w-full space-y-2">
        <button
          onClick={onClose}
          className={`w-full py-3.5 rounded-xl ${accent.bgClass} text-black font-extrabold text-xs tracking-wide shadow-lg hover:opacity-90 transition-all cursor-pointer`}
          style={{ boxShadow: `0 4px 20px ${accent.glowColor}` }}
        >
          Return to ZenFocus
        </button>

        <p className="text-[10px] text-center text-zinc-500">
          Simulated Accessibility Service overlay response for native Android.
        </p>
      </div>
    </div>
  );
};
