import React, { useState } from "react";
import {
  Sprout,
  Award,
  Clock,
  ShieldAlert,
  Zap,
  Smartphone,
  BarChart2,
  TrendingUp,
  Info,
  X,
  Lock,
  CheckCircle2,
  Sparkles,
} from "lucide-react";
import { useLocale } from "../i18n/LocaleContext";
import { useTheme } from "../theme/ThemeContext";
import { WeeklyStreakCard, StreakData, useStreakState } from "./StreakCounter";

type TimeRange = "1day" | "1week" | "1month" | "alltime";

interface BadgeItem {
  id: string;
  title: string;
  icon: string;
  unlocked: boolean;
  rule: string;
  current: number;
  target: number;
  unit: string;
  progressText: string;
}

interface AnalyticsData {
  focusTime: string;
  focusCompare: string;
  blocksCount: string;
  blocksSubtext: string;
  timeSaved: string;
  savedPercentageBadge: string;
  pickupsCount: string;
  pickupsSubtext: string;
}

interface GrowTabProps {
  streakData?: StreakData;
  onToggleDay?: (index: number) => void;
  onToggleBroken?: () => void;
  onIncrementStreak?: () => void;
}

export const GrowTab: React.FC<GrowTabProps> = ({
  streakData: propStreakData,
  onToggleDay,
  onToggleBroken,
  onIncrementStreak,
}) => {
  const { t } = useLocale();
  const { accent } = useTheme();
  const localStreakState = useStreakState();

  // Use props if provided, otherwise fallback to local hook state
  const activeStreakData = propStreakData || localStreakState.streakData;
  const handleToggleDay = onToggleDay || localStreakState.toggleDay;
  const handleToggleBroken = onToggleBroken || localStreakState.toggleBrokenState;
  const handleIncrement = onIncrementStreak || localStreakState.incrementStreak;

  const [timeRange, setTimeRange] = useState<TimeRange>("1week");
  const [selectedBadge, setSelectedBadge] = useState<BadgeItem | null>(null);
  const [showBadgeInfoModal, setShowBadgeInfoModal] = useState<boolean>(false);

  const badges: BadgeItem[] = [
    {
      id: "first_day",
      title: t.badge_first_day || "First Day",
      icon: "🌱",
      unlocked: true,
      rule: "How to Unlock: Activate ZenFocus auto-blocking and complete 1 full day of focus.",
      current: 1,
      target: 1,
      unit: "Day",
      progressText: "1/1 Day",
    },
    {
      id: "week_warrior",
      title: t.badge_week_warrior || "Week Warrior",
      icon: "🔥",
      unlocked: true,
      rule: "How to Unlock: Maintain a 7-day focus streak without disabling protection.",
      current: 7,
      target: 7,
      unit: "Days",
      progressText: "7/7 Days",
    },
    {
      id: "night_owl",
      title: t.badge_night_owl || "Night Owl Tamed",
      icon: "🦉",
      unlocked: true,
      rule: "How to Unlock: Block 10 late-night distraction attempts between 10 PM and 5 AM.",
      current: 10,
      target: 10,
      unit: "Blocked",
      progressText: "10/10 Blocked",
    },
    {
      id: "reel_breaker",
      title: t.badge_reel_breaker || "Reel Breaker",
      icon: "⚡",
      unlocked: false,
      rule: "How to Unlock: Block 100 YouTube Shorts or Instagram Reels.",
      current: 42,
      target: 100,
      unit: "Blocked",
      progressText: "42/100 Blocked",
    },
    {
      id: "deep_diver",
      title: t.badge_deep_diver || "Deep Diver",
      icon: "🥽",
      unlocked: false,
      rule: "How to Unlock: Accumulate 50 total hours of saved focus screen time.",
      current: 32,
      target: 50,
      unit: "Hours",
      progressText: "32/50 Hours",
    },
    {
      id: "zen_master",
      title: t.badge_zen_master || "Zen Master",
      icon: "👑",
      unlocked: false,
      rule: "How to Unlock: Achieve 30 consecutive days of daily screen time goals.",
      current: 12,
      target: 30,
      unit: "Days",
      progressText: "12/30 Days",
    },
  ];

  // Dynamic dataset per time range filter
  const analyticsByTimeRange: Record<TimeRange, AnalyticsData> = {
    "1day": {
      focusTime: "3h 45m",
      focusCompare: "+12% vs yesterday",
      blocksCount: "18",
      blocksSubtext: "Shorts & Reels blocked today",
      timeSaved: "1.2h",
      savedPercentageBadge: "↑ 18% less screen time",
      pickupsCount: "28",
      pickupsSubtext: "Device unlocks recorded",
    },
    "1week": {
      focusTime: "24h 10m",
      focusCompare: "+18% vs last week",
      blocksCount: "112",
      blocksSubtext: "Shorts & Reels blocked this week",
      timeSaved: "8.5h",
      savedPercentageBadge: "↑ 24% less screen time",
      pickupsCount: "185",
      pickupsSubtext: "Device unlocks recorded",
    },
    "1month": {
      focusTime: "92h 30m",
      focusCompare: "+22% vs last month",
      blocksCount: "415",
      blocksSubtext: "Shorts & Reels blocked this month",
      timeSaved: "32.0h",
      savedPercentageBadge: "↑ 31% less screen time",
      pickupsCount: "720",
      pickupsSubtext: "Device unlocks recorded",
    },
    "alltime": {
      focusTime: "340h 15m",
      focusCompare: "Lifetime deep work hours",
      blocksCount: "1,420",
      blocksSubtext: "Total blocks since installation",
      timeSaved: "115.0h",
      savedPercentageBadge: "↑ 38% total reduction",
      pickupsCount: "2,450",
      pickupsSubtext: "Lifetime device unlocks",
    },
  };

  const activeAnalytics = analyticsByTimeRange[timeRange];

  return (
    <div className="space-y-4 pb-24 animate-fade-in">
      {/* 1. ZEN TREE LEVEL STATUS CARD */}
      <div className="bg-[#1E1E1E] border border-white/5 rounded-2xl p-5 shadow-lg text-center space-y-3">
        <div
          className={`w-16 h-16 mx-auto rounded-2xl ${accent.bgLightClass} border ${accent.borderClass} flex items-center justify-center ${accent.textClass}`}
          style={{ boxShadow: `0 0 20px ${accent.glowColor}` }}
        >
          <Sprout className="w-9 h-9 stroke-[2]" />
        </div>

        <div>
          <h3 className="text-base font-extrabold text-white">{t.zen_tree}</h3>
          <p className={`text-xs font-bold ${accent.textClass} mt-0.5`}>{t.zen_tree_level}</p>
        </div>

        {/* Health Bar */}
        <div className="w-full h-2.5 rounded-full bg-zinc-800 overflow-hidden">
          <div
            className="h-full rounded-full w-[68%] transition-all duration-700"
            style={{ backgroundColor: accent.hex, boxShadow: `0 0 10px ${accent.glowColor}` }}
          />
        </div>
      </div>

      {/* 2. IN-APP DYNAMIC ANALYTICS REPORT SECTION */}
      <div className="bg-[#1E1E1E] border border-white/5 rounded-2xl p-4 shadow-lg space-y-4">
        {/* Header Title */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className={`w-8 h-8 rounded-xl ${accent.bgLightClass} flex items-center justify-center ${accent.textClass}`}>
              <BarChart2 className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm font-extrabold text-white">In-App Analytics Report</h3>
              <p className="text-[11px] text-zinc-400">Real-time digital wellbeing insights</p>
            </div>
          </div>
          <span className={`px-2.5 py-0.5 rounded-full ${accent.bgLightClass} ${accent.textClass} text-[10px] font-bold border ${accent.borderClass}`}>
            ● Live Data
          </span>
        </div>

        {/* TIME RANGE FILTER TABS (Segmented Control) */}
        <div className="grid grid-cols-4 gap-1 p-1 bg-zinc-900/90 rounded-xl border border-white/5">
          <button
            onClick={() => setTimeRange("1day")}
            className={`py-1.5 px-2 rounded-lg text-xs font-bold transition-all cursor-pointer text-center ${
              timeRange === "1day"
                ? `${accent.bgClass} text-black shadow-md`
                : "text-zinc-400 hover:text-white hover:bg-white/5"
            }`}
          >
            1 Day
          </button>
          <button
            onClick={() => setTimeRange("1week")}
            className={`py-1.5 px-2 rounded-lg text-xs font-bold transition-all cursor-pointer text-center ${
              timeRange === "1week"
                ? `${accent.bgClass} text-black shadow-md`
                : "text-zinc-400 hover:text-white hover:bg-white/5"
            }`}
          >
            1 Week
          </button>
          <button
            onClick={() => setTimeRange("1month")}
            className={`py-1.5 px-2 rounded-lg text-xs font-bold transition-all cursor-pointer text-center ${
              timeRange === "1month"
                ? `${accent.bgClass} text-black shadow-md`
                : "text-zinc-400 hover:text-white hover:bg-white/5"
            }`}
          >
            1 Month
          </button>
          <button
            onClick={() => setTimeRange("alltime")}
            className={`py-1.5 px-2 rounded-lg text-xs font-bold transition-all cursor-pointer text-center ${
              timeRange === "alltime"
                ? `${accent.bgClass} text-black shadow-md`
                : "text-zinc-400 hover:text-white hover:bg-white/5"
            }`}
          >
            All Time
          </button>
        </div>

        {/* 4 DYNAMIC ANALYTICS DASHBOARD CARDS */}
        <div className="grid grid-cols-2 gap-2.5">
          {/* Card 1: Focus Time */}
          <div className="bg-zinc-900/70 border border-white/5 rounded-xl p-3 flex flex-col justify-between space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-semibold text-zinc-400">Focus Time</span>
              <div className={`p-1 rounded-lg ${accent.bgLightClass} ${accent.textClass}`}>
                <Clock className="w-3.5 h-3.5" />
              </div>
            </div>
            <div>
              <div className="text-lg font-black text-white tracking-tight">{activeAnalytics.focusTime}</div>
              <div className="text-[10px] text-emerald-400 font-semibold flex items-center gap-1 mt-0.5">
                <TrendingUp className="w-2.5 h-2.5" />
                <span>{activeAnalytics.focusCompare}</span>
              </div>
            </div>
          </div>

          {/* Card 2: Distraction Blocks */}
          <div className="bg-zinc-900/70 border border-white/5 rounded-xl p-3 flex flex-col justify-between space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-semibold text-zinc-400">Blocks</span>
              <div className="p-1 rounded-lg bg-amber-500/10 text-amber-400">
                <ShieldAlert className="w-3.5 h-3.5" />
              </div>
            </div>
            <div>
              <div className="text-lg font-black text-white tracking-tight">{activeAnalytics.blocksCount}</div>
              <div className="text-[10px] text-zinc-400 font-medium truncate mt-0.5">
                {activeAnalytics.blocksSubtext}
              </div>
            </div>
          </div>

          {/* Card 3: Screen Time Saved */}
          <div className="bg-zinc-900/70 border border-white/5 rounded-xl p-3 flex flex-col justify-between space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-semibold text-zinc-400">Time Saved</span>
              <div className="p-1 rounded-lg bg-cyan-500/10 text-cyan-400">
                <Zap className="w-3.5 h-3.5" />
              </div>
            </div>
            <div>
              <div className="text-lg font-black text-white tracking-tight">{activeAnalytics.timeSaved}</div>
              <div className="text-[9px] font-extrabold text-cyan-300 bg-cyan-500/10 px-1.5 py-0.5 rounded-md inline-block mt-0.5 border border-cyan-500/20">
                {activeAnalytics.savedPercentageBadge}
              </div>
            </div>
          </div>

          {/* Card 4: Phone Pickups */}
          <div className="bg-zinc-900/70 border border-white/5 rounded-xl p-3 flex flex-col justify-between space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-semibold text-zinc-400">Pickups</span>
              <div className="p-1 rounded-lg bg-indigo-500/10 text-indigo-400">
                <Smartphone className="w-3.5 h-3.5" />
              </div>
            </div>
            <div>
              <div className="text-lg font-black text-white tracking-tight">{activeAnalytics.pickupsCount}</div>
              <div className="text-[10px] text-zinc-400 font-medium truncate mt-0.5">
                {activeAnalytics.pickupsSubtext}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 3. GAMIFIED 7-DAY FOCUS STREAK CARD */}
      <WeeklyStreakCard
        streakData={activeStreakData}
        onToggleDay={handleToggleDay}
        onToggleBroken={handleToggleBroken}
        onIncrement={handleIncrement}
      />

      {/* 4. BADGES UNLOCKED GRID */}
      <div className="bg-[#1E1E1E] border border-white/5 rounded-2xl p-4 shadow-lg space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <h3 className="text-xs font-bold uppercase tracking-wider text-zinc-400 flex items-center gap-1.5">
              <Award className={`w-4 h-4 ${accent.textClass}`} />
              {t.badges_unlocked}
            </h3>
            <button
              type="button"
              onClick={() => setShowBadgeInfoModal(true)}
              className="p-1 rounded-full text-zinc-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
              title="How Badges Work"
            >
              <Info className="w-3.5 h-3.5" />
            </button>
          </div>
          <span className={`text-xs font-bold ${accent.textClass}`}>
            {badges.filter((b) => b.unlocked).length} / {badges.length}
          </span>
        </div>

        <div className="grid grid-cols-3 gap-2.5">
          {badges.map((badge, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => setSelectedBadge(badge)}
              className={`p-3 rounded-xl border text-center flex flex-col items-center justify-between transition-all hover:scale-[1.03] active:scale-95 cursor-pointer ${
                badge.unlocked
                  ? `${accent.bgLightClass} ${accent.borderClass} text-zinc-100 shadow-sm hover:border-emerald-400`
                  : "bg-zinc-900/50 border-white/5 text-zinc-400 hover:border-zinc-700"
              }`}
            >
              <div className="text-2xl mb-1">{badge.icon}</div>
              <div className="text-[11px] font-bold leading-tight line-clamp-1">{badge.title}</div>
              <div className="text-[9px] mt-1 font-semibold flex flex-col items-center gap-0.5">
                {badge.unlocked ? (
                  <>
                    <span className={accent.textClass}>{t.unlocked || "Unlocked"}</span>
                    <span className="text-[9px] text-zinc-400 font-normal">{badge.progressText}</span>
                  </>
                ) : (
                  <>
                    <span className="text-zinc-500 flex items-center gap-0.5">
                      <Lock className="w-2.5 h-2.5" />
                      {t.locked || "Locked"}
                    </span>
                    <span className="text-[9px] text-zinc-400 font-medium block mt-0.5">{badge.progressText}</span>
                  </>
                )}
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Badge Detail Modal Dialog */}
      {selectedBadge && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 animate-fade-in">
          <div className="bg-[#1E1E1E] border border-white/10 rounded-2xl p-5 max-w-xs w-full shadow-2xl space-y-4 relative text-center animate-scale-up">
            <button
              type="button"
              onClick={() => setSelectedBadge(null)}
              className="absolute top-3 right-3 p-1.5 text-zinc-400 hover:text-white rounded-lg hover:bg-white/5 transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            {/* Icon & Title */}
            <div className="flex flex-col items-center space-y-1.5 pt-1">
              <div
                className={`w-14 h-14 rounded-2xl flex items-center justify-center text-3xl shadow-lg ${
                  selectedBadge.unlocked
                    ? `${accent.bgLightClass} border ${accent.borderClass}`
                    : "bg-zinc-900 border border-white/10"
                }`}
              >
                {selectedBadge.icon}
              </div>
              <h4 className="text-base font-bold text-white leading-snug">{selectedBadge.title}</h4>

              {/* Status Badge */}
              {selectedBadge.unlocked ? (
                <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 text-[11px] font-bold flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" /> Unlocked
                </span>
              ) : (
                <span className="px-2.5 py-0.5 rounded-full bg-zinc-800 text-zinc-400 border border-white/10 text-[11px] font-bold flex items-center gap-1">
                  <Lock className="w-3.5 h-3.5" /> Locked
                </span>
              )}
            </div>

            {/* Requirement / Rule */}
            <div className="bg-zinc-900/90 border border-white/5 rounded-xl p-3 text-left space-y-1">
              <span className="text-[10px] font-bold uppercase tracking-wider text-zinc-400 block">
                Unlock Requirement
              </span>
              <p className="text-xs font-semibold text-zinc-200 leading-relaxed">
                {selectedBadge.rule}
              </p>
            </div>

            {/* Live Progress Bar */}
            <div className="space-y-1.5 text-left">
              <div className="flex items-center justify-between text-xs font-semibold">
                <span className="text-zinc-400">Current Progress</span>
                <span className="text-white font-mono font-bold">
                  {selectedBadge.progressText} ({Math.min(100, Math.round((selectedBadge.current / selectedBadge.target) * 100))}%)
                </span>
              </div>
              <div className="w-full h-2.5 rounded-full bg-zinc-800 overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all duration-700 ${
                    selectedBadge.unlocked ? accent.bgClass : "bg-emerald-500"
                  }`}
                  style={{
                    width: `${Math.min(100, Math.round((selectedBadge.current / selectedBadge.target) * 100))}%`,
                  }}
                />
              </div>
            </div>

            {/* Close Button */}
            <button
              type="button"
              onClick={() => setSelectedBadge(null)}
              className="w-full py-2.5 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-white font-bold text-xs transition-colors cursor-pointer"
            >
              Close
            </button>
          </div>
        </div>
      )}

      {/* Section Info Modal Dialog */}
      {showBadgeInfoModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 animate-fade-in">
          <div className="bg-[#1E1E1E] border border-white/10 rounded-2xl p-5 max-w-xs w-full shadow-2xl space-y-3 relative text-left animate-scale-up">
            <button
              type="button"
              onClick={() => setShowBadgeInfoModal(false)}
              className="absolute top-3 right-3 p-1.5 text-zinc-400 hover:text-white rounded-lg hover:bg-white/5 transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="flex items-center gap-2">
              <div className={`w-8 h-8 rounded-xl ${accent.bgLightClass} flex items-center justify-center ${accent.textClass}`}>
                <Award className="w-4 h-4" />
              </div>
              <h4 className="text-sm font-bold text-white">How Badges Work</h4>
            </div>

            <p className="text-xs text-zinc-300 leading-relaxed">
              ZenFocus awards gamification badges when you reach digital wellness milestones—such as maintaining daily focus streaks, blocking Shorts & Reels, or saving hours of screen time.
            </p>

            <div className="bg-zinc-900/80 border border-white/5 rounded-xl p-2.5 text-[11px] text-zinc-400 space-y-1">
              <div className="font-bold text-emerald-400 flex items-center gap-1">
                <Sparkles className="w-3 h-3" /> Auto-Unlocking
              </div>
              <div>
                Badges automatically unlock as you reach each target requirement. Tap any badge card to view its unlock rule and progress!
              </div>
            </div>

            <button
              type="button"
              onClick={() => setShowBadgeInfoModal(false)}
              className="w-full py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-black font-bold text-xs transition-colors cursor-pointer"
            >
              Got It!
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
