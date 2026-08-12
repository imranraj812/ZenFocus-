import React, { useEffect, useState } from "react";
import { Shield, Sprout, Sparkles } from "lucide-react";
import { useTheme } from "../theme/ThemeContext";
import { useLocale } from "../i18n/LocaleContext";

interface SplashScreenProps {
  onFinish: () => void;
  durationMs?: number;
}

export const SplashScreen: React.FC<SplashScreenProps> = ({
  onFinish,
  durationMs = 1500,
}) => {
  const { accent } = useTheme();
  const { t } = useLocale();
  const [isFadingOut, setIsFadingOut] = useState(false);

  useEffect(() => {
    // Hold splash screen for durationMs (e.g. 1500ms) then trigger fade out
    const timer = setTimeout(() => {
      setIsFadingOut(true);
      const finishTimer = setTimeout(() => {
        onFinish();
      }, 300); // 300ms fade transition
      return () => clearTimeout(finishTimer);
    }, durationMs);

    return () => clearTimeout(timer);
  }, [durationMs, onFinish]);

  return (
    <div
      className={`fixed inset-0 z-50 bg-[#121212] flex flex-col items-center justify-center p-6 text-center select-none transition-opacity duration-300 ${
        isFadingOut ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
    >
      {/* Background Ambient Glow */}
      <div
        className="absolute w-72 h-72 rounded-full blur-3xl opacity-20 animate-pulse pointer-events-none"
        style={{ backgroundColor: accent.hex }}
      />

      {/* Main Logo Container */}
      <div className="relative flex flex-col items-center animate-fade-in space-y-5">
        {/* Glowing Shield Sprout Badge */}
        <div className="relative">
          {/* Pulsing Outer Ring */}
          <div
            className="absolute -inset-3 rounded-3xl opacity-40 blur-lg animate-pulse"
            style={{ backgroundColor: accent.hex }}
          />

          <div
            className={`w-24 h-24 rounded-3xl ${accent.bgLightClass} border-2 ${accent.borderFocusClass} flex items-center justify-center relative shadow-2xl transition-all`}
            style={{ boxShadow: `0 0 35px ${accent.glowColor}` }}
          >
            <Shield className={`w-12 h-12 ${accent.textClass} stroke-[2]`} />
            <Sprout className="w-6 h-6 text-emerald-400 absolute bottom-3 right-3 stroke-[2.5]" />
          </div>
        </div>

        {/* Title & Tagline */}
        <div className="space-y-1.5">
          <h1 className="text-3xl font-extrabold text-white tracking-tight flex items-center justify-center gap-2">
            <span>{t.app_name || "ZenFocus"}</span>
            <Sparkles className={`w-5 h-5 ${accent.textClass} animate-bounce`} />
          </h1>
          <p className="text-sm font-medium text-zinc-400 tracking-wide">
            Protect Your Attention
          </p>
        </div>

        {/* Minimal Progress Indicator */}
        <div className="w-36 h-1 bg-zinc-800 rounded-full overflow-hidden mt-6">
          <div
            className={`h-full ${accent.bgClass} rounded-full animate-pulse transition-all`}
            style={{
              width: "100%",
              animationDuration: `${durationMs}ms`,
            }}
          />
        </div>

      </div>
    </div>
  );
};
