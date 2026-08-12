import React, { useState, useEffect } from "react";
import {
  Palette,
  Check,
  Bell,
  Sliders,
  Globe,
  Shield,
  Smartphone,
  Code2,
  Sparkles,
  Zap,
  Volume2,
  Vibrate,
  EyeOff,
  Sun,
  Moon,
  RotateCcw,
  BatteryCharging,
  Battery,
  ArrowLeft,
  Settings,
  ShieldAlert,
  Activity,
  RefreshCw,
  Layers,
  Lock,
  AlertCircle,
  CheckCircle2,
  X,
  Download,
  FileCode,
  Loader2
} from "lucide-react";
import { useTheme, ACCENTS } from "../theme/ThemeContext";
import { useLocale } from "../i18n/LocaleContext";
import { LANGUAGES } from "../i18n/translations";
import { StreakData } from "./StreakCounter";
import { generateWebOfflineProjectZip } from "../utils/webOfflineZip";

interface SettingsTabProps {
  onBack?: () => void;
  onOpenAndroidExport?: () => void;
  onReplaySplash?: () => void;
  onReplayOnboarding?: () => void;
  streakData?: StreakData;
  onToggleDay?: (index: number) => void;
  onToggleBroken?: () => void;
  onIncrementStreak?: () => void;
}

