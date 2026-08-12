import React, { useState, useEffect } from "react";
import { Flame, Check, X, Sparkles, Info, RefreshCw, Trophy, Zap, ShieldCheck } from "lucide-react";
import { useTheme } from "../theme/ThemeContext";

export interface DayStreakItem {
  day: string;
  fullDay: string;
  active: boolean;
  dateStr: string;
}

export interface StreakData {
  count: number;
  isBroken: boolean;
  history: DayStreakItem[];
}

const INITIAL_STREAK: StreakData = {
  count: 7,
  isBroken: false,
  history: [
    { day: "S", fullDay: "Sun", active: true, dateStr: "Aug 6" },
    { day: "M", fullDay: "Mon", active: true, dateStr: "Aug 7" },
    { day: "T", fullDay: "Tue", active: true, dateStr: "Aug 8" },
    { day: "W", fullDay: "Wed", active: true, dateStr: "Aug 9" },
    { day: "T", fullDay: "Thu", active: true, dateStr: "Aug 10" },
    { day: "F", fullDay: "Fri", active: true, dateStr: "Aug 11" },
    { day: "S", fullDay: "Sat", active: true, dateStr: "Aug 12" },
  ],
};

// 1. Custom Flame Icon with Orange-Yellow -> Emerald Gradient Glow
export const FlameGradientIcon: React.FC<{ isBroken?: boolean; sizeClass?: string }> = ({
  isBroken,
  sizeClass = "w-4 h-4",
}) => {
  if (isBroken) {
    return (
      <div className="relative flex items-center justify-center shrink-0">
        <Flame className={`${sizeClass} text-zinc-500 stroke-[2]`} />
      </div>
    );
  }

  return (
    <div className="relative flex items-center justify-center shrink-0">
      <svg width="0" height="0" className="absolute">
        <defs>
          <linearGradient id="zenFlameGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#F59E0B" />
            <stop offset="45%" stopColor="#EF4444" />
            <stop offset="100%" stopColor="#10B981" />
          </linearGradient>
        </defs>
      </svg>
      <Flame
        className={`${sizeClass} stroke-[2.2] animate-pulse`}
        style={{
          stroke: "url(#zenFlameGrad)",
          filter: "drop-shadow(0 0 6px rgba(16, 185, 129, 0.6))",
        }}
      />
    </div>
  );
};

// Custom Hook or Local Storage State manager for streak
export function useStreakState() {
  const [streakData, setStreakData] = useState<StreakData>(() => {
    try {
      const saved = localStorage.getItem("zenfocus_streak_data");
      if (saved) {
        return JSON.parse(saved);
      }
    } catch {
      // fallback
    }
    return INITIAL_STREAK;
  });

  useEffect(() => {
    try {
      localStorage.setItem("zenfocus_streak_data", JSON.stringify(streakData));
    } catch {
      // ignore
    }
  }, [streakData]);

  const toggleDay = (index: number) => {
    setStreakData((prev) => {
      const newHistory = [...prev.history];
      newHistory[index] = { ...newHistory[index], active: !newHistory[index].active };
      const activeCount = newHistory.filter((d) => d.active).length;
      return {
        ...prev,
        count: activeCount,
        isBroken: activeCount === 0,
        history: newHistory,
      };
    });
  };

  const toggleBrokenState = () => {
    setStreakData((prev) => {
      const nextBroken = !prev.isBroken;
      if (nextBroken) {
        return {
          ...prev,
          isBroken: true,
          count: 0,
          history: prev.history.map((h) => ({ ...h, active: false })),
        };
      } else {
        return INITIAL_STREAK;
      }
    });
  };

  const incrementStreak = () => {
    setStreakData((prev) => ({
      ...prev,
      count: prev.count + 1,
      isBroken: false,
      history: prev.history.map((h) => ({ ...h, active: true })),
    }));
  };

  return {
    streakData,
    toggleDay,
    toggleBrokenState,
    incrementStreak,
  };
}

