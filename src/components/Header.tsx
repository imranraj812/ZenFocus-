import React, { useState } from "react";
import { Sprout, Settings } from "lucide-react";
import { useLocale } from "../i18n/LocaleContext";
import { useTheme } from "../theme/ThemeContext";
import { HeaderStreakPill, StreakDetailModal, StreakData } from "./StreakCounter";

interface HeaderProps {
  onOpenSettings?: () => void;
  streakData: StreakData;
  onToggleDay?: (index: number) => void;
  onToggleBroken?: () => void;
  onIncrementStreak?: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  onOpenSettings,
  streakData,
  onToggleDay,
  onToggleBroken,
  onIncrementStreak,
}) => {
  const { t } = useLocale();
  const { accent } = useTheme();
  const [isStreakModalOpen, setIsStreakModalOpen] = useState<boolean>(false);

  return (
    <header className="sticky top-0 z-40 bg-[#121212]/95 backdrop-blur-md border-b border-white/5 px-4 py-3">
      <div className="max-w-xl mx-auto flex items-center justify-between">
        {/* Top Left: ZenFocus Sprout Icon, App Title & Subtitle */}
        <div className="flex items-center gap-2.5 sm:gap-3">
          <div
            className={`w-10 h-10 rounded-xl ${accent.bgLightClass} border ${accent.borderClass} flex items-center justify-center ${accent.textClass}`}
            style={{ boxShadow: `0 0 15px ${accent.glowColor}` }}
          >
            <Sprout className="w-5 h-5 stroke-[2.2]" />
          </div>
          <div>
            <h1 className="text-base sm:text-lg font-bold text-white tracking-tight leading-none flex items-center gap-1.5">
              {t.app_name}
            </h1>
            <p className="text-[11px] sm:text-xs text-zinc-400 mt-0.5">{t.app_subtitle}</p>
          </div>
        </div>

        {/* Top Right: Streak Counter Pill + Settings Gear Icon */}
        <div className="flex items-center gap-2">
          {/* Gamified Streak Pill Badge */}
          <HeaderStreakPill
            streakData={streakData}
            onClick={() => setIsStreakModalOpen(true)}
          />

          {/* Settings Button */}
          {onOpenSettings && (
            <button
              onClick={onOpenSettings}
              className="flex items-center justify-center p-2 rounded-xl bg-[#1E1E1E] border border-white/10 hover:border-white/30 text-zinc-200 transition-all cursor-pointer hover:bg-zinc-800"
              title="Open App Settings & Theme"
            >
              <Settings className={`w-5 h-5 ${accent.textClass}`} />
            </button>
          )}
        </div>
      </div>

      {/* Streak Modal Pop-up */}
      <StreakDetailModal
        isOpen={isStreakModalOpen}
        onClose={() => setIsStreakModalOpen(false)}
        streakData={streakData}
        onToggleDay={onToggleDay}
        onToggleBroken={onToggleBroken}
        onIncrement={onIncrementStreak}
      />
    </header>
  );
};

