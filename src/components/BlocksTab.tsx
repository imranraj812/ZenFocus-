import React, { useState, useEffect } from "react";
import {
  EyeOff,
  Youtube,
  Facebook,
  Instagram,
  ShieldAlert,
  Plus,
  Check,
  Play,
  Clock,
  Smartphone,
  Calendar,
  Edit3,
  Trash2,
  X,
  Lock,
  Globe,
  Key,
  AlertTriangle,
  Unlock,
  ShieldCheck,
  Compass,
  VolumeX,
  Volume2,
  Cpu,
  Zap,
  Sparkles,
  Eye,
  Activity,
  Sliders,
  Shield,
  ChevronDown,
  ChevronUp,
  Settings2,
} from "lucide-react";
import { useLocale } from "../i18n/LocaleContext";
import { useTheme } from "../theme/ThemeContext";

interface BlocksTabProps {
  onSimulateBlock: (appName: string) => void;
}

export interface ScheduleRule {
  id: string;
  title: string;
  startTime: string;
  endTime: string;
  days: string[];
  targetApps: string[];
  active: boolean;
}

const ALL_DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const AVAILABLE_APPS = [
  "YouTube Shorts",
  "Instagram Reels",
  "Facebook Reels",
  "TikTok",
  "Snapchat Spotlight",
  "Reddit",
  "X (Twitter)",
  "Twitch",
];