export const SettingsTab: React.FC<SettingsTabProps> = ({
  onBack,
  onOpenAndroidExport,
  onReplaySplash,
  onReplayOnboarding,
  streakData,
  onToggleDay,
  onToggleBroken,
  onIncrementStreak,
}) => {
  const { accent, setAccentId } = useTheme();
  const { currentLanguage, setLanguage, t } = useLocale();

  const [isThemeModalOpen, setIsThemeModalOpen] = useState(false);
  const [isLangOpen, setIsLangOpen] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState<boolean>(() => {
    return localStorage.getItem("zenfocus_sound_enabled") !== "false";
  });
  const [hapticsEnabled, setHapticsEnabled] = useState<boolean>(() => {
    return localStorage.getItem("zenfocus_haptics_enabled") !== "false";
  });
  const [adultBlurEnabled, setAdultBlurEnabled] = useState<boolean>(() => {
    return localStorage.getItem("zenfocus_adult_blur_enabled") !== "false";
  });

  // Smart Battery Saver state
  const [isUnrestricted, setIsUnrestricted] = useState<boolean>(() => {
    return localStorage.getItem("zenfocus_unrestricted_battery") === "true";
  });
  const [lowBatteryMode, setLowBatteryMode] = useState<boolean>(() => {
    const saved = localStorage.getItem("zenfocus_low_battery_adaptive");
    return saved !== null ? saved === "true" : true;
  });
  const [isBatteryModalOpen, setIsBatteryModalOpen] = useState<boolean>(false);

  // App Permissions & Health Hub State
  const [permAccessibility, setPermAccessibility] = useState<boolean>(true);
  const [permUsage, setPermUsage] = useState<boolean>(true);
  const [permOverlay, setPermOverlay] = useState<boolean>(true);
  const [permDeviceAdmin, setPermDeviceAdmin] = useState<boolean>(true);
  const [permNotification, setPermNotification] = useState<boolean>(true);
  const [isSyncingPerms, setIsSyncingPerms] = useState<boolean>(false);
  const [isPermissionsBottomSheetOpen, setIsPermissionsBottomSheetOpen] = useState<boolean>(false);
  const [selectedPermModal, setSelectedPermModal] = useState<{
    id: string;
    title: string;
    intent: string;
    desc: string;
    granted: boolean;
    storageKey?: string;
  } | null>(null);

  const [downloadingWebZip, setDownloadingWebZip] = useState<boolean>(false);

  const handleDownloadWebZipPackage = async () => {
    try {
      setDownloadingWebZip(true);
      const zipBlob = await generateWebOfflineProjectZip();
      const url = URL.createObjectURL(zipBlob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "ZenFocus_Offline_Web_Package.zip";
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    } catch (err) {
      console.error("Failed to generate Web ZIP", err);
      alert("Failed to create Web ZIP package. Please try again.");
    } finally {
      setDownloadingWebZip(false);
    }
  };

  const checkAllPermissions = () => {
    setIsSyncingPerms(true);
    setTimeout(() => {
      // 1. Accessibility Service
      const acc = localStorage.getItem("zenfocus_perm_accessibility");
      setPermAccessibility(acc !== null ? acc === "true" : true);

      // 2. Usage Access
      const usage = localStorage.getItem("zenfocus_perm_usage");
      setPermUsage(usage !== null ? usage === "true" : true);

      // 3. Display Over Other Apps (Overlay)
      const ov = localStorage.getItem("zenfocus_perm_overlay");
      setPermOverlay(ov !== null ? ov === "true" : true);

      // 4. Device Admin Permission
      const admin = localStorage.getItem("zenfocus_device_admin_active");
      setPermDeviceAdmin(admin !== null ? admin === "true" : true);

      // 5. Notification Permission
      const notif = typeof Notification !== "undefined" ? Notification.permission === "granted" : true;
      setPermNotification(notif);

      setIsSyncingPerms(false);
    }, 150);
  };

  useEffect(() => {
    checkAllPermissions();
    const handleFocus = () => checkAllPermissions();
    window.addEventListener("focus", handleFocus);
    return () => window.removeEventListener("focus", handleFocus);
  }, []);

  const toggleLowBatteryMode = () => {
    const next = !lowBatteryMode;
    setLowBatteryMode(next);
    localStorage.setItem("zenfocus_low_battery_adaptive", next.toString());
  };

  const toggleSound = () => {
    const next = !soundEnabled;
    setSoundEnabled(next);
    localStorage.setItem("zenfocus_sound_enabled", next.toString());
  };

  const toggleHaptics = () => {
    const next = !hapticsEnabled;
    setHapticsEnabled(next);
    localStorage.setItem("zenfocus_haptics_enabled", next.toString());
  };

  const toggleAdultBlur = () => {
    const next = !adultBlurEnabled;
    setAdultBlurEnabled(next);
    localStorage.setItem("zenfocus_adult_blur_enabled", next.toString());
  };

  return (
    <div className="space-y-5 pb-24 animate-fade-in">
      {/* 1. Top Toolbar with Back Arrow & Settings Title Banner */}
      <div className="bg-[#1E1E1E] border border-white/5 rounded-2xl p-4 sm:p-5 shadow-lg flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          {onBack && (
            <button
              onClick={onBack}
              className="p-2.5 rounded-xl bg-zinc-900 border border-white/10 hover:border-white/30 text-zinc-200 hover:text-white transition-all cursor-pointer flex items-center justify-center shrink-0 hover:bg-zinc-800"
              title="Back to previous screen"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
          )}
          <div>
            <h2 className="text-base sm:text-lg font-bold text-white flex items-center gap-2">
              <Settings className={`w-5 h-5 ${accent.textClass}`} />
              <span>App Settings & Theme</span>
            </h2>
            <p className="text-xs text-zinc-400 mt-0.5">
              Personalize theme, sound, haptics, and system preferences
            </p>
          </div>
        </div>
      </div>


      {/* 2. Primary Accent Theme Color Compact Card */}
      <div className="bg-[#1E1E1E] border border-white/5 rounded-2xl p-5 shadow-lg space-y-4">
        <div className="flex items-center justify-between p-3 rounded-xl bg-zinc-900/60 border border-white/5">
          <div className="flex items-center gap-3">
            <div
              className="w-8 h-8 rounded-full shrink-0 shadow-md flex items-center justify-center transition-transform"
              style={{
                backgroundColor: accent.hex,
                boxShadow: `0 0 14px ${accent.glowColor}`,
              }}
            >
              <Palette className="w-4 h-4 text-black stroke-[2.5]" />
            </div>
            <div>
              <div className="text-xs font-bold text-white flex items-center gap-2">
                <span>Primary Accent Theme</span>
              </div>
              <div className="text-[11px] text-zinc-400 mt-0.5">
                Current: <span className="font-semibold text-white">{accent.name}</span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <div
              className={`hidden sm:inline-flex px-2.5 py-1 rounded-full text-xs font-bold ${accent.bgLightClass} ${accent.textClass} border ${accent.borderClass}`}
              style={{ boxShadow: `0 0 10px ${accent.glowColor}` }}
            >
              Active: {accent.name}
            </div>
            <button
              onClick={() => setIsThemeModalOpen(true)}
              className="px-3 py-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-xs font-semibold text-white border border-white/10 cursor-pointer transition-all flex items-center gap-1.5"
            >
              <Sparkles className={`w-3.5 h-3.5 ${accent.textClass}`} />
              <span>Change Color</span>
            </button>
          </div>
        </div>
      </div>

      {/* 3. App Language & Preferences */}
      <div className="bg-[#1E1E1E] border border-white/5 rounded-2xl p-5 shadow-lg space-y-4">
        <h3 className="text-sm font-bold text-white flex items-center gap-2 pb-2 border-b border-white/5">
          <Globe className={`w-4 h-4 ${accent.textClass}`} />
          <span>Language & Preferences</span>
        </h3>

        {/* Language Selector */}
        <div className="flex items-center justify-between p-3 rounded-xl bg-zinc-900/60 border border-white/5">
          <div className="flex items-center gap-2.5">
            <span className="text-xl">{currentLanguage.flag}</span>
            <div>
              <div className="text-xs font-bold text-white">App Language</div>
              <div className="text-[11px] text-zinc-400">
                {currentLanguage.nativeName} ({currentLanguage.name})
              </div>
            </div>
          </div>
          <button
            onClick={() => setIsLangOpen(true)}
            className={`px-3 py-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-xs font-semibold text-white border border-white/10 cursor-pointer`}
          >
            Change
          </button>
        </div>

        {/* Sound Effects Toggle */}
        <div className="flex items-center justify-between p-3 rounded-xl bg-zinc-900/60 border border-white/5">
          <div className="flex items-center gap-2.5">
            <Volume2 className={`w-4 h-4 ${accent.textClass}`} />
            <div>
              <div className="text-xs font-bold text-white">Focus Chimes & Sounds</div>
              <div className="text-[11px] text-zinc-400">
                Play subtle ambient feedback when sessions start or end
              </div>
            </div>
          </div>
          <button
            onClick={toggleSound}
            className={`w-11 h-6 rounded-full transition-colors p-1 flex items-center cursor-pointer ${
              soundEnabled ? accent.bgClass : "bg-zinc-700"
            }`}
          >
            <div
              className={`w-4 h-4 rounded-full bg-white shadow-md transition-transform ${
                soundEnabled ? "translate-x-5" : "translate-x-0"
              }`}
            />
          </button>
        </div>

        {/* Haptic Vibration Feedback Toggle */}
        <div className="flex items-center justify-between p-3 rounded-xl bg-zinc-900/60 border border-white/5">
          <div className="flex items-center gap-2.5">
            <Vibrate className={`w-4 h-4 ${accent.textClass}`} />
            <div>
              <div className="text-xs font-bold text-white">Haptic Vibration</div>
              <div className="text-[11px] text-zinc-400">
                Gentle haptic feedback when blocking or switching modes
              </div>
            </div>
          </div>
          <button
            onClick={toggleHaptics}
            className={`w-11 h-6 rounded-full transition-colors p-1 flex items-center cursor-pointer ${
              hapticsEnabled ? accent.bgClass : "bg-zinc-700"
            }`}
          >
            <div
              className={`w-4 h-4 rounded-full bg-white shadow-md transition-transform ${
                hapticsEnabled ? "translate-x-5" : "translate-x-0"
              }`}
            />
          </button>
        </div>
      </div>

      {/* 3.5. App Permissions & Health Compact Row */}
      <div className="bg-[#1E1E1E] border border-white/5 rounded-2xl p-4 shadow-lg flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className={`p-2.5 rounded-xl ${accent.bgLightClass} ${accent.textClass}`}>
            <Activity className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-sm font-bold text-white">App Permissions & Health</h3>
              <span
                className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${
                  [permAccessibility, permUsage, permOverlay, permDeviceAdmin, permNotification].filter(Boolean).length === 5
                    ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/30"
                    : "bg-amber-500/10 text-amber-400 border-amber-500/30"
                }`}
              >
                {[permAccessibility, permUsage, permOverlay, permDeviceAdmin, permNotification].filter(Boolean).length}/5 Granted
              </span>
            </div>
            <p className="text-[11px] text-zinc-400 mt-0.5">
              Live permission status & management
            </p>
          </div>
        </div>

        <button
          onClick={() => setIsPermissionsBottomSheetOpen(true)}
          className={`px-3.5 py-2 rounded-xl ${accent.bgClass} text-black font-extrabold text-xs cursor-pointer shadow-md hover:opacity-90 transition-all shrink-0`}
        >
          Manage Permissions
        </button>
      </div>

      {/* 4. Smart Battery Saver & Unrestricted Execution Card */}
      <div className="bg-[#1E1E1E] border border-white/5 rounded-2xl p-5 shadow-lg space-y-4">
        <div className="flex items-center justify-between border-b border-white/5 pb-3">
          <div className="flex items-center gap-2.5">
            <div className={`p-2 rounded-xl ${accent.bgLightClass} ${accent.textClass}`}>
              <BatteryCharging className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-white flex items-center gap-2">
                <span>Smart Battery Saver & Unrestricted Execution</span>
              </h3>
              <p className="text-[11px] text-zinc-400 mt-0.5">
                Optimize background service for minimal battery impact and 100% reliable background execution
              </p>
            </div>
          </div>
          <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${isUnrestricted ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/30" : "bg-amber-500/10 text-amber-400 border-amber-500/30"}`}>
            {isUnrestricted ? "⚡ Unrestricted Granted" : "⚠️ Battery Optimized"}
          </span>
        </div>

        <div className="space-y-3">
          {/* Battery Optimization Dialog Trigger */}
          <div className="flex items-center justify-between p-3.5 rounded-xl bg-zinc-900/60 border border-white/5">
            <div className="flex items-center gap-2.5">
              <Zap className={`w-4 h-4 ${accent.textClass}`} />
              <div>
                <div className="text-xs font-bold text-white">Unrestricted Background Execution</div>
                <div className="text-[11px] text-zinc-400">
                  Prevents Android OS from killing ZenAccessibilityService in sleep mode
                </div>
              </div>
            </div>
            <button
              onClick={() => setIsBatteryModalOpen(true)}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold ${accent.bgClass} text-black hover:opacity-90 transition-all cursor-pointer shadow-sm`}
            >
              {isUnrestricted ? "Configured" : "Grant Access"}
            </button>
          </div>

          {/* Low Battery Adaptation Toggle */}
          <div className="flex items-center justify-between p-3.5 rounded-xl bg-zinc-900/60 border border-white/5">
            <div className="flex items-center gap-2.5">
              <Battery className="w-4 h-4 text-emerald-400" />
              <div>
                <div className="text-xs font-bold text-white">Low Battery Mode Adaptation (&le; 20%)</div>
                <div className="text-[11px] text-zinc-400">
                  Auto-switch to TYPE_WINDOW_STATE_CHANGED event filter on ACTION_BATTERY_LOW
                </div>
              </div>
            </div>
            <button
              onClick={toggleLowBatteryMode}
              className={`w-11 h-6 rounded-full transition-colors p-1 flex items-center cursor-pointer ${
                lowBatteryMode ? accent.bgClass : "bg-zinc-700"
              }`}
            >
              <div
                className={`w-4 h-4 rounded-full bg-white shadow-md transition-transform ${
                  lowBatteryMode ? "translate-x-5" : "translate-x-0"
                }`}
              />
            </button>
          </div>
        </div>
      </div>

      {/* 4.5. Standalone 100% Offline Web App Exporter Banner */}
      <div className="bg-[#1E1E1E] border border-emerald-500/20 rounded-2xl p-5 shadow-lg flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
            <Globe className="w-5 h-5" />
          </div>
          <div>
            <h4 className="text-xs font-extrabold text-white flex items-center gap-2">
              <span>100% Offline Single-File HTML / Web ZIP</span>
              <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 text-[10px] font-bold border border-emerald-500/30">
                Zero CDNs
              </span>
            </h4>
            <p className="text-[11px] text-zinc-400 mt-0.5">
              Download standalone index.html or ZIP package with style.css & app.js
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <a
            href="/offline.html"
            target="_blank"
            rel="noopener noreferrer"
            className="px-3 py-2 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-zinc-200 text-xs font-bold border border-white/10 transition-all"
          >
            Open HTML
          </a>
          <button
            onClick={handleDownloadWebZipPackage}
            disabled={downloadingWebZip}
            className="px-3.5 py-2 rounded-xl bg-emerald-500 text-black font-extrabold text-xs flex items-center gap-1.5 shadow-md hover:bg-emerald-400 transition-all cursor-pointer disabled:opacity-50"
          >
            {downloadingWebZip ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <Download className="w-4 h-4" />
            )}
            <span>{downloadingWebZip ? "Zipping..." : "Download ZIP"}</span>
          </button>
        </div>
      </div>

      {/* 5. Native Android Studio Code Exporter Banner */}
      {onOpenAndroidExport && (
        <div className="bg-[#1E1E1E] border border-white/5 rounded-2xl p-5 shadow-lg flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div
              className={`w-10 h-10 rounded-xl ${accent.bgLightClass} border ${accent.borderClass} flex items-center justify-center ${accent.textClass}`}
            >
              <Smartphone className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-xs font-extrabold text-white">
                Android Studio Kotlin Project
              </h4>
              <p className="text-[11px] text-zinc-400 mt-0.5">
                Export compiled native Java/Kotlin code & ZIP build for Android
              </p>
            </div>
          </div>

          <button
            onClick={onOpenAndroidExport}
            className={`px-3.5 py-2 rounded-xl ${accent.bgClass} text-black font-extrabold text-xs flex items-center gap-1.5 shadow-md hover:opacity-90 transition-all cursor-pointer shrink-0`}
          >
            <Code2 className="w-4 h-4" />
            <span>Export Code</span>
          </button>
        </div>
      )}

      {/* Primary Accent Theme Selection Pop-up Modal */}
      {isThemeModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm animate-fade-in">
          <div className="bg-[#1E1E1E] border border-white/10 rounded-2xl w-full max-w-sm p-5 shadow-2xl overflow-hidden text-white">
            <div className="flex items-center justify-between pb-3 border-b border-white/10">
              <div className="flex items-center gap-2">
                <Palette className={`w-5 h-5 ${accent.textClass}`} />
                <h3 className="text-base font-bold text-white">Select Primary Accent</h3>
              </div>
              <button
                onClick={() => setIsThemeModalOpen(false)}
                className="text-zinc-400 hover:text-white text-sm px-2 py-1 rounded-lg hover:bg-white/5 cursor-pointer"
              >
                ✕
              </button>
            </div>

            <p className="text-xs text-zinc-400 mt-2.5 mb-1">
              Select a color theme to update the app layout & accents:
            </p>

            <div className="mt-2 max-h-[340px] overflow-y-auto space-y-1.5 pr-1 scrollbar-thin">
              {ACCENTS.map((option) => {
                const isSelected = option.id === accent.id;
                return (
                  <button
                    key={option.id}
                    onClick={() => {
                      setAccentId(option.id);
                      setIsThemeModalOpen(false);
                    }}
                    className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl border text-left transition-all cursor-pointer ${
                      isSelected
                        ? `${option.bgLightClass} ${option.borderFocusClass} ${option.textClass} font-semibold shadow-md`
                        : "bg-zinc-900/50 border-white/5 text-zinc-300 hover:bg-zinc-800 hover:border-white/20"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      {/* Swatch Circle */}
                      <div
                        className="w-6 h-6 rounded-full shrink-0 shadow-md flex items-center justify-center transition-transform"
                        style={{
                          backgroundColor: option.hex,
                          boxShadow: `0 0 10px ${option.glowColor}`,
                        }}
                      >
                        {isSelected && (
                          <Check className="w-3.5 h-3.5 text-black stroke-[3]" />
                        )}
                      </div>

                      <div>
                        <div className="text-sm font-bold text-white">{option.name}</div>
                        <div className="text-[10px] font-mono text-zinc-400">{option.hex}</div>
                      </div>
                    </div>

                    {isSelected && <Check className={`w-4 h-4 ${option.textClass}`} />}
                  </button>
                );
              })}
            </div>

            <button
              onClick={() => setIsThemeModalOpen(false)}
              className="mt-4 w-full py-2.5 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-zinc-300 text-xs font-semibold text-center transition-all cursor-pointer"
            >
              Close
            </button>
          </div>
        </div>
      )}

      {/* Language Selector Modal */}
      {isLangOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fade-in">
          <div className="bg-[#1E1E1E] border border-white/10 rounded-2xl w-full max-w-sm p-5 shadow-2xl overflow-hidden text-white">
            <div className="flex items-center justify-between pb-3 border-b border-white/10">
              <div className="flex items-center gap-2">
                <Globe className={`w-5 h-5 ${accent.textClass}`} />
                <h3 className="text-base font-bold text-white">Select Language</h3>
              </div>
              <button
                onClick={() => setIsLangOpen(false)}
                className="text-zinc-400 hover:text-white text-sm px-2 py-1 rounded-lg hover:bg-white/5 cursor-pointer"
              >
                ✕
              </button>
            </div>

            <div className="mt-3 max-h-[340px] overflow-y-auto space-y-1.5 pr-1 scrollbar-thin">
              {LANGUAGES.map((lang) => {
                const isSelected = lang.code === currentLanguage.code;
                return (
                  <button
                    key={lang.code}
                    onClick={() => {
                      setLanguage(lang.code);
                      setIsLangOpen(false);
                    }}
                    className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl border text-left transition-all cursor-pointer ${
                      isSelected
                        ? `${accent.bgLightClass} ${accent.borderFocusClass} ${accent.textClass} font-semibold`
                        : "bg-zinc-900/50 border-white/5 text-zinc-300 hover:bg-zinc-800 hover:border-white/20"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-lg">{lang.flag}</span>
                      <div>
                        <div className="text-sm font-medium">{lang.nativeName}</div>
                        <div className="text-[11px] text-zinc-400">{lang.name}</div>
                      </div>
                    </div>
                    {isSelected && <Check className={`w-4 h-4 ${accent.textClass}`} />}
                  </button>
                );
              })}
            </div>

            <button
              onClick={() => setIsLangOpen(false)}
              className="mt-4 w-full py-2.5 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-zinc-300 text-xs font-semibold text-center transition-all cursor-pointer"
            >
              Close
            </button>
          </div>
        </div>
      )}

      {/* Battery Optimization Dialog (Material 3 Card Modal) */}
      {isBatteryModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in">
          <div className="bg-[#242424] border border-white/10 rounded-2xl w-full max-w-sm p-6 shadow-2xl overflow-hidden text-white space-y-4">
            <div className="flex items-center gap-3 border-b border-white/10 pb-3">
              <div className={`p-2.5 rounded-xl ${accent.bgLightClass} ${accent.textClass}`}>
                <Zap className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-base font-bold text-white">⚡ Optimize Battery Usage</h3>
                <p className="text-[11px] text-zinc-400">BatteryUtils.java (PowerManager API)</p>
              </div>
            </div>

            <p className="text-xs text-zinc-300 leading-relaxed">
              To ensure ZenFocus uninterrupted blocking during sleep and deep focus modes without being killed by Android background limits, allow ZenFocus to run unrestricted.
            </p>

            <div className="bg-zinc-900/80 p-3 rounded-xl border border-white/5 space-y-1.5 text-[11px]">
              <div className="flex items-center justify-between text-zinc-300">
                <span>PowerManager Exemption:</span>
                <span className="font-mono text-emerald-400 font-bold">ACTION_REQUEST_IGNORE_BATTERY_OPTIMIZATIONS</span>
              </div>
              <div className="flex items-center justify-between text-zinc-300">
                <span>Low Battery Adaptation:</span>
                <span className="font-mono text-zinc-400">TYPE_WINDOW_STATE_CHANGED</span>
              </div>
            </div>

            <div className="flex gap-2 pt-2">
              <button
                onClick={() => {
                  setIsUnrestricted(true);
                  localStorage.setItem("zenfocus_unrestricted_battery", "true");
                  setIsBatteryModalOpen(false);
                }}
                className={`flex-1 py-2.5 rounded-xl ${accent.bgClass} text-black text-xs font-extrabold text-center hover:opacity-90 transition-all cursor-pointer shadow-lg`}
              >
                Allow Unrestricted
              </button>
              <button
                onClick={() => setIsBatteryModalOpen(false)}
                className="px-4 py-2.5 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-zinc-300 text-xs font-semibold text-center transition-all cursor-pointer"
              >
                Keep Standard
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Pop-up Bottom Sheet Permission Modal */}
      {isPermissionsBottomSheetOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4 animate-fade-in">
          <div className="bg-[#1E1E1E] border-t sm:border border-white/10 rounded-t-3xl sm:rounded-2xl w-full max-w-lg p-5 space-y-4 shadow-2xl max-h-[90vh] overflow-y-auto animate-slide-up">
            {/* Handle bar for mobile touch */}
            <div className="w-12 h-1 bg-zinc-700 rounded-full mx-auto sm:hidden" />

            {/* Modal Header */}
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <div className="flex items-center gap-3">
                <div className={`p-2.5 rounded-xl ${accent.bgLightClass} ${accent.textClass}`}>
                  <Activity className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-extrabold text-white">App Permissions & Health</h3>
                  <p className="text-xs text-zinc-400 mt-0.5">System Permission Settings</p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={checkAllPermissions}
                  disabled={isSyncingPerms}
                  title="Refresh Permissions"
                  className="p-2 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-zinc-300 border border-white/10 transition-all cursor-pointer"
                >
                  <RefreshCw className={`w-4 h-4 ${isSyncingPerms ? "animate-spin text-amber-400" : ""}`} />
                </button>
                <button
                  onClick={() => setIsPermissionsBottomSheetOpen(false)}
                  className="p-2 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-zinc-400 hover:text-white border border-white/10 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* 5 Permission Items */}
            <div className="space-y-3">
              {/* Item 1: Accessibility Service */}
              <div className="p-3.5 rounded-2xl bg-zinc-900/80 border border-white/5 space-y-2.5">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-start gap-3">
                    <div className="p-2 rounded-xl bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 shrink-0 mt-0.5">
                      <Shield className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="text-xs font-extrabold text-white">Accessibility Service</h4>
                      <p className="text-[11px] text-zinc-400 mt-0.5">
                        Blocks YouTube Shorts, Reels & adult ads in real-time
                      </p>
                      <p className="text-[10px] text-zinc-500 font-medium mt-1">
                        System Permission Settings
                      </p>
                    </div>
                  </div>

                  <span
                    className={`text-[10px] font-extrabold px-2.5 py-1 rounded-full border shrink-0 ${
                      permAccessibility
                        ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/30"
                        : "bg-amber-500/10 text-amber-400 border-amber-500/30"
                    }`}
                  >
                    {permAccessibility ? "✓ Granted / Active" : "Disabled / Action Required"}
                  </span>
                </div>

                <div className="flex justify-end pt-1">
                  <button
                    onClick={() => {
                      const next = !permAccessibility;
                      localStorage.setItem("zenfocus_perm_accessibility", next.toString());
                      checkAllPermissions();
                    }}
                    className={
                      permAccessibility
                        ? "px-3.5 py-1.5 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-zinc-300 font-semibold text-xs border border-white/10 cursor-pointer transition-all"
                        : "px-3.5 py-1.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-black font-extrabold text-xs shadow-md cursor-pointer transition-all"
                    }
                  >
                    {permAccessibility ? "Manage in Settings" : "Enable Permission"}
                  </button>
                </div>
              </div>

              {/* Item 2: Usage Access Permission */}
              <div className="p-3.5 rounded-2xl bg-zinc-900/80 border border-white/5 space-y-2.5">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-start gap-3">
                    <div className="p-2 rounded-xl bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 shrink-0 mt-0.5">
                      <Activity className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="text-xs font-extrabold text-white">Usage Access Permission</h4>
                      <p className="text-[11px] text-zinc-400 mt-0.5">
                        Calculates accurate app screen time & daily usage caps
                      </p>
                      <p className="text-[10px] text-zinc-500 font-medium mt-1">
                        System Permission Settings
                      </p>
                    </div>
                  </div>

                  <span
                    className={`text-[10px] font-extrabold px-2.5 py-1 rounded-full border shrink-0 ${
                      permUsage
                        ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/30"
                        : "bg-amber-500/10 text-amber-400 border-amber-500/30"
                    }`}
                  >
                    {permUsage ? "✓ Granted / Active" : "Disabled / Action Required"}
                  </span>
                </div>

                <div className="flex justify-end pt-1">
                  <button
                    onClick={() => {
                      const next = !permUsage;
                      localStorage.setItem("zenfocus_perm_usage", next.toString());
                      checkAllPermissions();
                    }}
                    className={
                      permUsage
                        ? "px-3.5 py-1.5 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-zinc-300 font-semibold text-xs border border-white/10 cursor-pointer transition-all"
                        : "px-3.5 py-1.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-black font-extrabold text-xs shadow-md cursor-pointer transition-all"
                    }
                  >
                    {permUsage ? "Manage in Settings" : "Enable Permission"}
                  </button>
                </div>
              </div>

              {/* Item 3: Display Over Other Apps (Overlay) */}
              <div className="p-3.5 rounded-2xl bg-zinc-900/80 border border-white/5 space-y-2.5">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-start gap-3">
                    <div className="p-2 rounded-xl bg-purple-500/10 text-purple-400 border border-purple-500/20 shrink-0 mt-0.5">
                      <Layers className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="text-xs font-extrabold text-white">Display Over Other Apps (Overlay)</h4>
                      <p className="text-[11px] text-zinc-400 mt-0.5">
                        Displays floating focus timer shield & block overlays
                      </p>
                      <p className="text-[10px] text-zinc-500 font-medium mt-1">
                        System Permission Settings
                      </p>
                    </div>
                  </div>

                  <span
                    className={`text-[10px] font-extrabold px-2.5 py-1 rounded-full border shrink-0 ${
                      permOverlay
                        ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/30"
                        : "bg-amber-500/10 text-amber-400 border-amber-500/30"
                    }`}
                  >
                    {permOverlay ? "✓ Granted / Active" : "Disabled / Action Required"}
                  </span>
                </div>

                <div className="flex justify-end pt-1">
                  <button
                    onClick={() => {
                      const next = !permOverlay;
                      localStorage.setItem("zenfocus_perm_overlay", next.toString());
                      checkAllPermissions();
                    }}
                    className={
                      permOverlay
                        ? "px-3.5 py-1.5 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-zinc-300 font-semibold text-xs border border-white/10 cursor-pointer transition-all"
                        : "px-3.5 py-1.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-black font-extrabold text-xs shadow-md cursor-pointer transition-all"
                    }
                  >
                    {permOverlay ? "Manage in Settings" : "Enable Permission"}
                  </button>
                </div>
              </div>

              {/* Item 4: Device Admin Permission */}
              <div className="p-3.5 rounded-2xl bg-zinc-900/80 border border-white/5 space-y-2.5">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-start gap-3">
                    <div className="p-2 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 shrink-0 mt-0.5">
                      <ShieldAlert className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="text-xs font-extrabold text-white">Device Admin Permission</h4>
                      <p className="text-[11px] text-zinc-400 mt-0.5">
                        Prevents force-stopping or bypassing active focus blocks
                      </p>
                      <p className="text-[10px] text-zinc-500 font-medium mt-1">
                        System Permission Settings
                      </p>
                    </div>
                  </div>

                  <span
                    className={`text-[10px] font-extrabold px-2.5 py-1 rounded-full border shrink-0 ${
                      permDeviceAdmin
                        ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/30"
                        : "bg-amber-500/10 text-amber-400 border-amber-500/30"
                    }`}
                  >
                    {permDeviceAdmin ? "✓ Granted / Active" : "Disabled / Action Required"}
                  </span>
                </div>

                <div className="flex justify-end pt-1">
                  <button
                    onClick={() => {
                      const next = !permDeviceAdmin;
                      localStorage.setItem("zenfocus_device_admin_active", next.toString());
                      checkAllPermissions();
                    }}
                    className={
                      permDeviceAdmin
                        ? "px-3.5 py-1.5 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-zinc-300 font-semibold text-xs border border-white/10 cursor-pointer transition-all"
                        : "px-3.5 py-1.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-black font-extrabold text-xs shadow-md cursor-pointer transition-all"
                    }
                  >
                    {permDeviceAdmin ? "Manage in Settings" : "Enable Permission"}
                  </button>
                </div>
              </div>

              {/* Item 5: Notification Permission */}
              <div className="p-3.5 rounded-2xl bg-zinc-900/80 border border-white/5 space-y-2.5">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-start gap-3">
                    <div className="p-2 rounded-xl bg-amber-500/10 text-amber-400 border border-amber-500/20 shrink-0 mt-0.5">
                      <Bell className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="text-xs font-extrabold text-white">Notification Permission</h4>
                      <p className="text-[11px] text-zinc-400 mt-0.5">
                        Delivers screen time warnings & mindful break reminders
                      </p>
                      <p className="text-[10px] text-zinc-500 font-medium mt-1">
                        System Permission Settings
                      </p>
                    </div>
                  </div>

                  <span
                    className={`text-[10px] font-extrabold px-2.5 py-1 rounded-full border shrink-0 ${
                      permNotification
                        ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/30"
                        : "bg-amber-500/10 text-amber-400 border-amber-500/30"
                    }`}
                  >
                    {permNotification ? "✓ Granted / Active" : "Disabled / Action Required"}
                  </span>
                </div>

                <div className="flex justify-end pt-1">
                  <button
                    onClick={() => {
                      if (typeof Notification !== "undefined") {
                        Notification.requestPermission().then(() => checkAllPermissions());
                      } else {
                        checkAllPermissions();
                      }
                    }}
                    className={
                      permNotification
                        ? "px-3.5 py-1.5 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-zinc-300 font-semibold text-xs border border-white/10 cursor-pointer transition-all"
                        : "px-3.5 py-1.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-black font-extrabold text-xs shadow-md cursor-pointer transition-all"
                    }
                  >
                    {permNotification ? "Manage in Settings" : "Enable Permission"}
                  </button>
                </div>
              </div>
            </div>

            {/* Close / Done Button */}
            <div className="pt-2">
              <button
                onClick={() => setIsPermissionsBottomSheetOpen(false)}
                className="w-full py-3 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-zinc-200 font-extrabold text-xs cursor-pointer border border-white/10 shadow-lg transition-all"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