// 2. Mini Pill Badge for Top Header Toolbar
export const HeaderStreakPill: React.FC<{
  streakData: StreakData;
  onClick: () => void;
}> = ({ streakData, onClick }) => {
  const { accent } = useTheme();

  return (
    <button
      onClick={onClick}
      className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#1E293B] border transition-all cursor-pointer shadow-md group ${
        streakData.isBroken
          ? "border-zinc-700 hover:border-zinc-500 text-zinc-400"
          : "border-emerald-500/30 hover:border-emerald-500/60 text-white"
      }`}
      style={{
        boxShadow: streakData.isBroken
          ? "none"
          : "0 0 12px rgba(16, 185, 129, 0.15)",
      }}
      title={
        streakData.isBroken
          ? "Streak Broken - Start a new streak today!"
          : `${streakData.count} Day Focus Streak Active!`
      }
    >
      <FlameGradientIcon isBroken={streakData.isBroken} sizeClass="w-4 h-4" />
      <span className="text-xs font-extrabold tracking-tight">
        {streakData.isBroken ? "0 Days" : `${streakData.count} Days`}
      </span>
    </button>
  );
};

// 3. Weekly Streak Card Component (Used in SettingsTab or Main Views)
export const WeeklyStreakCard: React.FC<{
  streakData: StreakData;
  onToggleDay?: (index: number) => void;
  onToggleBroken?: () => void;
  onIncrement?: () => void;
}> = ({ streakData, onToggleDay, onToggleBroken, onIncrement }) => {
  const { accent } = useTheme();

  return (
    <div className="bg-[#1E293B] border border-emerald-500/30 rounded-2xl p-4 sm:p-5 shadow-xl space-y-3.5 relative overflow-hidden">
      {/* Background Subtle Accent Glow */}
      <div className="absolute -top-10 -right-10 w-32 h-32 bg-emerald-500/10 rounded-full blur-2xl pointer-events-none" />

      {/* Card Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center">
            <FlameGradientIcon isBroken={streakData.isBroken} sizeClass="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-white flex items-center gap-1.5">
              <span>7-Day Focus Streak</span>
              {streakData.isBroken ? (
                <span className="px-2 py-0.5 rounded-full bg-red-500/20 text-red-400 border border-red-500/30 text-[10px] font-bold">
                  Broken
                </span>
              ) : (
                <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 text-[10px] font-bold flex items-center gap-1">
                  <Sparkles className="w-3 h-3" /> Active
                </span>
              )}
            </h3>
            <p className="text-[11px] text-zinc-400">
              {streakData.isBroken
                ? "Start a new streak today!"
                : `${streakData.count} consecutive days of protected screen time`}
            </p>
          </div>
        </div>

        {/* Counter Badge */}
        <div className="text-right">
          <span className="text-lg font-black text-white font-mono leading-none">
            {streakData.isBroken ? "0" : streakData.count}
          </span>
          <span className="text-xs text-zinc-400 block font-semibold">
            {streakData.count === 1 ? "Day Streak" : "Days Streak"}
          </span>
        </div>
      </div>

      {/* 7-Day Row Grid (S M T W T F S) */}
      <div className="grid grid-cols-7 gap-1.5 pt-1">
        {streakData.history.map((item, idx) => {
          const isActive = !streakData.isBroken && item.active;
          return (
            <button
              key={idx}
              type="button"
              onClick={() => onToggleDay && onToggleDay(idx)}
              className={`flex flex-col items-center justify-between p-2 rounded-xl border transition-all cursor-pointer ${
                isActive
                  ? "bg-emerald-500/15 border-emerald-500/40 text-emerald-300 shadow-sm hover:border-emerald-400"
                  : "bg-zinc-900/60 border-white/5 text-zinc-500 hover:border-zinc-700"
              }`}
            >
              <span className="text-[10px] font-bold tracking-wider">{item.day}</span>
              <div
                className={`w-6 h-6 rounded-full flex items-center justify-center my-1.5 transition-transform ${
                  isActive
                    ? "bg-emerald-500 text-black shadow-md shadow-emerald-500/30 scale-105"
                    : "bg-zinc-800 text-zinc-600 border border-white/5"
                }`}
              >
                {isActive ? (
                  <Check className="w-3.5 h-3.5 stroke-[3]" />
                ) : (
                  <X className="w-3 h-3" />
                )}
              </div>
              <span className="text-[9px] font-mono text-zinc-400">{item.dateStr.split(" ")[1]}</span>
            </button>
          );
        })}
      </div>

      {/* Encouraging Footer & Interactive Controls */}
      <div className="flex items-center justify-between pt-1 border-t border-white/5 text-xs">
        <div className="flex items-center gap-1.5 text-zinc-300 font-medium">
          {streakData.isBroken ? (
            <span className="text-amber-400 font-semibold flex items-center gap-1">
              💪 Start a new streak today! Block distractions to light up your flame.
            </span>
          ) : (
            <span className="text-emerald-400 font-semibold flex items-center gap-1">
              🌟 Outstanding momentum! Keep up the daily focus habit.
            </span>
          )}
        </div>

        {/* Interactive Simulation Action Buttons */}
        <div className="flex items-center gap-2 shrink-0">
          {onToggleBroken && (
            <button
              type="button"
              onClick={onToggleBroken}
              className="px-2.5 py-1 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-300 text-[10px] font-bold border border-white/10 cursor-pointer transition-all"
              title="Test toggling active vs broken streak"
            >
              {streakData.isBroken ? "Restore Streak" : "Simulate Break"}
            </button>
          )}
          {onIncrement && !streakData.isBroken && (
            <button
              type="button"
              onClick={onIncrement}
              className="px-2.5 py-1 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-black text-[10px] font-extrabold cursor-pointer transition-all shadow-sm"
              title="Add 1 day to streak"
            >
              +1 Day
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

// 4. Streak Detail Pop-Up Modal (Opens on Header Pill Click) - Sleek Thin Status Card
export const StreakDetailModal: React.FC<{
  isOpen: boolean;
  onClose: () => void;
  streakData: StreakData;
  onToggleDay?: (index: number) => void;
  onToggleBroken?: () => void;
  onIncrement?: () => void;
}> = ({ isOpen, onClose, streakData, onToggleDay }) => {
  if (!isOpen) return null;

  const activeDaysCount = streakData.isBroken
    ? 0
    : streakData.history.filter((h) => h.active).length;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 animate-fade-in"
      onClick={onClose}
    >
      <div
        className="bg-[#1E293B] border border-emerald-500/30 rounded-2xl p-4 max-w-[320px] w-full shadow-2xl relative space-y-3.5 text-center animate-scale-up"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header: Flame Icon + Title + Active Count + Close X */}
        <div className="flex items-center justify-between gap-2 border-b border-white/5 pb-2.5">
          <div className="flex items-center gap-1.5 min-w-0">
            <FlameGradientIcon isBroken={streakData.isBroken} sizeClass="w-4 h-4" />
            <h3 className="text-xs font-extrabold text-white tracking-wide truncate">
              Weekly Streak Progress
            </h3>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <span className="px-2 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-[11px] font-mono font-bold flex items-center gap-1">
              🔥 {activeDaysCount} / 7 Days
            </span>
            <button
              type="button"
              onClick={onClose}
              className="p-1 text-zinc-400 hover:text-white rounded-lg hover:bg-white/10 transition-colors cursor-pointer"
              title="Close"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* 7-Day Horizontal Overview Circles (S M T W T F S) */}
        <div className="grid grid-cols-7 gap-1.5 py-1">
          {streakData.history.map((item, idx) => {
            const isActive = !streakData.isBroken && item.active;
            const isMissed = streakData.isBroken || (!item.active && idx < 5); // past missed day or broken

            return (
              <button
                key={idx}
                type="button"
                onClick={() => onToggleDay && onToggleDay(idx)}
                className="flex flex-col items-center gap-1 cursor-pointer group"
                title={`${item.fullDay}: ${isActive ? "Active" : isMissed ? "Missed" : "Upcoming"}`}
              >
                <span className="text-[9px] font-extrabold text-zinc-400 uppercase leading-none">
                  {item.day}
                </span>

                <div
                  className={`w-7 h-7 rounded-full flex items-center justify-center transition-all ${
                    isActive
                      ? "bg-emerald-500/20 border border-emerald-500/50 text-emerald-300 shadow-[0_0_8px_rgba(16,185,129,0.3)] group-hover:scale-105"
                      : isMissed
                      ? "bg-rose-500/10 border border-rose-500/30 text-rose-400 group-hover:scale-105"
                      : "bg-zinc-800/60 border border-white/10 text-zinc-500 group-hover:scale-105"
                  }`}
                >
                  {isActive ? (
                    <Check className="w-3.5 h-3.5 text-emerald-400 stroke-[3]" />
                  ) : isMissed ? (
                    <X className="w-3 h-3 text-rose-400 stroke-[2.5]" />
                  ) : (
                    <span className="w-1.5 h-1.5 rounded-full bg-zinc-600" />
                  )}
                </div>
              </button>
            );
          })}
        </div>

        {/* 1-Line Status Subtitle */}
        <div className="bg-zinc-900/60 border border-white/5 rounded-xl p-2 text-center">
          {streakData.isBroken ? (
            <p className="text-xs font-semibold text-amber-400 leading-tight">
              Streak broken. Start a new focus streak today!
            </p>
          ) : (
            <p className="text-xs font-semibold text-emerald-400 leading-tight">
              {activeDaysCount} day streak maintained! Keep up the focus.
            </p>
          )}
        </div>

        {/* Dismiss Button */}
        <button
          type="button"
          onClick={onClose}
          className="w-full py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-black font-extrabold text-xs transition-all cursor-pointer shadow-md active:scale-98"
        >
          Close
        </button>
      </div>
    </div>
  );
};