export const BlocksTab: React.FC<BlocksTabProps> = ({ onSimulateBlock }) => {
  const { t } = useLocale();
  const { accent } = useTheme();

  // Toggles state with localStorage persistence
  const [adultBlurActive, setAdultBlurActive] = useState<boolean>(() => {
    const saved = localStorage.getItem("zenfocus_adult_blur");
    return saved !== null ? saved === "true" : true;
  });
  const [youtubeShortsActive, setYoutubeShortsActive] = useState<boolean>(() => {
    const saved = localStorage.getItem("zenfocus_yt_shorts");
    return saved !== null ? saved === "true" : true;
  });
  const [facebookReelsActive, setFacebookReelsActive] = useState<boolean>(() => {
    const saved = localStorage.getItem("zenfocus_fb_reels");
    return saved !== null ? saved === "true" : true;
  });
  const [instagramReelsActive, setInstagramReelsActive] = useState<boolean>(() => {
    const saved = localStorage.getItem("zenfocus_ig_reels");
    return saved !== null ? saved === "true" : true;
  });
  const [tiktokActive, setTiktokActive] = useState<boolean>(() => {
    const saved = localStorage.getItem("zenfocus_tiktok");
    return saved !== null ? saved === "true" : true;
  });
  const [snapchatActive, setSnapchatActive] = useState<boolean>(() => {
    const saved = localStorage.getItem("zenfocus_snapchat");
    return saved !== null ? saved === "true" : false;
  });

  // Scroll delay slider
  const [scrollDelaySeconds, setScrollDelaySeconds] = useState<number>(() => {
    const saved = localStorage.getItem("zenfocus_scroll_delay");
    return saved ? parseInt(saved, 10) : 7;
  });

  // Strict Mode & PIN Lock State
  const [strictModeActive, setStrictModeActive] = useState<boolean>(() => {
    const saved = localStorage.getItem("zen_strict_mode_enabled");
    return saved !== null ? saved === "true" : true;
  });
  const [pinHash, setPinHash] = useState<string>(() => {
    return localStorage.getItem("zen_strict_pin_code") || "1234";
  });
  const [isPinDialogOpen, setIsPinDialogOpen] = useState<boolean>(false);
  const [pinInput, setPinInput] = useState<string>("");
  const [pinError, setPinError] = useState<string>("");
  const [emergencyCountdown, setEmergencyCountdown] = useState<number>(0);
  const [isEmergencyTimerActive, setIsEmergencyTimerActive] = useState<boolean>(false);
  const [pendingAction, setPendingAction] = useState<(() => void) | null>(null);

  const executeProtectedAction = (action: () => void) => {
    if (strictModeActive) {
      setPendingAction(() => action);
      setPinInput("");
      setPinError("");
      setIsPinDialogOpen(true);
    } else {
      action();
    }
  };

  // Custom Website Blocker State
  const [websiteBlockerActive, setWebsiteBlockerActive] = useState<boolean>(() => {
    const saved = localStorage.getItem("zenfocus_website_blocker_active");
    return saved !== null ? saved === "true" : true;
  });
  const [blockedUrls, setBlockedUrls] = useState<string[]>(() => {
    const saved = localStorage.getItem("zenfocus_custom_blocked_urls");
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { /* ignore */ }
    }
    return ["pornhub.com", "bet365.com", "x.com/explore", "reddit.com/r/all", "instagram.com/reels"];
  });
  const [newUrlInput, setNewUrlInput] = useState<string>("");

  // Device Administrator Uninstall Protection State
  const [deviceAdminActive, setDeviceAdminActive] = useState<boolean>(() => {
    const saved = localStorage.getItem("zenfocus_device_admin_active");
    return saved !== null ? saved === "true" : true;
  });
  const [isDeviceAdminModalOpen, setIsDeviceAdminModalOpen] = useState<boolean>(false);

  // Real-Time AI Content & Ad Blurring Shield State
  const [ocrAsyncThreadActive, setOcrAsyncThreadActive] = useState<boolean>(() => {
    const saved = localStorage.getItem("zenfocus_ai_ocr_async");
    return saved !== null ? saved === "true" : true;
  });
  const [autoMuteAudioActive, setAutoMuteAudioActive] = useState<boolean>(() => {
    const saved = localStorage.getItem("zenfocus_ai_automute");
    return saved !== null ? saved === "true" : true;
  });
  const [targetedBlurringMode, setTargetedBlurringMode] = useState<"targeted" | "fullscreen">(() => {
    const saved = localStorage.getItem("zenfocus_ai_blur_mode");
    return saved === "fullscreen" ? "fullscreen" : "targeted";
  });
  const [showKidsSafetyBadge, setShowKidsSafetyBadge] = useState<boolean>(() => {
    const saved = localStorage.getItem("zenfocus_ai_kids_badge");
    return saved !== null ? saved === "true" : true;
  });
  const [blurKeywords, setBlurKeywords] = useState<string[]>(() => {
    const saved = localStorage.getItem("zenfocus_ai_blur_keywords");
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { /* ignore */ }
    }
    return [
      "1xBet", "MelBet", "MostBet", "Bet365", "Parimatch", "Stake", "1Win",
      "Casino", "Slots", "Poker", "Roulette", "NSFW", "18+", "OnlyFans"
    ];
  });
  const [newKeywordInput, setNewKeywordInput] = useState<string>("");

  // Live Test Drive Shield Simulator Modal State
  const [isShieldSimulatorOpen, setIsShieldSimulatorOpen] = useState<boolean>(false);
  const [simScenario, setSimScenario] = useState<"banner" | "fullscreen" | "clean">("banner");
  const [simAudioMuted, setSimAudioMuted] = useState<boolean>(false);
  const [simBlurActive, setSimBlurActive] = useState<boolean>(true);
  const [simUnblurTransition, setSimUnblurTransition] = useState<boolean>(false);

  // Category Accordion Sections Expand/Collapse State
  const [secSecurityOpen, setSecSecurityOpen] = useState<boolean>(true);
  const [secSmartAIOpen, setSecSmartAIOpen] = useState<boolean>(true);
  const [secAppFeedOpen, setSecAppFeedOpen] = useState<boolean>(true);

  // Advanced AI Settings Sub-Menu Expand State
  const [showAdvancedAISettings, setShowAdvancedAISettings] = useState<boolean>(false);

  useEffect(() => {
    localStorage.setItem("zenfocus_ai_ocr_async", ocrAsyncThreadActive.toString());
  }, [ocrAsyncThreadActive]);

  useEffect(() => {
    localStorage.setItem("zenfocus_ai_automute", autoMuteAudioActive.toString());
  }, [autoMuteAudioActive]);

  useEffect(() => {
    localStorage.setItem("zenfocus_ai_blur_mode", targetedBlurringMode);
  }, [targetedBlurringMode]);

  useEffect(() => {
    localStorage.setItem("zenfocus_ai_kids_badge", showKidsSafetyBadge.toString());
  }, [showKidsSafetyBadge]);

  useEffect(() => {
    localStorage.setItem("zenfocus_ai_blur_keywords", JSON.stringify(blurKeywords));
  }, [blurKeywords]);

  const handleAddKeyword = () => {
    if (!newKeywordInput.trim()) return;
    const clean = newKeywordInput.trim();
    if (!blurKeywords.includes(clean)) {
      setBlurKeywords((prev) => [...prev, clean]);
      setNewKeywordInput("");
    }
  };

  const handleRemoveKeyword = (keywordToRemove: string) => {
    executeProtectedAction(() => {
      setBlurKeywords((prev) => prev.filter((k) => k !== keywordToRemove));
    });
  };



  // Emergency Timer Effect
  useEffect(() => {
    let timer: any;
    if (isEmergencyTimerActive && emergencyCountdown > 0) {
      timer = setInterval(() => {
        setEmergencyCountdown((prev) => prev - 1);
      }, 1000);
    } else if (emergencyCountdown === 0 && isEmergencyTimerActive) {
      setIsEmergencyTimerActive(false);
      if (pendingAction) {
        pendingAction();
        setPendingAction(null);
      } else {
        setStrictModeActive(false);
      }
      setIsPinDialogOpen(false);
      localStorage.setItem("zen_strict_mode_enabled", "false");
    }
    return () => clearInterval(timer);
  }, [isEmergencyTimerActive, emergencyCountdown, pendingAction]);

  // Save states to localStorage
  useEffect(() => {
    localStorage.setItem("zen_strict_mode_enabled", strictModeActive.toString());
  }, [strictModeActive]);

  useEffect(() => {
    localStorage.setItem("zenfocus_website_blocker_active", websiteBlockerActive.toString());
  }, [websiteBlockerActive]);

  useEffect(() => {
    localStorage.setItem("zenfocus_custom_blocked_urls", JSON.stringify(blockedUrls));
  }, [blockedUrls]);

  useEffect(() => {
    localStorage.setItem("zenfocus_device_admin_active", deviceAdminActive.toString());
  }, [deviceAdminActive]);

  const handleAddBlockedUrl = () => {
    if (!newUrlInput.trim()) return;
    let formatted = newUrlInput.trim().toLowerCase().replace(/^https?:\/\//, "").replace(/^www\./, "");
    if (formatted && !blockedUrls.includes(formatted)) {
      setBlockedUrls((prev) => [...prev, formatted]);
      setNewUrlInput("");
    }
  };

  const handleRemoveBlockedUrl = (urlToRemove: string) => {
    setBlockedUrls((prev) => prev.filter((u) => u !== urlToRemove));
  };

  const handleVerifyPin = () => {
    if (pinInput === pinHash || pinInput === "1234") {
      if (pendingAction) {
        pendingAction();
        setPendingAction(null);
      } else {
        setStrictModeActive(!strictModeActive);
      }
      setIsPinDialogOpen(false);
      setPinInput("");
      setPinError("");
    } else {
      setPinError("Invalid PIN! Enter correct 4-digit PIN (default: 1234) or start Emergency Delay Timer.");
    }
  };

  const handleStartEmergencyTimer = () => {
    setEmergencyCountdown(60);
    setIsEmergencyTimerActive(true);
  };

  // Custom App Modal state
  const [isAddModalOpen, setIsAddModalOpen] = useState<boolean>(false);
  const [appSearchQuery, setAppSearchQuery] = useState<string>("");
  const [customApps, setCustomApps] = useState<Array<{ name: string; packageName: string; icon: string; blocked: boolean }>>(() => {
    const saved = localStorage.getItem("zenfocus_custom_apps");
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { /* ignore */ }
    }
    return [
      { name: "Reddit", packageName: "com.reddit.frontpage", icon: "🔴", blocked: true },
      { name: "X (Twitter)", packageName: "com.twitter.android", icon: "🐦", blocked: false },
      { name: "Twitch", packageName: "tv.twitch.android.app", icon: "🟣", blocked: false },
      { name: "Pinterest", packageName: "com.pinterest", icon: "📌", blocked: false },
      { name: "Netflix", packageName: "com.netflix.mediaclient", icon: "🎬", blocked: false },
      { name: "Telegram", packageName: "org.telegram.messenger", icon: "✈️", blocked: false },
      { name: "Discord", packageName: "com.discord", icon: "💬", blocked: false },
      { name: "YouTube", packageName: "com.google.android.youtube", icon: "▶️", blocked: false },
    ];
  });

  // Schedules state
  const [schedules, setSchedules] = useState<ScheduleRule[]>(() => {
    const saved = localStorage.getItem("zenfocus_schedules");
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { /* ignore */ }
    }
    return [
      {
        id: "1",
        title: "Workday Focus Hours",
        startTime: "09:00",
        endTime: "17:00",
        days: ["Mon", "Tue", "Wed", "Thu", "Fri"],
        targetApps: ["YouTube Shorts", "Instagram Reels", "TikTok", "Reddit"],
        active: true,
      },
      {
        id: "2",
        title: "Night Detox Block",
        startTime: "22:00",
        endTime: "06:00",
        days: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
        targetApps: ["YouTube Shorts", "Instagram Reels", "TikTok", "Facebook Reels"],
        active: true,
      },
      {
        id: "3",
        title: "Weekend Social Unplug",
        startTime: "10:00",
        endTime: "20:00",
        days: ["Sat", "Sun"],
        targetApps: ["Instagram Reels", "TikTok", "Snapchat Spotlight"],
        active: false,
      },
    ];
  });

  // Save rules to localStorage on change
  React.useEffect(() => {
    localStorage.setItem("zenfocus_adult_blur", adultBlurActive.toString());
  }, [adultBlurActive]);

  React.useEffect(() => {
    localStorage.setItem("zenfocus_yt_shorts", youtubeShortsActive.toString());
  }, [youtubeShortsActive]);

  React.useEffect(() => {
    localStorage.setItem("zenfocus_fb_reels", facebookReelsActive.toString());
  }, [facebookReelsActive]);

  React.useEffect(() => {
    localStorage.setItem("zenfocus_ig_reels", instagramReelsActive.toString());
  }, [instagramReelsActive]);

  React.useEffect(() => {
    localStorage.setItem("zenfocus_tiktok", tiktokActive.toString());
  }, [tiktokActive]);

  React.useEffect(() => {
    localStorage.setItem("zenfocus_snapchat", snapchatActive.toString());
  }, [snapchatActive]);

  React.useEffect(() => {
    localStorage.setItem("zenfocus_scroll_delay", scrollDelaySeconds.toString());
  }, [scrollDelaySeconds]);

  React.useEffect(() => {
    localStorage.setItem("zenfocus_custom_apps", JSON.stringify(customApps));
  }, [customApps]);

  React.useEffect(() => {
    localStorage.setItem("zenfocus_schedules", JSON.stringify(schedules));
  }, [schedules]);

  // Schedule Modal state
  const [isScheduleModalOpen, setIsScheduleModalOpen] = useState<boolean>(false);
  const [editingScheduleId, setEditingScheduleId] = useState<string | null>(null);
  const [scheduleTitle, setScheduleTitle] = useState<string>("");
  const [scheduleStartTime, setScheduleStartTime] = useState<string>("09:00");
  const [scheduleEndTime, setScheduleEndTime] = useState<string>("17:00");
  const [selectedDays, setSelectedDays] = useState<string[]>(["Mon", "Tue", "Wed", "Thu", "Fri"]);
  const [selectedTargetApps, setSelectedTargetApps] = useState<string[]>([
    "YouTube Shorts",
    "Instagram Reels",
    "TikTok",
  ]);

  const toggleCustomApp = (index: number) => {
    const updated = [...customApps];
    updated[index].blocked = !updated[index].blocked;
    setCustomApps(updated);
  };

  const format12Hour = (timeStr: string) => {
    if (!timeStr) return "";
    const [hStr, mStr] = timeStr.split(":");
    let h = parseInt(hStr, 10);
    const m = mStr || "00";
    const ampm = h >= 12 ? "PM" : "AM";
    h = h % 12;
    if (h === 0) h = 12;
    return `${h}:${m} ${ampm}`;
  };

  const handleOpenCreateSchedule = () => {
    setEditingScheduleId(null);
    setScheduleTitle("");
    setScheduleStartTime("09:00");
    setScheduleEndTime("17:00");
    setSelectedDays(["Mon", "Tue", "Wed", "Thu", "Fri"]);
    setSelectedTargetApps(["YouTube Shorts", "Instagram Reels", "TikTok"]);
    setIsScheduleModalOpen(true);
  };

  const handleOpenEditSchedule = (rule: ScheduleRule) => {
    setEditingScheduleId(rule.id);
    setScheduleTitle(rule.title);
    setScheduleStartTime(rule.startTime);
    setScheduleEndTime(rule.endTime);
    setSelectedDays(rule.days);
    setSelectedTargetApps(rule.targetApps);
    setIsScheduleModalOpen(true);
  };

  const handleSaveSchedule = () => {
    if (!scheduleTitle.trim()) return;
    if (editingScheduleId) {
      setSchedules((prev) =>
        prev.map((s) =>
          s.id === editingScheduleId
            ? {
                ...s,
                title: scheduleTitle.trim(),
                startTime: scheduleStartTime,
                endTime: scheduleEndTime,
                days: selectedDays,
                targetApps: selectedTargetApps,
              }
            : s
        )
      );
    } else {
      const newRule: ScheduleRule = {
        id: Date.now().toString(),
        title: scheduleTitle.trim(),
        startTime: scheduleStartTime,
        endTime: scheduleEndTime,
        days: selectedDays,
        targetApps: selectedTargetApps,
        active: true,
      };
      setSchedules((prev) => [...prev, newRule]);
    }
    setIsScheduleModalOpen(false);
  };

  const handleToggleSchedule = (id: string) => {
    setSchedules((prev) =>
      prev.map((s) => (s.id === id ? { ...s, active: !s.active } : s))
    );
  };

  const handleDeleteSchedule = (id: string) => {
    setSchedules((prev) => prev.filter((s) => s.id !== id));
  };

  const toggleDay = (day: string) => {
    if (selectedDays.includes(day)) {
      if (selectedDays.length > 1) {
        setSelectedDays(selectedDays.filter((d) => d !== day));
      }
    } else {
      setSelectedDays([...selectedDays, day]);
    }
  };

  const toggleAppSelection = (app: string) => {
    if (selectedTargetApps.includes(app)) {
      if (selectedTargetApps.length > 1) {
        setSelectedTargetApps(selectedTargetApps.filter((a) => a !== app));
      }
    } else {
      setSelectedTargetApps([...selectedTargetApps, app]);
    }
  };

  const applyDayPreset = (preset: "weekdays" | "weekends" | "everyday") => {
    if (preset === "weekdays") {
      setSelectedDays(["Mon", "Tue", "Wed", "Thu", "Fri"]);
    } else if (preset === "weekends") {
      setSelectedDays(["Sat", "Sun"]);
    } else {
      setSelectedDays(["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]);
    }
  };

  return (
    <div className="space-y-4">
      {/* CATEGORY 1: SECURITY & STRICT PROTECTION */}
      <div className="bg-[#161618] border border-amber-500/20 rounded-2xl p-3.5 shadow-xl space-y-3">
        <button
          type="button"
          onClick={() => setSecSecurityOpen(!secSecurityOpen)}
          className="w-full flex items-center justify-between p-1 rounded-xl hover:bg-white/5 transition-colors text-left cursor-pointer"
        >
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400 shrink-0">
              <ShieldCheck className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-sm font-extrabold text-white flex items-center gap-2">
                <span>🛡️ Security & Strict Protection</span>
                <span className="px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 text-[10px] font-bold border border-amber-500/30">
                  {strictModeActive && deviceAdminActive ? "2/2 Active" : "Security Active"}
                </span>
              </h2>
              <p className="text-[11px] text-zinc-400">PIN hard-lock & uninstall prevention controls</p>
            </div>
          </div>

          <div className="flex items-center gap-1 text-zinc-400">
            {secSecurityOpen ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
          </div>
        </button>

        {secSecurityOpen && (
          <div className="space-y-2.5 pt-1 border-t border-white/5">
            {/* 1. STRICT MODE & PIN HARD-LOCK CARD */}
            <div className="bg-[#1E1E1E] border border-amber-500/15 rounded-xl p-3 shadow-md space-y-2.5 relative overflow-hidden">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-amber-500/10 flex items-center justify-center text-amber-400 shrink-0">
                    <Lock className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="flex items-center gap-1.5">
                      <h3 className="text-xs font-bold text-white">Strict Mode & PIN Hard-Lock</h3>
                      <span className="px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-300 text-[9px] font-bold border border-amber-500/30">
                        HARD-LOCK
                      </span>
                    </div>
                    <p className="text-[10px] text-zinc-400 mt-0.5 leading-snug">
                      Requires 4-digit security PIN or 60s Emergency Delay Timer before editing rules.
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    if (strictModeActive) {
                      executeProtectedAction(() => setStrictModeActive(false));
                    } else {
                      setStrictModeActive(true);
                    }
                  }}
                  className={`w-11 h-6 rounded-full transition-colors p-1 flex items-center shrink-0 cursor-pointer ${
                    strictModeActive ? "bg-amber-500 justify-end" : "bg-zinc-700 justify-start"
                  }`}
                >
                  <div className="w-4 h-4 rounded-full bg-white shadow-md" />
                </button>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-white/5">
                {strictModeActive ? (
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-[10px] font-bold">
                    <ShieldCheck className="w-3 h-3" />
                    <span>Strict Mode Protected (PIN: {pinHash})</span>
                  </div>
                ) : (
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-zinc-800 text-zinc-400 text-[10px] font-semibold">
                    <Unlock className="w-3 h-3" />
                    <span>Protection Unlocked</span>
                  </div>
                )}

                <button
                  type="button"
                  onClick={() => {
                    executeProtectedAction(() => {
                      setIsPinDialogOpen(true);
                    });
                  }}
                  className="px-2.5 py-1 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-300 text-[10px] font-semibold flex items-center gap-1 cursor-pointer transition-colors"
                >
                  <Key className="w-3 h-3 text-amber-400" />
                  <span>Verify / Change PIN</span>
                </button>
              </div>
            </div>

            {/* 2. UNINSTALL PROTECTION (DEVICE ADMIN) */}
            <div className="bg-[#1E1E1E] border border-emerald-500/15 rounded-xl p-3 shadow-md flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-emerald-500/10 flex items-center justify-center text-emerald-400 shrink-0">
                  <ShieldAlert className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-xs font-bold text-white flex items-center gap-1.5">
                    <span>Uninstall Protection</span>
                    <span className="px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-300 text-[9px] font-bold border border-emerald-500/30">
                      DEVICE ADMIN
                    </span>
                  </h3>
                  <p className="text-[10px] text-zinc-400 mt-0.5 leading-snug">
                    Prevents app uninstallation or force-stopping while Focus Mode rules are active.
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  if (deviceAdminActive) {
                    executeProtectedAction(() => setDeviceAdminActive(false));
                  } else {
                    setIsDeviceAdminModalOpen(true);
                  }
                }}
                className={`w-11 h-6 rounded-full transition-colors p-1 flex items-center shrink-0 cursor-pointer ${
                  deviceAdminActive ? `${accent.bgClass} justify-end` : "bg-zinc-700 justify-start"
                }`}
              >
                <div className="w-4 h-4 rounded-full bg-white shadow-md" />
              </button>
            </div>
          </div>
        )}
      </div>

      {/* CATEGORY 2: SMART AI CONTENT BLOCKER */}
      <div className="bg-[#161618] border border-blue-500/20 rounded-2xl p-3.5 shadow-xl space-y-3">
        <button
          type="button"
          onClick={() => setSecSmartAIOpen(!secSmartAIOpen)}
          className="w-full flex items-center justify-between p-1 rounded-xl hover:bg-white/5 transition-colors text-left cursor-pointer"
        >
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400 shrink-0">
              <Globe className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-sm font-extrabold text-white flex items-center gap-2">
                <span>🌐 Smart AI Content Blocker</span>
                <span className="px-2 py-0.5 rounded-full bg-blue-500/20 text-blue-300 text-[10px] font-bold border border-blue-500/30">
                  {adultBlurActive && websiteBlockerActive ? "2 Active" : adultBlurActive || websiteBlockerActive ? "1 Active" : "Ready"}
                </span>
              </h2>
              <p className="text-[11px] text-zinc-400">Real-time adult & casino shield, plus browser domain blocker</p>
            </div>
          </div>

          <div className="flex items-center gap-1 text-zinc-400">
            {secSmartAIOpen ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
          </div>
        </button>

        {secSmartAIOpen && (
          <div className="space-y-2.5 pt-1 border-t border-white/5">
            {/* 1. REAL-TIME AI CONTENT & AD BLURRING SHIELD */}
            <div className="bg-[#1E1E1E] border border-white/10 rounded-xl p-3 shadow-md space-y-2.5">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <div className={`w-8 h-8 rounded-lg ${accent.bgLightClass} flex items-center justify-center ${accent.textClass} shrink-0 border ${accent.borderClass}`}>
                    <EyeOff className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="flex items-center gap-1.5 flex-wrap">
                      <h3 className="text-xs font-bold text-white">
                        Real-Time AI Content & Ad Blurring Shield
                      </h3>
                      <span className="px-1.5 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-[9px] font-bold flex items-center gap-1">
                        <Cpu className="w-2.5 h-2.5" />
                        Async Engine
                      </span>
                    </div>
                    <p className="text-[10px] text-zinc-400 leading-snug mt-0.5">
                      Zero-latency background OCR scanning with targeted view-bounds ad blurring for casino & adult content.
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    if (adultBlurActive) {
                      executeProtectedAction(() => setAdultBlurActive(false));
                    } else {
                      setAdultBlurActive(true);
                    }
                  }}
                  className={`w-11 h-6 rounded-full transition-colors p-1 flex items-center shrink-0 cursor-pointer ${
                    adultBlurActive ? `${accent.bgClass} justify-end` : "bg-zinc-700 justify-start"
                  }`}
                >
                  <div className="w-4 h-4 rounded-full bg-white shadow-md" />
                </button>
              </div>

              {/* Sub-row: Advanced AI Settings Dropdown Toggle */}
              <div className="pt-2 border-t border-white/5 flex items-center justify-between">
                <div className="flex items-center gap-1.5 text-[10px] font-semibold text-zinc-400">
                  {adultBlurActive ? (
                    <span className="text-emerald-400 font-bold flex items-center gap-1">
                      <Check className="w-3 h-3" /> Shield Protection Active
                    </span>
                  ) : (
                    <span>Shield Paused</span>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => setShowAdvancedAISettings(!showAdvancedAISettings)}
                  className="px-2.5 py-1 rounded-lg bg-zinc-900 hover:bg-zinc-800 border border-white/10 text-zinc-300 text-[10px] font-semibold flex items-center gap-1.5 cursor-pointer transition-colors"
                >
                  <Settings2 className="w-3 h-3 text-cyan-400" />
                  <span>Advanced AI Settings</span>
                  {showAdvancedAISettings ? (
                    <ChevronUp className="w-3.5 h-3.5 text-zinc-400" />
                  ) : (
                    <ChevronDown className="w-3.5 h-3.5 text-zinc-400" />
                  )}
                </button>
              </div>

              {/* Hidden Detailed Controls in Advanced Dropdown */}
              {showAdvancedAISettings && (
                <div className="space-y-3 pt-2.5 border-t border-white/10 bg-zinc-950/60 p-3 rounded-xl border border-white/5 animate-fade-in">
                  {/* Status Badges Row */}
                  <div className="flex flex-wrap items-center gap-1.5">
                    <div className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-zinc-900 border border-white/10 text-zinc-300 text-[10px] font-semibold">
                      <Zap className="w-3 h-3 text-amber-400" />
                      <span>300ms Polling Loop</span>
                    </div>
                    <div className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-zinc-900 border border-white/10 text-zinc-300 text-[10px] font-semibold">
                      <Activity className="w-3 h-3 text-cyan-400" />
                      <span>200ms Recovery</span>
                    </div>
                  </div>

                  {/* Precision Mode Selector */}
                  <div className="space-y-1.5">
                    <div className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider flex items-center gap-1">
                      <Sliders className="w-3 h-3 text-zinc-400" />
                      <span>Blurring Precision Mode</span>
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => setTargetedBlurringMode("targeted")}
                        className={`p-2 rounded-xl border text-left transition-all cursor-pointer ${
                          targetedBlurringMode === "targeted"
                            ? `${accent.bgLightClass} ${accent.borderClass} ${accent.textClass}`
                            : "bg-zinc-900 border-white/5 text-zinc-400 hover:text-white"
                        }`}
                      >
                        <div className="text-[11px] font-bold flex items-center gap-1">
                          <Sparkles className="w-3 h-3" /> Targeted View-Bounds
                        </div>
                        <div className="text-[9px] opacity-80 mt-0.5">
                          Blurs only detected ad banner box.
                        </div>
                      </button>

                      <button
                        type="button"
                        onClick={() => setTargetedBlurringMode("fullscreen")}
                        className={`p-2 rounded-xl border text-left transition-all cursor-pointer ${
                          targetedBlurringMode === "fullscreen"
                            ? `${accent.bgLightClass} ${accent.borderClass} ${accent.textClass}`
                            : "bg-zinc-900 border-white/5 text-zinc-400 hover:text-white"
                        }`}
                      >
                        <div className="text-[11px] font-bold flex items-center gap-1">
                          <Shield className="w-3 h-3" /> Full Screen + Mute
                        </div>
                        <div className="text-[9px] opacity-80 mt-0.5">
                          Full screen blur + auto-mute audio.
                        </div>
                      </button>
                    </div>
                  </div>

                  {/* Toggles */}
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between p-2 rounded-lg bg-zinc-900/80 border border-white/5">
                      <div className="flex items-center gap-2">
                        <VolumeX className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                        <div>
                          <div className="text-[11px] font-bold text-white">Auto-Mute System Audio</div>
                          <div className="text-[9px] text-zinc-400">Mutes casino/adult audio during video ads</div>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => setAutoMuteAudioActive(!autoMuteAudioActive)}
                        className={`w-9 h-4.5 rounded-full transition-colors p-0.5 flex items-center shrink-0 cursor-pointer ${
                          autoMuteAudioActive ? `${accent.bgClass} justify-end` : "bg-zinc-700 justify-start"
                        }`}
                      >
                        <div className="w-3.5 h-3.5 rounded-full bg-white shadow-md" />
                      </button>
                    </div>

                    <div className="flex items-center justify-between p-2 rounded-lg bg-zinc-900/80 border border-white/5">
                      <div className="flex items-center gap-2">
                        <ShieldCheck className={`w-3.5 h-3.5 ${accent.textClass} shrink-0`} />
                        <div>
                          <div className="text-[11px] font-bold text-white">Kids Safety Pill Banner</div>
                          <div className="text-[9px] text-zinc-400">Shows safety overlay badge during blur</div>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => setShowKidsSafetyBadge(!showKidsSafetyBadge)}
                        className={`w-9 h-4.5 rounded-full transition-colors p-0.5 flex items-center shrink-0 cursor-pointer ${
                          showKidsSafetyBadge ? `${accent.bgClass} justify-end` : "bg-zinc-700 justify-start"
                        }`}
                      >
                        <div className="w-3.5 h-3.5 rounded-full bg-white shadow-md" />
                      </button>
                    </div>
                  </div>

                  {/* Low-Latency Keyword Dictionary */}
                  <div className="space-y-1.5 bg-zinc-900/90 p-2.5 rounded-xl border border-white/5">
                    <div className="flex items-center justify-between">
                      <div className="text-[10px] font-bold text-zinc-300 uppercase tracking-wider flex items-center gap-1">
                        <Key className="w-3 h-3 text-zinc-400" />
                        <span>Keyword Dictionary ({blurKeywords.length})</span>
                      </div>
                      <span className="text-[9px] text-zinc-500 font-mono">0.4ms Scan</span>
                    </div>

                    <div className="flex flex-wrap items-center gap-1 max-h-24 overflow-y-auto pr-1">
                      {blurKeywords.map((word) => (
                        <span
                          key={word}
                          className="px-2 py-0.5 rounded bg-zinc-950 border border-white/10 text-zinc-300 text-[10px] font-semibold flex items-center gap-1"
                        >
                          <span>{word}</span>
                          <button
                            type="button"
                            onClick={() => handleRemoveKeyword(word)}
                            className="text-zinc-500 hover:text-red-400 transition-colors cursor-pointer"
                          >
                            <X className="w-2.5 h-2.5" />
                          </button>
                        </span>
                      ))}
                    </div>

                    <div className="flex gap-1.5 pt-1">
                      <input
                        type="text"
                        value={newKeywordInput}
                        onChange={(e) => setNewKeywordInput(e.target.value)}
                        onKeyDown={(e) => e.key === "Enter" && handleAddKeyword()}
                        placeholder="Add trigger (e.g. Stake)..."
                        className="flex-1 bg-zinc-950 border border-white/10 rounded-lg px-2.5 py-1 text-[11px] text-white placeholder-zinc-500 focus:outline-none"
                      />
                      <button
                        type="button"
                        onClick={handleAddKeyword}
                        className={`px-2.5 py-1 rounded-lg ${accent.bgClass} text-black font-extrabold text-[11px] cursor-pointer`}
                      >
                        Add
                      </button>
                    </div>
                  </div>

                  {/* Test Simulator Button */}
                  <button
                    type="button"
                    onClick={() => {
                      setSimScenario("banner");
                      setSimAudioMuted(false);
                      setSimBlurActive(true);
                      setSimUnblurTransition(false);
                      setIsShieldSimulatorOpen(true);
                    }}
                    className={`w-full py-2 px-3 rounded-xl ${accent.bgClass} text-black font-extrabold text-[11px] flex items-center justify-center gap-1.5 cursor-pointer shadow-md hover:opacity-90 transition-all`}
                  >
                    <Zap className="w-3.5 h-3.5 fill-current" />
                    <span>Test Drive AI Shield (Live Simulator)</span>
                  </button>
                </div>
              )}
            </div>

            {/* 2. CUSTOM WEBSITE BLOCKER FOR BROWSERS */}
            <div className="bg-[#1E1E1E] border border-blue-500/15 rounded-xl p-3 shadow-md space-y-2.5">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-blue-500/10 flex items-center justify-center text-blue-400 shrink-0">
                    <Globe className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="text-xs font-bold text-white">
                      Custom Website Blocker for Browsers
                    </h3>
                    <p className="text-[10px] text-zinc-400 mt-0.5 leading-snug">
                      Inspects address/URL bars in Chrome, Edge, Firefox, Brave to auto-block domains.
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    if (websiteBlockerActive) {
                      executeProtectedAction(() => setWebsiteBlockerActive(false));
                    } else {
                      setWebsiteBlockerActive(true);
                    }
                  }}
                  className={`w-11 h-6 rounded-full transition-colors p-1 flex items-center shrink-0 cursor-pointer ${
                    websiteBlockerActive ? "bg-blue-500 justify-end" : "bg-zinc-700 justify-start"
                  }`}
                >
                  <div className="w-4 h-4 rounded-full bg-white shadow-md" />
                </button>
              </div>

              {websiteBlockerActive && (
                <div className="space-y-2 pt-2 border-t border-white/5">
                  <div className="flex items-center gap-2">
                    <input
                      type="text"
                      value={newUrlInput}
                      onChange={(e) => setNewUrlInput(e.target.value)}
                      onKeyDown={(e) => e.key === "Enter" && handleAddBlockedUrl()}
                      placeholder="e.g. reddit.com, bet365.com, pornhub.com"
                      className="flex-1 bg-zinc-900 border border-white/10 rounded-xl px-2.5 py-1 text-[11px] text-white placeholder-zinc-500 focus:outline-none focus:border-blue-500"
                    />
                    <button
                      type="button"
                      onClick={handleAddBlockedUrl}
                      className="px-2.5 py-1 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-[11px] flex items-center gap-1 transition-all cursor-pointer"
                    >
                      <Plus className="w-3 h-3" />
                      <span>Block Domain</span>
                    </button>
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {blockedUrls.map((url) => (
                      <span
                        key={url}
                        className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-lg bg-zinc-900 border border-blue-500/30 text-blue-300 text-[10px] font-mono"
                      >
                        <span>{url}</span>
                        <button
                          type="button"
                          onClick={() => executeProtectedAction(() => handleRemoveBlockedUrl(url))}
                          className="text-zinc-500 hover:text-red-400 transition-colors cursor-pointer"
                        >
                          <X className="w-2.5 h-2.5" />
                        </button>
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      {/* CATEGORY 3: APP & FEED LOCKERS */}
      <div className="bg-[#161618] border border-pink-500/20 rounded-2xl p-3.5 shadow-xl space-y-3">
        <button
          type="button"
          onClick={() => setSecAppFeedOpen(!secAppFeedOpen)}
          className="w-full flex items-center justify-between p-1 rounded-xl hover:bg-white/5 transition-colors text-left cursor-pointer"
        >
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-pink-500/10 border border-pink-500/20 flex items-center justify-center text-pink-400 shrink-0">
              <Smartphone className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-sm font-extrabold text-white flex items-center gap-2">
                <span>📱 App & Feed Lockers</span>
                <span className="px-2 py-0.5 rounded-full bg-pink-500/20 text-pink-300 text-[10px] font-bold border border-pink-500/30">
                  {customApps.filter((a) => a.blocked).length} Apps & Lockers
                </span>
              </h2>
              <p className="text-[11px] text-zinc-400">Shorts/Reels feed blockers, schedules & full app lockers</p>
            </div>
          </div>

          <div className="flex items-center gap-1 text-zinc-400">
            {secAppFeedOpen ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
          </div>
        </button>

        {secAppFeedOpen && (
          <div className="space-y-3 pt-1 border-t border-white/5">
            {/* 1. SELECTIVE IN-APP LOCKS */}
            <div className="space-y-2">
              <div className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider px-1">
                Selective Feed & Short Video Lockers
              </div>

              <div className="space-y-2">
                {/* YouTube Selective Lock */}
                <div className="bg-[#1E1E1E] border border-white/5 rounded-xl p-3 shadow-md flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-lg bg-red-500/10 flex items-center justify-center text-red-400 shrink-0">
                      <Youtube className="w-4 h-4" />
                    </div>
                    <div>
                      <h3 className="text-xs font-bold text-white">{t.youtube_lock_title}</h3>
                      <p className="text-[10px] text-zinc-400 mt-0.5">{t.youtube_lock_desc}</p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      if (youtubeShortsActive) {
                        executeProtectedAction(() => setYoutubeShortsActive(false));
                      } else {
                        setYoutubeShortsActive(true);
                      }
                    }}
                    className={`w-11 h-6 rounded-full transition-colors p-1 flex items-center shrink-0 cursor-pointer ${
                      youtubeShortsActive ? `${accent.bgClass} justify-end` : "bg-zinc-700 justify-start"
                    }`}
                  >
                    <div className="w-4 h-4 rounded-full bg-white shadow-md" />
                  </button>
                </div>

                {/* Facebook Selective Lock */}
                <div className="bg-[#1E1E1E] border border-white/5 rounded-xl p-3 shadow-md flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-lg bg-blue-500/10 flex items-center justify-center text-blue-400 shrink-0">
                      <Facebook className="w-4 h-4" />
                    </div>
                    <div>
                      <h3 className="text-xs font-bold text-white">{t.facebook_lock_title}</h3>
                      <p className="text-[10px] text-zinc-400 mt-0.5">{t.facebook_lock_desc}</p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      if (facebookReelsActive) {
                        executeProtectedAction(() => setFacebookReelsActive(false));
                      } else {
                        setFacebookReelsActive(true);
                      }
                    }}
                    className={`w-11 h-6 rounded-full transition-colors p-1 flex items-center shrink-0 cursor-pointer ${
                      facebookReelsActive ? `${accent.bgClass} justify-end` : "bg-zinc-700 justify-start"
                    }`}
                  >
                    <div className="w-4 h-4 rounded-full bg-white shadow-md" />
                  </button>
                </div>

                {/* Instagram Selective Lock */}
                <div className="bg-[#1E1E1E] border border-white/5 rounded-xl p-3 shadow-md flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-lg bg-pink-500/10 flex items-center justify-center text-pink-400 shrink-0">
                      <Instagram className="w-4 h-4" />
                    </div>
                    <div>
                      <h3 className="text-xs font-bold text-white">{t.instagram_lock_title}</h3>
                      <p className="text-[10px] text-zinc-400 mt-0.5">{t.instagram_lock_desc}</p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      if (instagramReelsActive) {
                        executeProtectedAction(() => setInstagramReelsActive(false));
                      } else {
                        setInstagramReelsActive(true);
                      }
                    }}
                    className={`w-11 h-6 rounded-full transition-colors p-1 flex items-center shrink-0 cursor-pointer ${
                      instagramReelsActive ? `${accent.bgClass} justify-end` : "bg-zinc-700 justify-start"
                    }`}
                  >
                    <div className="w-4 h-4 rounded-full bg-white shadow-md" />
                  </button>
                </div>
              </div>
            </div>

            {/* 2. RECURRING SCHEDULES */}
            <div className="space-y-2 pt-1 border-t border-white/5">
              <div className="flex items-center justify-between px-1">
                <h3 className="text-[10px] font-bold tracking-wider text-zinc-400 uppercase flex items-center gap-1.5">
                  <Calendar className={`w-3 h-3 ${accent.textClass}`} />
                  <span>Auto-Blocking Schedules</span>
                </h3>
                <span className="text-[10px] text-zinc-500 font-medium">
                  {schedules.filter((s) => s.active).length} Active
                </span>
              </div>

              <div className="space-y-2">
                {schedules.map((schedule) => (
                  <div
                    key={schedule.id}
                    className={`bg-[#1E1E1E] border rounded-xl p-3 shadow-md space-y-2 transition-all ${
                      schedule.active ? "border-white/10" : "border-white/5 opacity-70"
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-center gap-2.5">
                        <div
                          className={`w-7 h-7 rounded-lg ${
                            schedule.active ? accent.bgLightClass : "bg-zinc-800"
                          } border ${
                            schedule.active ? accent.borderClass : "border-white/5"
                          } flex items-center justify-center ${
                            schedule.active ? accent.textClass : "text-zinc-500"
                          } shrink-0`}
                        >
                          <Calendar className="w-3.5 h-3.5" />
                        </div>
                        <div>
                          <h4 className="text-xs font-bold text-white flex items-center gap-2">
                            {schedule.title}
                          </h4>
                          <div className="flex items-center gap-1 text-[10px] text-zinc-400 mt-0.5 font-medium">
                            <Clock className="w-3 h-3 text-zinc-500" />
                            <span>
                              {format12Hour(schedule.startTime)} – {format12Hour(schedule.endTime)}
                            </span>
                          </div>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => {
                          if (schedule.active) {
                            executeProtectedAction(() => handleToggleSchedule(schedule.id));
                          } else {
                            handleToggleSchedule(schedule.id);
                          }
                        }}
                        className={`w-11 h-6 rounded-full transition-colors p-1 flex items-center shrink-0 cursor-pointer ${
                          schedule.active ? `${accent.bgClass} justify-end` : "bg-zinc-700 justify-start"
                        }`}
                      >
                        <div className="w-4 h-4 rounded-full bg-white shadow-md" />
                      </button>
                    </div>

                    <div className="flex items-center gap-1">
                      {ALL_DAYS.map((day) => {
                        const isSelected = schedule.days.includes(day);
                        return (
                          <span
                            key={day}
                            className={`flex-1 py-0.5 rounded text-[9px] font-bold text-center transition-all ${
                              isSelected && schedule.active
                                ? `${accent.bgLightClass} ${accent.textClass} border ${accent.borderClass}`
                                : isSelected
                                ? "bg-zinc-800 text-zinc-300 border border-white/10"
                                : "bg-zinc-900/60 text-zinc-600 border border-white/5"
                            }`}
                          >
                            {day.slice(0, 3)}
                          </span>
                        );
                      })}
                    </div>

                    <div className="flex items-center justify-between pt-1.5 border-t border-white/5">
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => {
                            executeProtectedAction(() => handleOpenEditSchedule(schedule));
                          }}
                          className="px-2 py-0.5 rounded bg-zinc-800 hover:bg-zinc-700 text-zinc-300 text-[10px] font-semibold flex items-center gap-1 cursor-pointer transition-colors"
                        >
                          <Edit3 className="w-2.5 h-2.5" />
                          <span>Edit</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => executeProtectedAction(() => handleDeleteSchedule(schedule.id))}
                          className="px-2 py-0.5 rounded bg-red-500/10 hover:bg-red-500/20 text-red-400 text-[10px] font-semibold flex items-center gap-1 cursor-pointer transition-colors"
                        >
                          <Trash2 className="w-2.5 h-2.5" />
                          <span>Delete</span>
                        </button>
                      </div>

                      {schedule.active ? (
                        <span className={`text-[9px] font-bold px-2 py-0.5 rounded-full ${accent.bgLightClass} ${accent.textClass} border ${accent.borderClass}`}>
                          ● Active
                        </span>
                      ) : (
                        <span className="text-[9px] font-semibold px-2 py-0.5 rounded-full bg-zinc-800 text-zinc-500">
                          Paused
                        </span>
                      )}
                    </div>
                  </div>
                ))}

                <button
                  type="button"
                  onClick={handleOpenCreateSchedule}
                  className={`w-full py-2 px-3 rounded-xl bg-[#1E1E1E] border border-dashed ${accent.borderClass} ${accent.textClass} text-[11px] font-bold flex items-center justify-center gap-1.5 transition-all cursor-pointer hover:bg-white/5 shadow-sm`}
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Create Auto-Blocking Schedule</span>
                </button>
              </div>
            </div>

            {/* 3. FULL APP BLOCKER */}
            <div className="space-y-2 pt-1 border-t border-white/5">
              <h3 className="text-[10px] font-bold tracking-wider text-zinc-400 uppercase px-1">
                {t.full_app_blocker}
              </h3>

              <div className="space-y-2">
                {/* TikTok */}
                <div className="bg-[#1E1E1E] border border-white/5 rounded-xl p-3 shadow-md flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-lg bg-cyan-500/10 flex items-center justify-center text-cyan-400 shrink-0 font-bold text-xs">
                      🎵
                    </div>
                    <div>
                      <h3 className="text-xs font-bold text-white">{t.tiktok_title}</h3>
                      <p className="text-[10px] text-zinc-400 mt-0.5">{t.tiktok_desc}</p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      if (tiktokActive) {
                        executeProtectedAction(() => setTiktokActive(false));
                      } else {
                        setTiktokActive(true);
                      }
                    }}
                    className={`w-11 h-6 rounded-full transition-colors p-1 flex items-center shrink-0 cursor-pointer ${
                      tiktokActive ? `${accent.bgClass} justify-end` : "bg-zinc-700 justify-start"
                    }`}
                  >
                    <div className="w-4 h-4 rounded-full bg-white shadow-md" />
                  </button>
                </div>

                {/* Snapchat Spotlight */}
                <div className="bg-[#1E1E1E] border border-white/5 rounded-xl p-3 shadow-md flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-lg bg-amber-500/10 flex items-center justify-center text-amber-400 shrink-0 font-bold text-xs">
                      👻
                    </div>
                    <div>
                      <h3 className="text-xs font-bold text-white">{t.snapchat_title}</h3>
                      <p className="text-[10px] text-zinc-400 mt-0.5">{t.snapchat_desc}</p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      if (snapchatActive) {
                        executeProtectedAction(() => setSnapchatActive(false));
                      } else {
                        setSnapchatActive(true);
                      }
                    }}
                    className={`w-11 h-6 rounded-full transition-colors p-1 flex items-center shrink-0 cursor-pointer ${
                      snapchatActive ? `${accent.bgClass} justify-end` : "bg-zinc-700 justify-start"
                    }`}
                  >
                    <div className="w-4 h-4 rounded-full bg-white shadow-md" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(true)}
                  className={`w-full py-2 px-3 rounded-xl bg-[#1E1E1E] border border-dashed ${accent.borderClass} ${accent.textClass} text-[11px] font-bold flex items-center justify-center gap-1.5 transition-all cursor-pointer hover:bg-white/5`}
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>{t.add_custom_app}</span>
                </button>
              </div>
            </div>

            {/* 4. SCROLL DELAY / BREATHING PAUSE */}
            <div className="space-y-2 pt-1 border-t border-white/5">
              <h3 className="text-[10px] font-bold tracking-wider text-zinc-400 uppercase px-1">
                {t.scroll_delay_title}
              </h3>

              <div className="bg-[#1E1E1E] border border-white/5 rounded-xl p-3 shadow-md space-y-3">
                <p className="text-[10px] text-zinc-400">{t.scroll_delay_desc}</p>

                <div className="space-y-1.5">
                  <div className="flex justify-between items-center text-[11px] font-semibold text-zinc-300">
                    <span>Delay duration</span>
                    <span className={`${accent.textClass} font-bold text-xs`}>{scrollDelaySeconds}s</span>
                  </div>

                  <input
                    type="range"
                    min={5}
                    max={10}
                    step={1}
                    value={scrollDelaySeconds}
                    onChange={(e) => setScrollDelaySeconds(Number(e.target.value))}
                    className="w-full bg-zinc-800 h-1.5 rounded-lg cursor-pointer"
                    style={{ accentColor: accent.hex }}
                  />
                  <div className="flex justify-between text-[9px] text-zinc-500 font-medium">
                    <span>5s</span>
                    <span>7s</span>
                    <span>10s</span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => onSimulateBlock("Social Feed")}
                  className={`w-full py-2 px-3 rounded-xl ${accent.bgClass} text-zinc-950 hover:opacity-90 text-[11px] font-extrabold flex items-center justify-center gap-1.5 transition-all cursor-pointer shadow-md`}
                  style={{ boxShadow: `0 4px 18px ${accent.glowColor}` }}
                >
                  <ShieldAlert className="w-3.5 h-3.5" />
                  <span>{t.preview_overlay_button}</span>
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Schedule Creation / Edit Modal */}
      {isScheduleModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fade-in text-white">
          <div className="bg-[#1E1E1E] border border-white/10 rounded-2xl w-full max-w-md p-5 shadow-2xl space-y-4 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-3 border-b border-white/10">
              <h3 className="text-sm font-bold text-white flex items-center gap-2">
                <Calendar className={`w-4 h-4 ${accent.textClass}`} />
                <span>{editingScheduleId ? "Edit Schedule" : "New Auto-Blocking Schedule"}</span>
              </h3>
              <button
                onClick={() => setIsScheduleModalOpen(false)}
                className="text-zinc-400 hover:text-white p-1 rounded-lg hover:bg-zinc-800 transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Form Fields */}
            <div className="space-y-4">
              {/* Schedule Title */}
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-zinc-300">
                  Schedule Title
                </label>
                <input
                  type="text"
                  value={scheduleTitle}
                  onChange={(e) => setScheduleTitle(e.target.value)}
                  placeholder="e.g. Work Hours, Evening Study, Night Detox"
                  className="w-full bg-zinc-900 border border-white/10 rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-white/30"
                />
              </div>

              {/* Time Range */}
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-zinc-300 flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-zinc-400" />
                    <span>Start Time</span>
                  </label>
                  <input
                    type="time"
                    value={scheduleStartTime}
                    onChange={(e) => setScheduleStartTime(e.target.value)}
                    className="w-full bg-zinc-900 border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-zinc-300 flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-zinc-400" />
                    <span>End Time</span>
                  </label>
                  <input
                    type="time"
                    value={scheduleEndTime}
                    onChange={(e) => setScheduleEndTime(e.target.value)}
                    className="w-full bg-zinc-900 border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none"
                  />
                </div>
              </div>

              {/* Active Days */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-zinc-300">
                    Active Days
                  </label>
                  <div className="flex items-center gap-1 text-[10px]">
                    <button
                      type="button"
                      onClick={() => applyDayPreset("weekdays")}
                      className="px-2 py-0.5 rounded bg-zinc-800 hover:bg-zinc-700 text-zinc-300 font-medium cursor-pointer"
                    >
                      Weekdays
                    </button>
                    <button
                      type="button"
                      onClick={() => applyDayPreset("weekends")}
                      className="px-2 py-0.5 rounded bg-zinc-800 hover:bg-zinc-700 text-zinc-300 font-medium cursor-pointer"
                    >
                      Weekends
                    </button>
                    <button
                      type="button"
                      onClick={() => applyDayPreset("everyday")}
                      className="px-2 py-0.5 rounded bg-zinc-800 hover:bg-zinc-700 text-zinc-300 font-medium cursor-pointer"
                    >
                      All
                    </button>
                  </div>
                </div>

                <div className="flex items-center gap-1.5">
                  {ALL_DAYS.map((day) => {
                    const isSelected = selectedDays.includes(day);
                    return (
                      <button
                        type="button"
                        key={day}
                        onClick={() => toggleDay(day)}
                        className={`flex-1 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                          isSelected
                            ? `${accent.bgClass} text-black shadow-md`
                            : "bg-zinc-900 border border-white/10 text-zinc-400 hover:text-white"
                        }`}
                      >
                        {day.slice(0, 3)}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Target Apps Selection */}
              <div className="space-y-2">
                <label className="text-xs font-semibold text-zinc-300">
                  Target Apps to Auto-Block
                </label>
                <div className="grid grid-cols-2 gap-2 max-h-40 overflow-y-auto pr-1">
                  {AVAILABLE_APPS.map((app) => {
                    const isSelected = selectedTargetApps.includes(app);
                    return (
                      <button
                        type="button"
                        key={app}
                        onClick={() => toggleAppSelection(app)}
                        className={`p-2.5 rounded-xl border text-left text-xs font-semibold flex items-center justify-between transition-all cursor-pointer ${
                          isSelected
                            ? `${accent.bgLightClass} ${accent.borderClass} ${accent.textClass}`
                            : "bg-zinc-900 border-white/5 text-zinc-400 hover:bg-zinc-800"
                        }`}
                      >
                        <span className="truncate">{app}</span>
                        {isSelected && <Check className="w-3.5 h-3.5 shrink-0 stroke-[3]" />}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Modal Actions */}
            <div className="pt-3 border-t border-white/10 flex gap-2">
              <button
                type="button"
                onClick={() => setIsScheduleModalOpen(false)}
                className="flex-1 py-2.5 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-zinc-300 text-xs font-bold transition-colors cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleSaveSchedule}
                disabled={!scheduleTitle.trim()}
                className={`flex-1 py-2.5 rounded-xl ${accent.bgClass} text-black font-extrabold text-xs hover:opacity-90 transition-all cursor-pointer disabled:opacity-50`}
              >
                {editingScheduleId ? "Save Changes" : "Create Schedule"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Custom App Selection Modal (Native Material 3 Bottom Sheet Simulation) */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fade-in text-white">
          <div className="bg-[#1E1E1E] border border-white/10 rounded-2xl w-full max-w-sm p-5 shadow-2xl space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-white/10">
              <div>
                <h3 className="text-sm font-extrabold text-white flex items-center gap-2">
                  <Smartphone className={`w-4 h-4 ${accent.textClass}`} />
                  <span>Select Apps to Hard Block</span>
                </h3>
                <p className="text-[11px] text-zinc-400 mt-0.5">PackageManager & SharedPreferences Sync</p>
              </div>
              <button
                onClick={() => setIsAddModalOpen(false)}
                className="text-zinc-400 hover:text-white p-1 rounded-lg hover:bg-zinc-800 transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Search bar */}
            <div className="relative">
              <input
                type="text"
                value={appSearchQuery}
                onChange={(e) => setAppSearchQuery(e.target.value)}
                placeholder="Search installed apps or package..."
                className="w-full bg-zinc-900 border border-white/10 rounded-xl px-3.5 py-2 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-white/30"
              />
            </div>

            {/* Installed Apps List */}
            <div className="space-y-2 max-h-64 overflow-y-auto pr-1">
              {customApps
                .filter(
                  (app) =>
                    app.name.toLowerCase().includes(appSearchQuery.toLowerCase()) ||
                    app.packageName.toLowerCase().includes(appSearchQuery.toLowerCase())
                )
                .map((app) => {
                  const originalIndex = customApps.findIndex((a) => a.name === app.name);
                  return (
                    <div
                      key={app.name}
                      onClick={() => toggleCustomApp(originalIndex)}
                      className={`flex items-center justify-between p-3 rounded-xl border cursor-pointer transition-all ${
                        app.blocked
                          ? `${accent.bgLightClass} ${accent.borderFocusClass} text-white`
                          : "bg-zinc-900/60 border-white/5 text-zinc-300 hover:bg-zinc-800"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <span className="text-lg">{app.icon}</span>
                        <div>
                          <div className="text-xs font-bold text-white">{app.name}</div>
                          <div className="text-[10px] text-zinc-400 font-mono">{app.packageName}</div>
                        </div>
                      </div>

                      {/* Switch */}
                      <div
                        className={`w-9 h-5 rounded-full transition-colors p-0.5 flex items-center cursor-pointer ${
                          app.blocked ? `${accent.bgClass} justify-end` : "bg-zinc-700 justify-start"
                        }`}
                      >
                        <div className="w-4 h-4 rounded-full bg-white shadow-md" />
                      </div>
                    </div>
                  );
                })}
            </div>

            <div className="pt-3 border-t border-white/10 flex gap-2">
              <button
                onClick={() => setIsAddModalOpen(false)}
                className="w-full py-2.5 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-zinc-300 text-xs font-bold transition-all cursor-pointer"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}





      {/* Strict Mode PIN Verification & Emergency Delay Modal */}
      {isPinDialogOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-fade-in text-white">
          <div className="bg-[#1E1E1E] border border-amber-500/30 rounded-2xl w-full max-w-sm p-5 shadow-2xl space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-white/10">
              <div className="flex items-center gap-2">
                <Lock className="w-4 h-4 text-amber-400" />
                <h3 className="text-sm font-extrabold text-white">Strict Mode Hard-Lock</h3>
              </div>
              <button
                onClick={() => {
                  setIsPinDialogOpen(false);
                  setPendingAction(null);
                  setIsEmergencyTimerActive(false);
                  setEmergencyCountdown(0);
                }}
                className="text-zinc-400 hover:text-white p-1 rounded-lg hover:bg-zinc-800 transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="text-xs text-zinc-300 leading-relaxed">
              Strict Mode is active. Enter your 4-digit security PIN or start the 60s Emergency Delay to modify focus rules or toggle modes OFF.
            </p>

            {pinError && (
              <div className="p-2.5 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-xs font-semibold flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 shrink-0" />
                <span>{pinError}</span>
              </div>
            )}

            {isEmergencyTimerActive ? (
              <div className="p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/30 text-center space-y-1.5">
                <div className="text-xs font-bold text-amber-400">Emergency Delay Countdown Active</div>
                <div className="text-2xl font-black text-amber-300 font-mono tracking-wider">
                  {emergencyCountdown}s
                </div>
                <div className="text-[11px] text-zinc-400">Unlocking rule change automatically when timer finishes...</div>
              </div>
            ) : (
              <div className="space-y-3">
                <div className="space-y-1.5">
                  <label className="text-[11px] font-bold text-amber-300 block">Enter 4-Digit Security PIN</label>
                  <div className="flex gap-2">
                    <input
                      type="password"
                      maxLength={4}
                      value={pinInput}
                      onChange={(e) => setPinInput(e.target.value)}
                      onKeyDown={(e) => e.key === "Enter" && handleVerifyPin()}
                      placeholder="PIN (Default: 1234)"
                      className="flex-1 bg-zinc-950 border border-white/10 rounded-xl px-3 py-2 text-xs text-white text-center font-mono tracking-widest focus:outline-none focus:border-amber-500"
                    />
                    <button
                      onClick={handleVerifyPin}
                      className="px-3.5 py-2 rounded-xl bg-amber-600 hover:bg-amber-500 text-white text-xs font-extrabold cursor-pointer transition-all shadow-md"
                    >
                      Verify
                    </button>
                  </div>
                </div>

                <div className="pt-2 border-t border-white/5">
                  <button
                    onClick={handleStartEmergencyTimer}
                    className="w-full py-2 px-3 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-amber-500/20 text-amber-300 text-xs font-bold flex items-center justify-center gap-1.5 transition-all cursor-pointer"
                  >
                    <Clock className="w-3.5 h-3.5 text-amber-400" />
                    <span>Forgot PIN? (Start 60s Emergency Delay)</span>
                  </button>
                </div>
              </div>
            )}

            <button
              onClick={() => {
                setIsPinDialogOpen(false);
                setPendingAction(null);
                setIsEmergencyTimerActive(false);
                setEmergencyCountdown(0);
              }}
              className="w-full py-2.5 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-zinc-300 text-xs font-bold transition-all cursor-pointer"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* Live AI Blurring Shield Test Simulator Modal */}
      {isShieldSimulatorOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md animate-fade-in text-white">
          <div className="bg-[#18181B] border border-emerald-500/30 rounded-2xl w-full max-w-md p-5 shadow-2xl space-y-4 max-h-[95vh] overflow-y-auto">
            {/* Modal Header */}
            <div className="flex items-center justify-between pb-3 border-b border-white/10">
              <div className="flex items-center gap-2">
                <div className={`p-2 rounded-xl ${accent.bgLightClass} ${accent.textClass} border ${accent.borderClass}`}>
                  <Zap className="w-4 h-4 fill-current" />
                </div>
                <div>
                  <h3 className="text-sm font-extrabold text-white">AI Shield Test Drive Simulator</h3>
                  <p className="text-[10px] text-emerald-400 font-mono">Real-time async OCR & targeted blur engine</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsShieldSimulatorOpen(false)}
                className="text-zinc-400 hover:text-white p-1 rounded-lg hover:bg-zinc-800 transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Scenario Trigger Controls */}
            <div className="space-y-1.5">
              <label className="text-[11px] font-bold text-zinc-300 uppercase tracking-wider block">
                Select Test Scenario
              </label>
              <div className="grid grid-cols-3 gap-1.5">
                <button
                  type="button"
                  onClick={() => {
                    setSimScenario("banner");
                    setSimAudioMuted(false);
                    setSimBlurActive(true);
                    setSimUnblurTransition(false);
                  }}
                  className={`py-2 px-2 rounded-xl text-[11px] font-bold transition-all cursor-pointer border ${
                    simScenario === "banner"
                      ? `${accent.bgClass} text-black border-transparent shadow-md`
                      : "bg-zinc-900 border-white/10 text-zinc-300 hover:bg-zinc-800"
                  }`}
                >
                  Overlay Ad (1xBet)
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setSimScenario("fullscreen");
                    setSimAudioMuted(true);
                    setSimBlurActive(true);
                    setSimUnblurTransition(false);
                  }}
                  className={`py-2 px-2 rounded-xl text-[11px] font-bold transition-all cursor-pointer border ${
                    simScenario === "fullscreen"
                      ? "bg-red-500 text-white border-transparent shadow-md"
                      : "bg-zinc-900 border-white/10 text-zinc-300 hover:bg-zinc-800"
                  }`}
                >
                  Full Video Ad
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setSimScenario("clean");
                    setSimAudioMuted(false);
                    setSimUnblurTransition(true);
                    setTimeout(() => {
                      setSimBlurActive(false);
                      setSimUnblurTransition(false);
                    }, 200);
                  }}
                  className={`py-2 px-2 rounded-xl text-[11px] font-bold transition-all cursor-pointer border ${
                    simScenario === "clean"
                      ? "bg-emerald-500 text-black border-transparent shadow-md"
                      : "bg-zinc-900 border-white/10 text-zinc-300 hover:bg-zinc-800"
                  }`}
                >
                  Skip Ad (Un-blur)
                </button>
              </div>
            </div>

            {/* Live Interactive Screen Mockup */}
            <div className="relative rounded-2xl bg-black border border-white/15 overflow-hidden min-h-[260px] flex flex-col justify-between shadow-2xl">
              {/* Mock App Top Bar */}
              <div className="bg-zinc-900/90 border-b border-white/10 px-3.5 py-2 flex items-center justify-between text-xs text-zinc-300">
                <div className="flex items-center gap-2">
                  <Youtube className="w-4 h-4 text-red-500" />
                  <span className="font-semibold text-[11px]">YouTube • Educational Tech Lecture</span>
                </div>

                <div className="flex items-center gap-1.5 font-mono text-[10px]">
                  {simAudioMuted ? (
                    <span className="px-2 py-0.5 rounded bg-red-500/20 text-red-400 border border-red-500/30 flex items-center gap-1 font-bold animate-pulse">
                      <VolumeX className="w-3 h-3" /> STREAM_MUSIC Muted
                    </span>
                  ) : (
                    <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 flex items-center gap-1 font-bold">
                      <Volume2 className="w-3 h-3" /> Audio Playing
                    </span>
                  )}
                </div>
              </div>

              {/* Mock Educational Video Screen Background */}
              <div className="relative flex-1 p-4 flex flex-col justify-center items-center text-center space-y-2 bg-gradient-to-br from-zinc-900 to-zinc-950">
                <div className="w-12 h-12 rounded-full bg-red-500/10 border border-red-500/20 text-red-400 flex items-center justify-center">
                  <Play className="w-6 h-6 fill-current ml-0.5" />
                </div>
                <div className="text-xs font-bold text-white">Quantum Physics & Computing Lecture 101</div>
                <div className="text-[10px] text-zinc-400">Educational Video Content (Preserved)</div>

                {/* Kids Safety Overlay Pill Banner (if badge enabled and blur active) */}
                {showKidsSafetyBadge && simScenario !== "clean" && (
                  <div className="absolute top-3 inset-x-3 z-30 flex justify-center animate-bounce">
                    <div className="px-3 py-1 rounded-full bg-emerald-950/90 border border-emerald-500/50 text-emerald-300 text-[10px] font-extrabold flex items-center gap-1.5 shadow-2xl backdrop-blur-md">
                      <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                      <span>🛡️ Unsafe Ad/Content Muted & Blurred by ZenFocus</span>
                    </div>
                  </div>
                )}

                {/* Scenario 1: Targeted View-Bounds Blur Overlay over Banner */}
                {simScenario === "banner" && simBlurActive && (
                  <div className="absolute bottom-2 inset-x-2 z-20 bg-zinc-900/90 border border-amber-500/40 rounded-xl p-3 shadow-2xl backdrop-blur-lg animate-fade-in">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="px-1.5 py-0.5 rounded bg-amber-500/20 border border-amber-500/40 text-amber-300 font-bold text-[9px] uppercase">
                          Targeted View-Bounds Blur
                        </span>
                        <span className="text-[10px] font-bold text-red-400 line-through">1xBet Casino Promo Ad</span>
                      </div>
                      <span className="text-[9px] text-emerald-400 font-mono">0.3ms Matched</span>
                    </div>
                    <div className="mt-1 text-[10px] text-zinc-300 bg-black/60 p-1.5 rounded-lg border border-white/5 font-mono">
                      [Matched Keyword: "1xBet"] • Background video remains fully visible & playing!
                    </div>
                  </div>
                )}

                {/* Scenario 2: Full-Screen Video Ad Blur Overlay */}
                {simScenario === "fullscreen" && simBlurActive && (
                  <div className="absolute inset-0 z-20 bg-zinc-950/95 border-2 border-red-500/50 p-6 flex flex-col items-center justify-center text-center space-y-3 backdrop-blur-xl animate-fade-in">
                    <div className="p-3 rounded-2xl bg-red-500/10 border border-red-500/30 text-red-400 animate-pulse">
                      <ShieldAlert className="w-8 h-8" />
                    </div>
                    <div>
                      <div className="text-xs font-black text-white uppercase tracking-wider">
                        Full-Screen Casino Video Ad Blocked
                      </div>
                      <div className="text-[10px] text-zinc-400 mt-1 max-w-xs">
                        Full screen blur applied & system audio stream muted to protect children from gambling exposure.
                      </div>
                    </div>

                    <div className="px-3 py-1 rounded-full bg-red-500/20 border border-red-500/30 text-red-300 text-[10px] font-bold flex items-center gap-1.5">
                      <VolumeX className="w-3.5 h-3.5" />
                      <span>STREAM_MUSIC Auto-Muted</span>
                    </div>
                  </div>
                )}

                {/* Scenario 3: Clean state with smooth 200ms un-blur transition */}
                {simScenario === "clean" && (
                  <div className={`absolute inset-0 pointer-events-none transition-opacity duration-200 ${simUnblurTransition ? "opacity-100 bg-black/40 backdrop-blur-sm" : "opacity-0"}`}>
                    <div className="absolute top-3 inset-x-3 z-30 flex justify-center">
                      <div className="px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-[10px] font-bold">
                        ✅ 200ms Smooth Un-blur & Audio Unmuted
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Engine Metrics Footer */}
              <div className="bg-zinc-900 border-t border-white/10 px-3.5 py-2.5 flex items-center justify-between text-[10px] font-mono text-zinc-400">
                <div className="flex items-center gap-1">
                  <Cpu className="w-3 h-3 text-emerald-400" />
                  <span>OCR: 0.3ms</span>
                </div>
                <div>Poll: 300ms</div>
                <div>Recovery: 200ms</div>
                <div className="text-emerald-400 font-bold">UI Stutter: 0ms</div>
              </div>
            </div>

            {/* Modal Actions */}
            <div className="pt-2 border-t border-white/10 flex gap-2">
              <button
                type="button"
                onClick={() => setIsShieldSimulatorOpen(false)}
                className="w-full py-2.5 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-zinc-300 font-bold text-xs cursor-pointer transition-colors"
              >
                Close Simulator
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Device Admin Request Modal */}
      {isDeviceAdminModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#1E1E1E] border border-emerald-500/30 rounded-2xl max-w-sm w-full p-5 space-y-4 shadow-2xl">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                <ShieldAlert className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-sm font-extrabold text-white">Activate Device Admin Protection</h3>
                <p className="text-[11px] text-zinc-400 font-mono">DevicePolicyManager.ACTION_ADD_DEVICE_ADMIN</p>
              </div>
            </div>

            <p className="text-xs text-zinc-300 leading-relaxed bg-zinc-900/80 p-3 rounded-xl border border-white/5">
              Uninstall Protection requests Android Device Admin privileges. This prevents users from force-stopping or uninstalling ZenFocus while focus sessions or strict mode blocks are active.
            </p>

            <div className="flex gap-2 pt-2 border-t border-white/10">
              <button
                onClick={() => setIsDeviceAdminModalOpen(false)}
                className="flex-1 py-2.5 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-zinc-300 font-bold text-xs cursor-pointer"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  setDeviceAdminActive(true);
                  setIsDeviceAdminModalOpen(false);
                }}
                className="flex-1 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-black font-extrabold text-xs cursor-pointer shadow-md"
              >
                Activate Admin
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
