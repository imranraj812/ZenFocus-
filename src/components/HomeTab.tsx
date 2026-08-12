import React, { useState, useEffect } from "react";
import { Zap, Smartphone, Clock, Sprout, RefreshCw, Sparkles, Bell, BellRing, Sliders, Check, AlertTriangle, ShieldAlert, CheckCircle2 } from "lucide-react";
import { useLocale } from "../i18n/LocaleContext";
import { useTheme } from "../theme/ThemeContext";

interface HomeTabProps {
  quickFocusActive: boolean;
  setQuickFocusActive: (active: boolean) => void;
}

// Helper to trigger subtle tactile haptic vibration feedback
const triggerHapticFeedback = (pattern: number | number[] = 15) => {
  if (typeof window !== "undefined" && typeof navigator !== "undefined" && "vibrate" in navigator) {
    try {
      navigator.vibrate(pattern);
    } catch {
      // Ignore if vibration API is restricted or not supported by browser
    }
  }
};

export const HomeTab: React.FC<HomeTabProps> = ({ quickFocusActive, setQuickFocusActive }) => {
  const { t, currentLanguage } = useLocale();
  const { accent } = useTheme();

  // Screen time state (stored in minutes)
  const [dailyGoalMinutes, setDailyGoalMinutes] = useState<number>(() => {
    const saved = localStorage.getItem("zenfocus_daily_goal_minutes");
    return saved ? parseInt(saved, 10) : 120; // Default 2 hours (120 mins)
  });

  const [currentUsageMinutes, setCurrentUsageMinutes] = useState<number>(() => {
    const saved = localStorage.getItem("zenfocus_current_usage_minutes");
    return saved ? parseInt(saved, 10) : 105; // Default 1h 45m (105 mins)
  });

  // Local notification settings
  const [notificationsEnabled, setNotificationsEnabled] = useState<boolean>(() => {
    const saved = localStorage.getItem("zenfocus_notifications_enabled");
    return saved !== null ? saved === "true" : true;
  });

  const [reminderThresholdPercent, setReminderThresholdPercent] = useState<number>(() => {
    const saved = localStorage.getItem("zenfocus_reminder_threshold");
    return saved ? parseInt(saved, 10) : 85; // Default 85%
  });

  const [notificationPermission, setNotificationPermission] = useState<NotificationPermission>(() => {
    return typeof Notification !== "undefined" ? Notification.permission : "default";
  });

  const [activeBannerToast, setActiveBannerToast] = useState<{
    show: boolean;
    title: string;
    message: string;
    type: "warning" | "alert" | "info";
  } | null>(null);

  // Task generator state
  const [currentTask, setCurrentTask] = useState<string>("Read 5 pages of a book");
  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  const [isTaskCompleted, setIsTaskCompleted] = useState<boolean>(false);

  // Save changes to localStorage
  useEffect(() => {
    localStorage.setItem("zenfocus_daily_goal_minutes", dailyGoalMinutes.toString());
  }, [dailyGoalMinutes]);

  useEffect(() => {
    localStorage.setItem("zenfocus_current_usage_minutes", currentUsageMinutes.toString());
  }, [currentUsageMinutes]);

  useEffect(() => {
    localStorage.setItem("zenfocus_notifications_enabled", notificationsEnabled.toString());
  }, [notificationsEnabled]);

  useEffect(() => {
    localStorage.setItem("zenfocus_reminder_threshold", reminderThresholdPercent.toString());
  }, [reminderThresholdPercent]);

  const [showNotifModal, setShowNotifModal] = useState<boolean>(false);

  // Request native browser/system notification permission
  const requestNotificationPermission = async (): Promise<boolean> => {
    if (typeof Notification !== "undefined") {
      try {
        const perm = await Notification.requestPermission();
        setNotificationPermission(perm);
        if (perm === "granted") {
          setShowNotifModal(false);
          setNotificationsEnabled(true);
          triggerNotification("🌱 Gentle Reminder Enabled", "ZenFocus will now send local alerts when approaching your daily screen time goal.");
          return true;
        } else {
          setShowNotifModal(true);
          return false;
        }
      } catch (err) {
        console.warn("Notification permission request failed", err);
        setShowNotifModal(true);
        return false;
      }
    } else {
      setShowNotifModal(true);
      return false;
    }
  };

  const handleNotificationsToggle = async () => {
    triggerHapticFeedback(15);
    if (notificationsEnabled) {
      setNotificationsEnabled(false);
    } else {
      // Check if POST_NOTIFICATIONS permission is granted
      const currentPerm = typeof Notification !== "undefined" ? Notification.permission : notificationPermission;
      if (currentPerm === "granted") {
        setNotificationsEnabled(true);
        triggerNotification(
          "🌱 Gentle Reminder Enabled",
          "ZenFocus will now send local alerts when approaching your daily screen time goal."
        );
      } else {
        // Temporarily keep toggle OFF and show system permission request
        const granted = await requestNotificationPermission();
        if (granted) {
          setNotificationsEnabled(true);
        }
      }
    }
  };

  // Trigger local notification (browser native + in-app toast banner)
  const triggerNotification = (title: string, body: string, type: "warning" | "alert" | "info" = "warning") => {
    // 1. Native Web Notification if supported & granted
    if (typeof Notification !== "undefined" && Notification.permission === "granted" && notificationsEnabled) {
      try {
        new Notification(title, {
          body: body,
          icon: "/favicon.ico",
          badge: "/favicon.ico",
          tag: "zenfocus-screen-time-reminder",
        });
      } catch (e) {
        console.warn("Native notification failed:", e);
      }
    }

    // 2. In-app floating toast banner
    setActiveBannerToast({
      show: true,
      title,
      message: body,
      type,
    });

    // Auto dismiss toast after 6 seconds
    setTimeout(() => {
      setActiveBannerToast(null);
    }, 6000);
  };

  // Helper calculations
  const usedPercentage = Math.min(100, Math.round((currentUsageMinutes / dailyGoalMinutes) * 100));
  const remainingMinutes = Math.max(0, dailyGoalMinutes - currentUsageMinutes);
  const isApproachingLimit = usedPercentage >= reminderThresholdPercent;
  const isGoalExceeded = currentUsageMinutes >= dailyGoalMinutes;

  const formatHoursMinutes = (mins: number) => {
    const h = Math.floor(mins / 60);
    const m = mins % 60;
    if (h === 0) return `${m}m`;
    if (m === 0) return `${h}h`;
    return `${h}h ${m}m`;
  };

  // SVG ring stroke calculations (radius 40, circumference ~251.2)
  const strokeDashoffset = 251.2 - (251.2 * usedPercentage) / 100;

  // Dynamic Ring & Status Colors based on threshold
  let ringColor = accent.hex;
  let ringGlow = accent.glowColor;
  let statusBg = accent.bgLightClass;
  let statusText = accent.textClass;
  let statusLabel = t.on_track_today || "• On track today";

  if (isGoalExceeded) {
    ringColor = "#F43F5E"; // Rose red
    ringGlow = "rgba(244, 63, 94, 0.4)";
    statusBg = "bg-rose-500/10";
    statusText = "text-rose-400";
    statusLabel = "⚠️ Daily Goal Reached";
  } else if (isApproachingLimit) {
    ringColor = "#F59E0B"; // Amber orange
    ringGlow = "rgba(245, 158, 11, 0.4)";
    statusBg = "bg-amber-500/10";
    statusText = "text-amber-400";
    statusLabel = `⚡ ${t.approaching_limit_warning || "Approaching Daily Goal"}`;
  }

  const handleGenerateTask = async () => {
    setIsGenerating(true);
    setIsTaskCompleted(false);
    try {
      const res = await fetch("/api/generate-task", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ language: currentLanguage.code }),
      });
      const data = await res.json();
      if (data.task) {
        setCurrentTask(data.task);
      }
    } catch (e) {
      const fallbackTasks = [
        "Read 5 pages of a book",
        "Do 15 quick pushups or jumping jacks",
        "Drink a glass of water and stretch for 3 minutes",
        "Write down 3 things you are grateful for today",
        "Take 10 slow diaphragmatic breaths",
      ];
      const nextTask = fallbackTasks[Math.floor(Math.random() * fallbackTasks.length)];
      setCurrentTask(nextTask);
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="space-y-4 pb-24 animate-fade-in relative">
      {/* Floating Gentle Reminder In-App Toast Banner */}
      {activeBannerToast && (
        <div className="fixed top-20 left-1/2 -translate-x-1/2 z-50 max-w-md w-11/12 bg-[#1E1E1E] border border-amber-500/40 rounded-2xl p-4 shadow-2xl backdrop-blur-md animate-bounce-short text-white">
          <div className="flex items-start gap-3">
            <div className="p-2 rounded-xl bg-amber-500/20 text-amber-400 mt-0.5">
              <BellRing className="w-5 h-5 animate-pulse" />
            </div>
            <div className="flex-1">
              <h4 className="text-sm font-extrabold text-white flex items-center justify-between">
                <span>{activeBannerToast.title}</span>
                <span className="text-[10px] bg-amber-500/20 text-amber-300 font-mono px-2 py-0.5 rounded-full uppercase tracking-wider">
                  Gentle Reminder
                </span>
              </h4>
              <p className="text-xs text-zinc-300 mt-1 leading-relaxed">
                {activeBannerToast.message}
              </p>
            </div>
            <button
              onClick={() => setActiveBannerToast(null)}
              className="text-zinc-500 hover:text-white p-1 rounded-lg text-xs"
            >
              ✕
            </button>
          </div>
        </div>
      )}

      {/* 1. Quick Focus Master Switch Card */}
      <div className="bg-[#1E1E1E] border border-white/5 rounded-2xl p-4 flex items-center justify-between shadow-lg">
        <div>
          <h2 className="text-base font-bold text-white flex items-center gap-2">
            {t.quick_focus}
          </h2>
          <p className="text-xs text-zinc-400 mt-0.5">{t.quick_focus_desc}</p>
        </div>

        {/* Toggle Switch */}
        <button
          onClick={() => {
            // Trigger distinct subtle haptic feedback for focus mode toggle (short pulse on turn ON, light double pulse on turn OFF)
            triggerHapticFeedback(quickFocusActive ? [10, 30, 10] : [20]);
            setQuickFocusActive(!quickFocusActive);
          }}
          className={`w-12 h-6 rounded-full transition-colors p-1 flex items-center cursor-pointer ${
            quickFocusActive ? accent.bgClass : "bg-zinc-700"
          }`}
          style={{
            boxShadow: quickFocusActive ? `0 0 12px ${accent.glowColor}` : "none",
          }}
          aria-label={t.quick_focus}
        >
          <div
            className={`w-4 h-4 rounded-full bg-white shadow-md transition-transform ${
              quickFocusActive ? "translate-x-6" : "translate-x-0"
            }`}
          />
        </button>
      </div>

      {/* 2. Screen Time Analytics Ring Card */}
      <div className="bg-[#1E1E1E] border border-white/5 rounded-2xl p-6 text-center shadow-lg relative overflow-hidden">
        {/* Approaching Limit Warning Banner inside card if threshold exceeded */}
        {isApproachingLimit && (
          <div className="mb-4 p-3 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center gap-3 text-left animate-fade-in">
            <AlertTriangle className="w-5 h-5 text-amber-400 shrink-0" />
            <div className="flex-1">
              <div className="text-xs font-bold text-amber-300">
                {isGoalExceeded ? "Daily Screen Limit Reached!" : `Approaching Goal (${usedPercentage}% used)`}
              </div>
              <div className="text-[11px] text-zinc-300">
                {isGoalExceeded
                  ? "Take a mindful break or start a focus session."
                  : `Only ${formatHoursMinutes(remainingMinutes)} remaining before reaching your goal.`}
              </div>
            </div>
          </div>
        )}

        {/* SVG Circular Ring */}
        <div className="relative w-48 h-48 mx-auto flex items-center justify-center">
          <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
            {/* Background Track */}
            <circle
              cx="50"
              cy="50"
              r="40"
              className="stroke-zinc-800"
              strokeWidth="8"
              fill="transparent"
            />
            {/* Primary Accent Progress Bar */}
            <circle
              cx="50"
              cy="50"
              r="40"
              stroke={ringColor}
              className="transition-all duration-700 ease-out"
              strokeWidth="8"
              strokeDasharray="251.2"
              strokeDashoffset={strokeDashoffset}
              strokeLinecap="round"
              fill="transparent"
              style={{ filter: `drop-shadow(0px 0px 8px ${ringGlow})` }}
            />
          </svg>

          {/* Center Analytics Content */}
          <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
            <div className="text-3xl font-extrabold text-white tracking-tight">
              {formatHoursMinutes(currentUsageMinutes)}
            </div>
            <div className="text-xs text-zinc-400 font-medium mt-0.5">
              / {formatHoursMinutes(dailyGoalMinutes)} Limit
            </div>
            <div className={`text-xs font-bold ${statusText} mt-1`}>
              {usedPercentage}% used
            </div>
          </div>
        </div>

        {/* Sub-label and status pill */}
        <div className="mt-4">
          <p className="text-xs text-zinc-400 font-medium">{t.screen_time_today}</p>
          <div
            className={`inline-flex items-center gap-1.5 px-3 py-1 mt-2 rounded-full ${statusBg} border border-white/10 ${statusText} text-xs font-semibold`}
          >
            <span
              className="w-2 h-2 rounded-full animate-pulse"
              style={{ backgroundColor: ringColor }}
            />
            <span>{statusLabel}</span>
          </div>
        </div>
      </div>

      {/* 3. Daily Screen Time Goal & Local Reminders Configuration Card */}
      <div className="bg-[#1E1E1E] border border-white/5 rounded-2xl p-4 shadow-lg space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className={`w-8 h-8 rounded-xl ${accent.bgLightClass} flex items-center justify-center ${accent.textClass}`}>
              <Bell className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-white">
                {t.daily_goal_reminders || "Daily Screen Time Goal & Reminders"}
              </h3>
              <p className="text-[11px] text-zinc-400">
                {t.reminder_notifications_desc || "Send local notifications when approaching your screen time limit"}
              </p>
            </div>
          </div>

          {/* Master Notifications Toggle */}
          <button
            onClick={handleNotificationsToggle}
            className={`w-11 h-6 rounded-full transition-colors p-1 flex items-center cursor-pointer ${
              notificationsEnabled ? accent.bgClass : "bg-zinc-700"
            }`}
            title="Toggle Daily Goal Notifications"
          >
            <div
              className={`w-4 h-4 rounded-full bg-white shadow-md transition-transform ${
                notificationsEnabled ? "translate-x-5" : "translate-x-0"
              }`}
            />
          </button>
        </div>

        {/* Goal Preset Selectors */}
        <div className="space-y-2">
          <label className="text-xs font-bold text-zinc-300 flex items-center gap-1.5">
            <Sliders className="w-3.5 h-3.5 text-zinc-400" />
            Set Daily Screen Time Goal:
          </label>
          <div className="grid grid-cols-4 gap-2">
            {[60, 90, 120, 180].map((mins) => (
              <button
                key={mins}
                onClick={() => {
                  triggerHapticFeedback(12);
                  setDailyGoalMinutes(mins);
                }}
                className={`py-2 px-1 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                  dailyGoalMinutes === mins
                    ? `${accent.bgLightClass} ${accent.borderFocusClass} text-white`
                    : "bg-zinc-900 border-white/5 text-zinc-400 hover:text-white hover:bg-zinc-800"
                }`}
              >
                {formatHoursMinutes(mins)}
              </button>
            ))}
          </div>
        </div>

        {/* Reminder Threshold Selector */}
        <div className="space-y-2">
          <label className="text-xs font-bold text-zinc-300 flex items-center gap-1.5">
            <BellRing className="w-3.5 h-3.5 text-amber-400" />
            {t.reminder_threshold || "Gentle Alert Threshold"}:
          </label>
          <div className="grid grid-cols-3 gap-2">
            {[75, 85, 95].map((pct) => (
              <button
                key={pct}
                onClick={() => {
                  triggerHapticFeedback(12);
                  setReminderThresholdPercent(pct);
                }}
                className={`py-2 px-2 rounded-xl text-xs font-semibold border transition-all cursor-pointer text-center ${
                  reminderThresholdPercent === pct
                    ? "bg-amber-500/20 border-amber-500/50 text-amber-300 font-bold"
                    : "bg-zinc-900 border-white/5 text-zinc-400 hover:text-white"
                }`}
              >
                {pct}% Limit ({formatHoursMinutes(Math.round(dailyGoalMinutes * (pct / 100)))})
              </button>
            ))}
          </div>
        </div>

        {/* Send Test Gentle Reminder Button */}
        <button
          onClick={() => {
            triggerNotification(
              "🌱 ZenFocus Gentle Reminder",
              `You've used ${usedPercentage}% of your daily screen time goal (${formatHoursMinutes(currentUsageMinutes)} / ${formatHoursMinutes(dailyGoalMinutes)}). Consider taking a 5-minute break!`,
              "warning"
            );
          }}
          className={`w-full py-2.5 px-4 rounded-xl ${accent.bgLightClass} border ${accent.borderClass} ${accent.textClass} hover:opacity-90 text-xs font-bold flex items-center justify-center gap-2 transition-all cursor-pointer active:scale-[0.99]`}
        >
          <Bell className="w-4 h-4" />
          <span>{t.test_notification || "Send Test Gentle Reminder"}</span>
        </button>
      </div>

      {/* 4. Micro Stats Grid (3 Horizontal Cards) */}
      <div className="grid grid-cols-3 gap-3">
        {/* Card 1: Reels/Shorts Blocked */}
        <div className="bg-[#1E1E1E] border border-white/5 rounded-2xl p-3 text-center flex flex-col items-center justify-between shadow-md">
          <div
            className={`w-8 h-8 rounded-xl ${accent.bgLightClass} flex items-center justify-center ${accent.textClass} mb-1`}
          >
            <Zap className="w-4 h-4" />
          </div>
          <div className="text-lg font-bold text-white leading-tight">42</div>
          <div className="text-[10px] text-zinc-400 mt-0.5 line-clamp-2">{t.reels_shorts_blocked}</div>
        </div>

        {/* Card 2: Phone Pickups */}
        <div className="bg-[#1E1E1E] border border-white/5 rounded-2xl p-3 text-center flex flex-col items-center justify-between shadow-md">
          <div className="w-8 h-8 rounded-xl bg-cyan-500/10 flex items-center justify-center text-cyan-400 mb-1">
            <Smartphone className="w-4 h-4" />
          </div>
          <div className="text-lg font-bold text-white leading-tight">37</div>
          <div className="text-[10px] text-zinc-400 mt-0.5 line-clamp-2">{t.phone_pickups}</div>
        </div>

        {/* Card 3: Time Saved */}
        <div className="bg-[#1E1E1E] border border-white/5 rounded-2xl p-3 text-center flex flex-col items-center justify-between shadow-md">
          <div className={`w-8 h-8 rounded-xl ${accent.bgLightClass} flex items-center justify-center ${accent.textClass} mb-1`}>
            <Clock className="w-4 h-4" />
          </div>
          <div className="text-lg font-bold text-white leading-tight">1h 20m</div>
          <div className="text-[10px] text-zinc-400 mt-0.5 line-clamp-2">{t.time_saved}</div>
        </div>
      </div>

      {/* 5. Zen Tree Gamification Card */}
      <div className="bg-[#1E1E1E] border border-white/5 rounded-2xl p-4 shadow-lg">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-2">
            <div
              className={`w-8 h-8 rounded-xl ${accent.bgLightClass} flex items-center justify-center ${accent.textClass}`}
            >
              <Sprout className="w-5 h-5" />
            </div>
            <h3 className="text-sm font-bold text-white">{t.zen_tree}</h3>
          </div>
          <span className={`text-xs font-bold ${accent.textClass}`}>{t.health_status}</span>
        </div>

        {/* Health Progress Bar */}
        <div className="w-full h-2 rounded-full bg-zinc-800 overflow-hidden mb-3">
          <div
            className="h-full rounded-full w-[68%] transition-all duration-500"
            style={{ backgroundColor: accent.hex, boxShadow: `0 0 10px ${accent.glowColor}` }}
          />
        </div>

        <p className="text-xs text-zinc-300 leading-relaxed">{t.zen_tree_desc}</p>
      </div>

      {/* 6. Offline Task Generator Card */}
      <div className="bg-[#1E1E1E] border border-white/5 rounded-2xl p-4 shadow-lg space-y-3">
        <div className="flex items-center justify-between">
          <div className={`flex items-center gap-2 ${accent.textClass}`}>
            <Sparkles className="w-4 h-4" />
            <h3 className="text-xs font-bold uppercase tracking-wider text-zinc-300">
              {t.offline_mission}
            </h3>
          </div>
          {isTaskCompleted && (
            <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 text-[10px] font-bold flex items-center gap-1 animate-fade-in">
              <CheckCircle2 className="w-3 h-3" /> Completed
            </span>
          )}
        </div>

        <div
          className={`border rounded-xl p-3.5 transition-all flex items-center justify-between gap-3 ${
            isTaskCompleted
              ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-300"
              : "bg-zinc-900/80 border-white/5 text-white"
          }`}
        >
          <span className={`text-sm font-semibold flex-1 text-left ${isTaskCompleted ? "line-through decoration-emerald-400/60 text-emerald-200" : ""}`}>
            {currentTask}
          </span>
          <button
            onClick={() => {
              triggerHapticFeedback(20);
              const nextState = !isTaskCompleted;
              setIsTaskCompleted(nextState);
              if (nextState) {
                triggerNotification(
                  "🌟 Mission Accomplished!",
                  `Great job completing: "${currentTask}"! You earned +15m of productive energy.`,
                  "info"
                );
              }
            }}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer shrink-0 ${
              isTaskCompleted
                ? "bg-emerald-500 text-black shadow-md hover:bg-emerald-400 active:scale-95"
                : "bg-zinc-800 hover:bg-zinc-700 text-zinc-200 border border-white/10 active:scale-95"
            }`}
            title="Mark offline task as completed"
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>{isTaskCompleted ? "Done! 🎉" : "Mark Complete"}</span>
          </button>
        </div>

        <button
          onClick={handleGenerateTask}
          disabled={isGenerating}
          className={`w-full py-3 px-4 rounded-xl ${accent.bgLightClass} border ${accent.borderClass} ${accent.textClass} hover:opacity-90 text-xs font-bold flex items-center justify-center gap-2 transition-all cursor-pointer active:scale-[0.99]`}
        >
          <RefreshCw className={`w-4 h-4 ${isGenerating ? "animate-spin" : ""}`} />
          <span>{t.generate_task}</span>
        </button>
      </div>

      {/* System Notification Settings Guidance Modal */}
      {showNotifModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#1E1E1E] border border-white/10 rounded-2xl max-w-sm w-full p-5 space-y-4 shadow-2xl">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-amber-500/10 text-amber-400 border border-amber-500/20">
                <Bell className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-sm font-extrabold text-white">System Notification Access</h3>
                <p className="text-xs text-zinc-400">android.provider.Settings.ACTION_APP_NOTIFICATION_SETTINGS</p>
              </div>
            </div>

            <p className="text-xs text-zinc-300 leading-relaxed bg-zinc-900/80 p-3 rounded-xl border border-white/5">
              ZenFocus uses system notifications for screen time threshold warnings and mindful break reminders. If blocked by your browser or Android system, please allow notifications in site/app settings.
            </p>

            <div className="flex gap-2 pt-2 border-t border-white/10">
              <button
                onClick={() => setShowNotifModal(false)}
                className="flex-1 py-2.5 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-zinc-300 font-bold text-xs cursor-pointer"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  requestNotificationPermission();
                }}
                className="flex-1 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-black font-extrabold text-xs cursor-pointer shadow-md"
              >
                Try Re-enabling
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

