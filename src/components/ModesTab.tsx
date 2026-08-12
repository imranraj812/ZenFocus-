import React, { useState, useEffect } from "react";
import {
  BookOpen,
  Compass,
  Moon,
  Lock,
  Check,
  Clock,
  GraduationCap,
  Baby,
  ShieldCheck,
  KeyRound,
  Calculator,
  ShieldAlert,
  Sparkles,
  Plus,
  X,
  Eye,
  EyeOff,
} from "lucide-react";
import { useLocale } from "../i18n/LocaleContext";
import { useTheme } from "../theme/ThemeContext";

export const ModesTab: React.FC = () => {
  const { t } = useLocale();
  const { accent } = useTheme();

  // Kids Protection Mode state
  const [kidsModeActive, setKidsModeActive] = useState<boolean>(() => {
    return localStorage.getItem("zenfocus_kids_active") === "true";
  });
  const [kidsPreset, setKidsPreset] = useState<string>(() => {
    return localStorage.getItem("zenfocus_kids_preset") || "30m";
  });
  const [kidsCustomMins, setKidsCustomMins] = useState<number>(() => {
    const saved = localStorage.getItem("zenfocus_kids_custom_mins");
    return saved ? parseInt(saved, 10) : 45;
  });
  const [kidsProtectionType, setKidsProtectionType] = useState<"pin" | "math">(
    () => {
      const saved = localStorage.getItem("zenfocus_kids_protection_type");
      return saved === "math" ? "math" : "pin";
    }
  );
  const [parentPin, setParentPin] = useState<string>(() => {
    return localStorage.getItem("zenfocus_parent_pin") || "1234";
  });
  const [kidsAdShieldActive, setKidsAdShieldActive] = useState<boolean>(() => {
    const saved = localStorage.getItem("zenfocus_kids_ad_shield");
    return saved !== null ? saved === "true" : true;
  });
  const [kidsYtEduActive, setKidsYtEduActive] = useState<boolean>(() => {
    const saved = localStorage.getItem("zenfocus_kids_yt_edu");
    return saved !== null ? saved === "true" : true;
  });

  // Parent PIN / Math Challenge Modal State
  const [showParentModal, setShowParentModal] = useState<boolean>(false);
  const [enteredPin, setEnteredPin] = useState<string>("");
  const [mathNum1, setMathNum1] = useState<number>(14);
  const [mathNum2, setMathNum2] = useState<number>(19);
  const [userMathAnswer, setUserMathAnswer] = useState<string>("");
  const [challengeError, setChallengeError] = useState<string>("");

  // Custom Whitelisted App addition & Parent PIN visibility states
  const [isAddingApp, setIsAddingApp] = useState<boolean>(false);
  const [newAppName, setNewAppName] = useState<string>("");
  const [showParentPinCode, setShowParentPinCode] = useState<boolean>(false);

  useEffect(() => {
    localStorage.setItem("zenfocus_kids_active", kidsModeActive.toString());
  }, [kidsModeActive]);

  useEffect(() => {
    localStorage.setItem("zenfocus_kids_preset", kidsPreset);
  }, [kidsPreset]);

  useEffect(() => {
    localStorage.setItem("zenfocus_kids_custom_mins", kidsCustomMins.toString());
  }, [kidsCustomMins]);

  useEffect(() => {
    localStorage.setItem("zenfocus_kids_protection_type", kidsProtectionType);
  }, [kidsProtectionType]);

  useEffect(() => {
    localStorage.setItem("zenfocus_parent_pin", parentPin);
  }, [parentPin]);

  useEffect(() => {
    localStorage.setItem("zenfocus_kids_ad_shield", kidsAdShieldActive.toString());
  }, [kidsAdShieldActive]);

  useEffect(() => {
    localStorage.setItem("zenfocus_kids_yt_edu", kidsYtEduActive.toString());
  }, [kidsYtEduActive]);

  const generateNewMathProblem = () => {
    const n1 = Math.floor(Math.random() * 20) + 10;
    const n2 = Math.floor(Math.random() * 20) + 5;
    setMathNum1(n1);
    setMathNum2(n2);
    setUserMathAnswer("");
    setChallengeError("");
  };

  const handleStartKidsMode = () => {
    setKidsModeActive(true);
  };

  const handleRequestEndKidsMode = () => {
    setEnteredPin("");
    generateNewMathProblem();
    setChallengeError("");
    setShowParentModal(true);
  };

  const handleVerifyParentChallenge = () => {
    if (kidsProtectionType === "pin") {
      if (enteredPin === parentPin) {
        setKidsModeActive(false);
        setShowParentModal(false);
        setChallengeError("");
      } else {
        setChallengeError("Incorrect Parent PIN. Try again.");
      }
    } else {
      const expected = mathNum1 + mathNum2;
      if (parseInt(userMathAnswer, 10) === expected) {
        setKidsModeActive(false);
        setShowParentModal(false);
        setChallengeError("");
      } else {
        setChallengeError(`Incorrect answer. ${mathNum1} + ${mathNum2} = ${expected}`);
      }
    }
  };

  // Study Mode state
  const [pomodoroDuration, setPomodoroDuration] = useState<string>(() => {
    return localStorage.getItem("zenfocus_pomodoro_dur") || "25m";
  });
  const [customFocusMins, setCustomFocusMins] = useState<number>(() => {
    const saved = localStorage.getItem("zenfocus_custom_focus_mins");
    return saved ? parseInt(saved, 10) : 35;
  });

  const [breakDuration, setBreakDuration] = useState<string>(() => {
    return localStorage.getItem("zenfocus_break_dur") || "5m";
  });
  const [customBreakMins, setCustomBreakMins] = useState<number>(() => {
    const saved = localStorage.getItem("zenfocus_custom_break_mins");
    return saved ? parseInt(saved, 10) : 12;
  });

  const [studyYtEduActive, setStudyYtEduActive] = useState<boolean>(() => {
    const saved = localStorage.getItem("zenfocus_study_yt_edu");
    return saved !== null ? saved === "true" : true;
  });

  const [studySessionActive, setStudySessionActive] = useState<boolean>(() => {
    const saved = localStorage.getItem("zenfocus_study_active");
    return saved !== null ? saved === "true" : false;
  });

  // Deep Work state
  const [deepWorkDuration, setDeepWorkDuration] = useState<string>(() => {
    return localStorage.getItem("zenfocus_deepwork_dur") || "1h";
  });
  const [customDeepWorkMins, setCustomDeepWorkMins] = useState<number>(() => {
    const saved = localStorage.getItem("zenfocus_custom_deepwork_mins");
    return saved ? parseInt(saved, 10) : 90;
  });

  const [deepWorkYtEduActive, setDeepWorkYtEduActive] = useState<boolean>(() => {
    const saved = localStorage.getItem("zenfocus_deepwork_yt_edu");
    return saved !== null ? saved === "true" : true;
  });

  const [whitelistedApps, setWhitelistedApps] = useState<Record<string, boolean>>(() => {
    const saved = localStorage.getItem("zenfocus_whitelisted_apps");
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { /* ignore */ }
    }
    return { Notion: true, Spotify: true, Calendar: true, Mail: true };
  });

  // Bedtime Detox state
  const [startTime, setStartTime] = useState<string>(() => {
    return localStorage.getItem("zenfocus_bedtime_start") || "22:30";
  });
  const [endTime, setEndTime] = useState<string>(() => {
    return localStorage.getItem("zenfocus_bedtime_end") || "07:00";
  });
  const [selectedDays, setSelectedDays] = useState<string[]>(["S", "M", "T", "W", "T", "F", "S"]);
  const [showTimePicker, setShowTimePicker] = useState<"start" | "end" | null>(null);

  // Keep Me Out state
  const [keepMeOutHours, setKeepMeOutHours] = useState<number>(() => {
    const saved = localStorage.getItem("zenfocus_keepmeout_hours");
    return saved ? parseInt(saved, 10) : 2;
  });
  const [isHardLocked, setIsHardLocked] = useState<boolean>(() => {
    const saved = localStorage.getItem("zenfocus_hard_locked");
    return saved !== null ? saved === "true" : false;
  });

  // Save changes to localStorage
  React.useEffect(() => {
    localStorage.setItem("zenfocus_pomodoro_dur", pomodoroDuration);
  }, [pomodoroDuration]);

  React.useEffect(() => {
    localStorage.setItem("zenfocus_custom_focus_mins", customFocusMins.toString());
  }, [customFocusMins]);

  React.useEffect(() => {
    localStorage.setItem("zenfocus_break_dur", breakDuration);
  }, [breakDuration]);

  React.useEffect(() => {
    localStorage.setItem("zenfocus_custom_break_mins", customBreakMins.toString());
  }, [customBreakMins]);

  React.useEffect(() => {
    localStorage.setItem("zenfocus_study_yt_edu", studyYtEduActive.toString());
  }, [studyYtEduActive]);

  React.useEffect(() => {
    localStorage.setItem("zenfocus_study_active", studySessionActive.toString());
  }, [studySessionActive]);

  React.useEffect(() => {
    localStorage.setItem("zenfocus_deepwork_dur", deepWorkDuration);
  }, [deepWorkDuration]);

  React.useEffect(() => {
    localStorage.setItem("zenfocus_custom_deepwork_mins", customDeepWorkMins.toString());
  }, [customDeepWorkMins]);

  React.useEffect(() => {
    localStorage.setItem("zenfocus_deepwork_yt_edu", deepWorkYtEduActive.toString());
  }, [deepWorkYtEduActive]);

  React.useEffect(() => {
    localStorage.setItem("zenfocus_whitelisted_apps", JSON.stringify(whitelistedApps));
  }, [whitelistedApps]);

  React.useEffect(() => {
    localStorage.setItem("zenfocus_bedtime_start", startTime);
  }, [startTime]);

  React.useEffect(() => {
    localStorage.setItem("zenfocus_bedtime_end", endTime);
  }, [endTime]);

  React.useEffect(() => {
    localStorage.setItem("zenfocus_keepmeout_hours", keepMeOutHours.toString());
  }, [keepMeOutHours]);

  React.useEffect(() => {
    localStorage.setItem("zenfocus_hard_locked", isHardLocked.toString());
  }, [isHardLocked]);

  const toggleDay = (dayIndex: number, dayChar: string) => {
    const id = `${dayChar}-${dayIndex}`;
    if (selectedDays.includes(id)) {
      setSelectedDays(selectedDays.filter((d) => d !== id));
    } else {
      setSelectedDays([...selectedDays, id]);
    }
  };

  const dayLabels = ["S", "M", "T", "W", "T", "F", "S"];

  // Effective Focus & Break Strings
  const activeFocusDisplay = pomodoroDuration === "Custom" ? `${customFocusMins}m` : pomodoroDuration;
  const activeBreakDisplay = breakDuration === "Custom" ? `${customBreakMins}m` : breakDuration;
  const activeDeepWorkDisplay = deepWorkDuration === "Custom" ? `${customDeepWorkMins}m` : deepWorkDuration;

  return (
    <div className="space-y-4 pb-24 animate-fade-in">
      {/* Active Session Indicator (when Study Mode active) */}
      {studySessionActive && (
        <div className={`bg-[#1E1E1E] border ${accent.borderClass} rounded-2xl p-3 flex items-center justify-between shadow-lg`}>
          <div className="flex items-center gap-2.5">
            <div className="w-2.5 h-2.5 rounded-full animate-pulse" style={{ backgroundColor: accent.hex }} />
            <div className="flex flex-col">
              <span className="text-xs font-bold text-white">
                Study Mode • {activeFocusDisplay} Focus / {activeBreakDisplay} Break
              </span>
              {studyYtEduActive && (
                <span className="text-[10px] text-emerald-400 font-medium flex items-center gap-1 mt-0.5">
                  <GraduationCap className="w-3 h-3" /> Educational YouTube Allowed (Shorts Blocked)
                </span>
              )}
            </div>
          </div>
          <button
            onClick={() => setStudySessionActive(false)}
            className="text-[11px] font-semibold text-zinc-400 hover:text-white px-2.5 py-1 rounded-xl bg-zinc-800 cursor-pointer transition-colors"
          >
            End
          </button>
        </div>
      )}

      {/* 1. STUDY MODE CARD */}
      <div className="bg-[#1E1E1E] border border-white/5 rounded-2xl p-4 shadow-lg space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className={`w-8 h-8 rounded-xl ${accent.bgLightClass} flex items-center justify-center ${accent.textClass}`}>
              <BookOpen className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-white">{t.study_mode_title}</h3>
              <p className="text-[11px] text-zinc-400">Pomodoro focus loops & lecture YouTube mode</p>
            </div>
          </div>
        </div>

        {/* Pomodoro Duration Selector with Custom Input */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <label className="text-xs font-semibold text-zinc-300">{t.pomodoro_duration}</label>
            {pomodoroDuration === "Custom" && (
              <span className="text-[11px] font-bold text-amber-400">{customFocusMins} Mins</span>
            )}
          </div>
          <div className="grid grid-cols-4 gap-2">
            {["25m", "45m", "60m", "Custom"].map((dur) => (
              <button
                key={dur}
                onClick={() => setPomodoroDuration(dur)}
                className={`py-2 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                  pomodoroDuration === dur
                    ? `${accent.bgLightClass} ${accent.borderFocusClass} ${accent.textClass}`
                    : "bg-zinc-900/60 border-white/5 text-zinc-400 hover:bg-zinc-800"
                }`}
              >
                {dur}
              </button>
            ))}
          </div>

          {/* Custom Focus Minutes Numeric Input */}
          {pomodoroDuration === "Custom" && (
            <div className="p-3 rounded-xl bg-zinc-950 border border-amber-500/30 space-y-1.5 animate-fade-in">
              <label className="text-[11px] font-bold text-amber-300 flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5" /> Set Custom Focus Duration (Minutes)
              </label>
              <div className="flex items-center gap-2">
                <input
                  type="number"
                  min={1}
                  max={300}
                  value={customFocusMins}
                  onChange={(e) => setCustomFocusMins(Math.max(1, parseInt(e.target.value) || 1))}
                  className="flex-1 bg-zinc-900 border border-white/10 rounded-xl px-3 py-1.5 text-xs font-bold text-white font-mono focus:outline-none focus:border-amber-500"
                />
                <span className="text-xs font-bold text-zinc-400">mins</span>
              </div>
            </div>
          )}
        </div>

        {/* Break Duration Selector with Custom Input */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <label className="text-xs font-semibold text-zinc-300">{t.break_duration}</label>
            {breakDuration === "Custom" && (
              <span className="text-[11px] font-bold text-amber-400">{customBreakMins} Mins</span>
            )}
          </div>
          <div className="grid grid-cols-3 gap-2">
            {["5m", "10m", "Custom"].map((dur) => (
              <button
                key={dur}
                onClick={() => setBreakDuration(dur)}
                className={`py-2 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                  breakDuration === dur
                    ? `${accent.bgLightClass} ${accent.borderFocusClass} ${accent.textClass}`
                    : "bg-zinc-900/60 border-white/5 text-zinc-400 hover:bg-zinc-800"
                }`}
              >
                {dur}
              </button>
            ))}
          </div>

          {/* Custom Break Minutes Input */}
          {breakDuration === "Custom" && (
            <div className="p-3 rounded-xl bg-zinc-950 border border-amber-500/30 space-y-1.5 animate-fade-in">
              <label className="text-[11px] font-bold text-amber-300 flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5" /> Set Custom Break Duration (Minutes)
              </label>
              <div className="flex items-center gap-2">
                <input
                  type="number"
                  min={1}
                  max={120}
                  value={customBreakMins}
                  onChange={(e) => setCustomBreakMins(Math.max(1, parseInt(e.target.value) || 1))}
                  className="flex-1 bg-zinc-900 border border-white/10 rounded-xl px-3 py-1.5 text-xs font-bold text-white font-mono focus:outline-none focus:border-amber-500"
                />
                <span className="text-xs font-bold text-zinc-400">mins</span>
              </div>
            </div>
          )}
        </div>

        {/* YouTube Educational Mode Toggle */}
        <div className="p-3 rounded-xl bg-zinc-900/80 border border-emerald-500/20 space-y-2">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-emerald-500/10 flex items-center justify-center text-emerald-400">
                <GraduationCap className="w-4 h-4" />
              </div>
              <div>
                <span className="text-xs font-bold text-white block">Educational YouTube Mode</span>
                <span className="text-[10px] text-emerald-400 font-medium">Lectures Allowed • Shorts Blocked</span>
              </div>
            </div>
            <button
              onClick={() => setStudyYtEduActive(!studyYtEduActive)}
              className={`w-12 h-6 rounded-full transition-colors p-1 flex items-center cursor-pointer ${
                studyYtEduActive ? "bg-emerald-500 justify-end" : "bg-zinc-700 justify-start"
              }`}
            >
              <div className="w-4 h-4 rounded-full bg-white shadow-md" />
            </button>
          </div>
          <p className="text-[11px] text-zinc-400 leading-relaxed pl-9">
            Allows watching full YouTube video lectures & tutorials while strictly blocking YouTube Shorts, Home Feed recommendations, and Reels.
          </p>
        </div>

        <button
          onClick={() => setStudySessionActive(true)}
          className={`w-full py-3 rounded-xl ${accent.bgClass} text-black font-extrabold text-xs transition-all shadow-md hover:opacity-90 cursor-pointer`}
          style={{ boxShadow: `0 4px 16px ${accent.glowColor}` }}
        >
          {t.start_session} ({activeFocusDisplay} Focus)
        </button>
      </div>

      {/* 2. DEEP WORK MODE CARD */}
      <div className="bg-[#1E1E1E] border border-white/5 rounded-2xl p-4 shadow-lg space-y-4">
        <div className="flex items-center gap-2.5">
          <div className={`w-8 h-8 rounded-xl ${accent.bgLightClass} flex items-center justify-center ${accent.textClass}`}>
            <Compass className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-white">{t.deep_work_title}</h3>
            <p className="text-[11px] text-zinc-400">Hard-lock non-essential apps for uninterrupted flow</p>
          </div>
        </div>

        {/* Duration Selectors with Custom Option */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <label className="text-xs font-semibold text-zinc-300">{t.duration}</label>
            {deepWorkDuration === "Custom" && (
              <span className="text-[11px] font-bold text-amber-400">{customDeepWorkMins} Mins</span>
            )}
          </div>
          <div className="grid grid-cols-5 gap-1.5">
            {["1h", "1.5h", "2h", "3h", "Custom"].map((dur) => (
              <button
                key={dur}
                onClick={() => setDeepWorkDuration(dur)}
                className={`py-2 rounded-xl text-xs font-semibold border transition-all cursor-pointer text-center ${
                  deepWorkDuration === dur
                    ? `${accent.bgLightClass} ${accent.borderFocusClass} ${accent.textClass}`
                    : "bg-zinc-900/60 border-white/5 text-zinc-400 hover:bg-zinc-800"
                }`}
              >
                {dur}
              </button>
            ))}
          </div>

          {/* Custom Deep Work Minutes Input */}
          {deepWorkDuration === "Custom" && (
            <div className="p-3 rounded-xl bg-zinc-950 border border-amber-500/30 space-y-1.5 animate-fade-in">
              <label className="text-[11px] font-bold text-amber-300 flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5" /> Set Custom Deep Work Duration (Minutes)
              </label>
              <div className="flex items-center gap-2">
                <input
                  type="number"
                  min={1}
                  max={600}
                  value={customDeepWorkMins}
                  onChange={(e) => setCustomDeepWorkMins(Math.max(1, parseInt(e.target.value) || 1))}
                  className="flex-1 bg-zinc-900 border border-white/10 rounded-xl px-3 py-1.5 text-xs font-bold text-white font-mono focus:outline-none focus:border-amber-500"
                />
                <span className="text-xs font-bold text-zinc-400">mins</span>
              </div>
            </div>
          )}
        </div>

        {/* YouTube Educational Mode in Deep Work */}
        <div className="p-3 rounded-xl bg-zinc-900/80 border border-emerald-500/20 space-y-2">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-emerald-500/10 flex items-center justify-center text-emerald-400">
                <GraduationCap className="w-4 h-4" />
              </div>
              <div>
                <span className="text-xs font-bold text-white block">Educational YouTube Mode</span>
                <span className="text-[10px] text-emerald-400 font-medium">Lectures Allowed • Feed Blocked</span>
              </div>
            </div>
            <button
              onClick={() => setDeepWorkYtEduActive(!deepWorkYtEduActive)}
              className={`w-12 h-6 rounded-full transition-colors p-1 flex items-center cursor-pointer ${
                deepWorkYtEduActive ? "bg-emerald-500 justify-end" : "bg-zinc-700 justify-start"
              }`}
            >
              <div className="w-4 h-4 rounded-full bg-white shadow-md" />
            </button>
          </div>
          <p className="text-[11px] text-zinc-400 leading-relaxed pl-9">
            When enabled, permits standard video lectures while blocking YouTube Shorts, Home recommendations, and Reels during Deep Work.
          </p>
        </div>

        {/* Whitelisted App Badges */}
        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-zinc-300">{t.whitelisted_apps}</label>
          <div className="flex flex-wrap items-center gap-2">
            {Object.keys(whitelistedApps).map((app) => {
              const active = whitelistedApps[app];
              return (
                <button
                  key={app}
                  onClick={() =>
                    setWhitelistedApps({ ...whitelistedApps, [app]: !whitelistedApps[app] })
                  }
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all cursor-pointer ${
                    active
                      ? `${accent.bgLightClass} ${accent.borderClass} ${accent.textClass}`
                      : "bg-zinc-900/40 border-white/5 text-zinc-500 line-through"
                  }`}
                >
                  {app}
                </button>
              );
            })}

            {/* + Add App Pill / Inline Form */}
            {isAddingApp ? (
              <div className="flex items-center gap-1.5 bg-zinc-900 border border-emerald-500/40 rounded-lg px-2.5 py-1 animate-fade-in">
                <input
                  type="text"
                  value={newAppName}
                  onChange={(e) => setNewAppName(e.target.value)}
                  placeholder="App Name..."
                  className="w-24 bg-transparent text-xs text-white focus:outline-none"
                  autoFocus
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && newAppName.trim()) {
                      const name = newAppName.trim();
                      setWhitelistedApps({ ...whitelistedApps, [name]: true });
                      setNewAppName("");
                      setIsAddingApp(false);
                    } else if (e.key === "Escape") {
                      setIsAddingApp(false);
                    }
                  }}
                />
                <button
                  type="button"
                  onClick={() => {
                    if (newAppName.trim()) {
                      const name = newAppName.trim();
                      setWhitelistedApps({ ...whitelistedApps, [name]: true });
                      setNewAppName("");
                      setIsAddingApp(false);
                    }
                  }}
                  className="px-2 py-0.5 rounded bg-emerald-500 text-black text-[10px] font-bold hover:bg-emerald-400 cursor-pointer"
                >
                  Add
                </button>
                <button
                  type="button"
                  onClick={() => setIsAddingApp(false)}
                  className="p-0.5 text-zinc-400 hover:text-white cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setIsAddingApp(true)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold border border-dashed border-emerald-500/40 ${accent.textClass} hover:bg-emerald-500/10 transition-all flex items-center gap-1 cursor-pointer`}
                title="Add Custom Whitelisted App"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add App</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* 3. KIDS PROTECTION MODE CARD */}
      <div className="bg-[#1E1E1E] border border-white/5 rounded-2xl p-4 shadow-lg space-y-4">
        {/* Active Banner */}
        {kidsModeActive && (
          <div className="p-3 rounded-xl bg-purple-500/15 border border-purple-500/30 flex items-center justify-between animate-fade-in">
            <div className="flex items-center gap-2.5">
              <div className="w-2.5 h-2.5 rounded-full bg-purple-400 animate-ping" />
              <div>
                <span className="text-xs font-bold text-purple-200 block">
                  Kids Protection Active • {kidsPreset === "Custom" ? `${kidsCustomMins}m` : kidsPreset}
                </span>
                <span className="text-[10px] text-purple-300 font-medium">
                  Parental PIN Protection • Ad Shield Active
                </span>
              </div>
            </div>
            <button
              onClick={handleRequestEndKidsMode}
              className="text-xs font-bold px-3 py-1.5 rounded-xl bg-purple-500/30 text-purple-200 hover:bg-purple-500/50 cursor-pointer border border-purple-500/40 transition-all"
            >
              Stop (PIN)
            </button>
          </div>
        )}

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-purple-500/10 flex items-center justify-center text-purple-400">
              <Baby className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-white">Kids Protection Mode</h3>
              <p className="text-[11px] text-zinc-400">Parental PIN, Casino Ad Shield & Edu YouTube</p>
            </div>
          </div>
          <span className="text-xs font-bold text-purple-400 border border-purple-500/30 px-2 py-0.5 rounded-full bg-purple-500/10">
            Child Safe
          </span>
        </div>

        {/* Quick Presets & Custom Duration */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <label className="text-xs font-semibold text-zinc-300">Set Duration</label>
            {kidsPreset === "Custom" && (
              <span className="text-[11px] font-bold text-purple-400">{kidsCustomMins} Mins</span>
            )}
          </div>
          <div className="grid grid-cols-4 gap-2">
            {["15m", "30m", "45m", "Custom"].map((preset) => (
              <button
                key={preset}
                onClick={() => setKidsPreset(preset)}
                className={`py-2 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                  kidsPreset === preset
                    ? "bg-purple-500/20 border-purple-500/50 text-purple-300 font-bold"
                    : "bg-zinc-900/60 border-white/5 text-zinc-400 hover:bg-zinc-800"
                }`}
              >
                {preset}
              </button>
            ))}
          </div>

          {/* Custom Duration Field */}
          {kidsPreset === "Custom" && (
            <div className="p-3 rounded-xl bg-zinc-950 border border-purple-500/30 space-y-1.5 animate-fade-in">
              <label className="text-[11px] font-bold text-purple-300 flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5" /> Custom Minutes Duration
              </label>
              <div className="flex items-center gap-2">
                <input
                  type="number"
                  min={1}
                  max={360}
                  value={kidsCustomMins}
                  onChange={(e) => setKidsCustomMins(Math.max(1, parseInt(e.target.value) || 1))}
                  className="flex-1 bg-zinc-900 border border-white/10 rounded-xl px-3 py-1.5 text-xs font-bold text-white font-mono focus:outline-none focus:border-purple-500"
                />
                <span className="text-xs font-bold text-zinc-400">mins</span>
              </div>
            </div>
          )}
        </div>

        {/* Parental Protection Type Chooser */}
        <div className="space-y-2">
          <label className="text-xs font-semibold text-zinc-300">Parental Exit Verification</label>
          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={() => setKidsProtectionType("pin")}
              className={`p-2.5 rounded-xl border text-left flex items-center gap-2 transition-all cursor-pointer ${
                kidsProtectionType === "pin"
                  ? "bg-purple-500/20 border-purple-500/50 text-purple-300 font-bold"
                  : "bg-zinc-900/60 border-white/5 text-zinc-400 hover:bg-zinc-800"
              }`}
            >
              <KeyRound className="w-4 h-4 shrink-0" />
              <div>
                <div className="text-xs font-bold leading-none">4-Digit PIN</div>
                <div className="text-[10px] opacity-70 mt-0.5">Custom Security Code</div>
              </div>
            </button>

            <button
              onClick={() => setKidsProtectionType("math")}
              className={`p-2.5 rounded-xl border text-left flex items-center gap-2 transition-all cursor-pointer ${
                kidsProtectionType === "math"
                  ? "bg-purple-500/20 border-purple-500/50 text-purple-300 font-bold"
                  : "bg-zinc-900/60 border-white/5 text-zinc-400 hover:bg-zinc-800"
              }`}
            >
              <Calculator className="w-4 h-4 shrink-0" />
              <div>
                <div className="text-xs font-bold leading-none">Math Puzzle</div>
                <div className="text-[10px] opacity-70 mt-0.5">Arithmetic Challenge</div>
              </div>
            </button>
          </div>

          {/* Parent PIN Field */}
          {kidsProtectionType === "pin" && (
            <div className="p-3 rounded-xl bg-zinc-950 border border-white/5 flex items-center justify-between gap-3">
              <span className="text-xs text-zinc-400">Parent PIN Code:</span>
              <div className="flex items-center gap-1.5">
                <input
                  type={showParentPinCode ? "text" : "password"}
                  maxLength={4}
                  value={parentPin}
                  onChange={(e) => setParentPin(e.target.value)}
                  placeholder="••••"
                  className="w-20 bg-zinc-900 border border-white/10 rounded-lg px-2 py-1 text-center font-mono text-xs font-bold text-white tracking-widest focus:outline-none focus:border-purple-500"
                />
                <button
                  type="button"
                  onClick={() => setShowParentPinCode(!showParentPinCode)}
                  className="p-1.5 text-zinc-400 hover:text-white transition-colors cursor-pointer"
                  title={showParentPinCode ? "Mask PIN" : "Show PIN"}
                >
                  {showParentPinCode ? <EyeOff className="w-3 h-3" /> : <Eye className="w-3 h-3" />}
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Casino & Adult Ad Shield Feature */}
        <div className="p-3 rounded-xl bg-zinc-900/80 border border-emerald-500/20 space-y-2">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-emerald-500/10 flex items-center justify-center text-emerald-400">
                <ShieldAlert className="w-4 h-4" />
              </div>
              <div>
                <span className="text-xs font-bold text-white block">Casino & Adult Ad Shield</span>
                <span className="text-[10px] text-emerald-400 font-medium">1xBet, Melbet, Betting & NSFW Shield</span>
              </div>
            </div>
            <button
              onClick={() => setKidsAdShieldActive(!kidsAdShieldActive)}
              className={`w-12 h-6 rounded-full transition-colors p-1 flex items-center cursor-pointer ${
                kidsAdShieldActive ? "bg-emerald-500 justify-end" : "bg-zinc-700 justify-start"
              }`}
            >
              <div className="w-4 h-4 rounded-full bg-white shadow-md" />
            </button>
          </div>
          <p className="text-[11px] text-zinc-400 leading-relaxed pl-9">
            Automatically detects and suppresses pop-up ads for gambling (1xBet, Melbet, Casino, Bet365) and adult content across video apps and web browsers.
          </p>
        </div>

        {/* Educational YouTube Engine in Kids Mode */}
        <div className="p-3 rounded-xl bg-zinc-900/80 border border-emerald-500/20 space-y-2">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-emerald-500/10 flex items-center justify-center text-emerald-400">
                <GraduationCap className="w-4 h-4" />
              </div>
              <div>
                <span className="text-xs font-bold text-white block">Educational YouTube Engine</span>
                <span className="text-[10px] text-emerald-400 font-medium">Lectures Allowed • Shorts Blocked</span>
              </div>
            </div>
            <button
              onClick={() => setKidsYtEduActive(!kidsYtEduActive)}
              className={`w-12 h-6 rounded-full transition-colors p-1 flex items-center cursor-pointer ${
                kidsYtEduActive ? "bg-emerald-500 justify-end" : "bg-zinc-700 justify-start"
              }`}
            >
              <div className="w-4 h-4 rounded-full bg-white shadow-md" />
            </button>
          </div>
          <p className="text-[11px] text-zinc-400 leading-relaxed pl-9">
            Permits watching long-form educational videos while strictly blocking YouTube Shorts, Reels, and distracting recommendation feeds.
          </p>
        </div>

        {/* Start / Stop Action Button */}
        {kidsModeActive ? (
          <button
            onClick={handleRequestEndKidsMode}
            className="w-full py-3 rounded-xl bg-purple-500/20 border border-purple-500/50 text-purple-300 font-extrabold text-xs transition-all hover:bg-purple-500/30 cursor-pointer flex items-center justify-center gap-2"
          >
            <Lock className="w-4 h-4" />
            <span>End Kids Protection Mode (Requires PIN)</span>
          </button>
        ) : (
          <button
            onClick={handleStartKidsMode}
            className="w-full py-3 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-extrabold text-xs transition-all shadow-md cursor-pointer flex items-center justify-center gap-2"
            style={{ boxShadow: "0 4px 16px rgba(168, 85, 247, 0.3)" }}
          >
            <Baby className="w-4 h-4" />
            <span>Activate Kids Protection Mode</span>
          </button>
        )}
      </div>

      {/* 4. BEDTIME DETOX CARD */}
      <div className="bg-[#1E1E1E] border border-white/5 rounded-2xl p-4 shadow-lg space-y-4">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-cyan-500/10 flex items-center justify-center text-cyan-400">
            <Moon className="w-4 h-4" />
          </div>
          <h3 className="text-sm font-bold text-white">{t.bedtime_detox_title}</h3>
        </div>

        {/* Time Pickers */}
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="text-[11px] font-medium text-zinc-400 block mb-1">
              {t.start_time}
            </label>
            <button
              onClick={() => setShowTimePicker("start")}
              className={`w-full bg-zinc-900/80 border border-white/10 rounded-xl py-2.5 px-3 text-sm font-semibold text-white text-center cursor-pointer hover:${accent.borderClass}`}
            >
              {startTime}
            </button>
          </div>

          <div>
            <label className="text-[11px] font-medium text-zinc-400 block mb-1">
              {t.end_time}
            </label>
            <button
              onClick={() => setShowTimePicker("end")}
              className={`w-full bg-zinc-900/80 border border-white/10 rounded-xl py-2.5 px-3 text-sm font-semibold text-white text-center cursor-pointer hover:${accent.borderClass}`}
            >
              {endTime}
            </button>
          </div>
        </div>

        {/* Day Selector Chips */}
        <div className="flex justify-between items-center pt-1">
          {dayLabels.map((dayChar, i) => {
            const dayKey = `${dayChar}-${i}`;
            const isSelected = selectedDays.includes(dayKey) || selectedDays.length === 7;
            return (
              <button
                key={dayKey}
                onClick={() => toggleDay(i, dayChar)}
                className={`w-8 h-8 rounded-full text-xs font-bold transition-all cursor-pointer flex items-center justify-center ${
                  isSelected
                    ? `${accent.bgClass} text-black shadow-md`
                    : "bg-zinc-800 text-zinc-400 hover:bg-zinc-700"
                }`}
                style={{
                  boxShadow: isSelected ? `0 2px 10px ${accent.glowColor}` : "none",
                }}
              >
                {dayChar}
              </button>
            );
          })}
        </div>
      </div>

      {/* 4. KEEP ME OUT (HARD LOCK) CARD */}
      <div className="bg-[#1E1E1E] border border-white/5 rounded-2xl p-4 shadow-lg space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-amber-500/10 flex items-center justify-center text-amber-400">
              <Lock className="w-4 h-4" />
            </div>
            <h3 className="text-sm font-bold text-white">{t.keep_me_out_title}</h3>
          </div>
          <span className="text-xs font-bold text-amber-400">{keepMeOutHours} hours</span>
        </div>

        <p className="text-xs text-zinc-400 leading-relaxed">{t.keep_me_out_desc}</p>

        {/* Duration Slider */}
        <div className="space-y-2">
          <input
            type="range"
            min={1}
            max={96}
            step={1}
            value={keepMeOutHours}
            onChange={(e) => setKeepMeOutHours(Number(e.target.value))}
            className="w-full accent-amber-500 bg-zinc-800 h-2 rounded-lg cursor-pointer"
          />
          <div className="flex justify-between text-[10px] text-zinc-500 font-medium">
            <span>1h</span>
            <span>24h</span>
            <span>4 Days</span>
          </div>
        </div>

        {/* Unskippable Badge */}
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-semibold">
          <Lock className="w-3.5 h-3.5" />
          <span>{t.unskippable_lock}</span>
        </div>

        <button
          onClick={() => setIsHardLocked(!isHardLocked)}
          className={`w-full py-3 rounded-xl font-extrabold text-xs transition-all shadow-md cursor-pointer ${
            isHardLocked
              ? "bg-red-500/20 text-red-400 border border-red-500/50"
              : "bg-amber-500 text-black hover:bg-amber-400"
          }`}
        >
          {isHardLocked ? "Hard Lock Active" : t.lock_now}
        </button>
      </div>

      {/* Parent Verification Challenge Modal */}
      {showParentModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in">
          <div className="bg-[#1E1E1E] border border-purple-500/30 rounded-2xl w-full max-w-sm p-5 text-white shadow-2xl space-y-4">
            <div className="flex items-center justify-between pb-2 border-b border-white/10">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-xl bg-purple-500/20 text-purple-300 flex items-center justify-center">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white leading-tight">Parent Verification</h4>
                  <p className="text-[10px] text-purple-300 font-medium">
                    {kidsProtectionType === "pin" ? "Enter 4-Digit Parent PIN" : "Solve Math Problem"}
                  </p>
                </div>
              </div>
              <button
                onClick={() => setShowParentModal(false)}
                className="text-zinc-400 hover:text-white text-xs px-2 py-1 rounded-lg hover:bg-white/5 cursor-pointer"
              >
                ✕
              </button>
            </div>

            {/* Error Message */}
            {challengeError && (
              <div className="p-2.5 rounded-xl bg-red-500/20 border border-red-500/40 text-red-300 text-xs font-bold text-center animate-fade-in">
                {challengeError}
              </div>
            )}

            {kidsProtectionType === "pin" ? (
              <div className="space-y-3 py-2 text-center">
                <p className="text-xs text-zinc-300">
                  Enter your 4-digit Parent Security PIN to disable Kids Protection Mode:
                </p>
                <div className="flex justify-center gap-2">
                  <input
                    type="password"
                    maxLength={4}
                    value={enteredPin}
                    onChange={(e) => {
                      setEnteredPin(e.target.value);
                      setChallengeError("");
                    }}
                    placeholder="••••"
                    autoFocus
                    className="w-32 bg-zinc-950 border border-purple-500/50 rounded-xl py-2 px-3 text-center text-lg font-mono tracking-widest font-extrabold text-purple-300 focus:outline-none focus:ring-2 focus:ring-purple-500"
                  />
                </div>
              </div>
            ) : (
              <div className="space-y-3 py-2 text-center">
                <p className="text-xs text-zinc-300">
                  Solve the arithmetic puzzle to verify you are a parent:
                </p>
                <div className="p-4 rounded-xl bg-zinc-950 border border-purple-500/30 text-xl font-mono font-black text-purple-300 tracking-wider">
                  {mathNum1} + {mathNum2} = ?
                </div>
                <input
                  type="number"
                  value={userMathAnswer}
                  onChange={(e) => {
                    setUserMathAnswer(e.target.value);
                    setChallengeError("");
                  }}
                  placeholder="Your Answer"
                  autoFocus
                  className="w-36 mx-auto bg-zinc-900 border border-white/10 rounded-xl py-2 px-3 text-center text-base font-bold text-white focus:outline-none focus:border-purple-500"
                />
              </div>
            )}

            <div className="flex gap-2 pt-2">
              <button
                onClick={() => setShowParentModal(false)}
                className="flex-1 py-2.5 rounded-xl bg-zinc-800 text-xs font-bold text-zinc-300 cursor-pointer hover:bg-zinc-700 transition-all"
              >
                Cancel
              </button>
              <button
                onClick={handleVerifyParentChallenge}
                className="flex-1 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white text-xs font-extrabold cursor-pointer transition-all shadow-md"
              >
                Verify & Exit
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Simulated Time Picker Dialog */}
      {showTimePicker && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm animate-fade-in">
          <div className="bg-[#1E1E1E] border border-white/10 rounded-2xl w-full max-w-xs p-5 text-center text-white shadow-2xl">
            <h4 className="text-sm font-bold mb-3">
              Set {showTimePicker === "start" ? t.start_time : t.end_time}
            </h4>

            {/* Dial representation */}
            <div
              className={`w-36 h-36 mx-auto rounded-full border-4 border-white/20 relative flex items-center justify-center mb-4 bg-zinc-900`}
              style={{ borderColor: accent.hex }}
            >
              <div className={`text-2xl font-black ${accent.textClass}`}>
                {showTimePicker === "start" ? startTime : endTime}
              </div>
            </div>

            <div className="flex gap-2">
              <button
                onClick={() => setShowTimePicker(null)}
                className="flex-1 py-2 rounded-xl bg-zinc-800 text-xs font-semibold text-zinc-300 cursor-pointer"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  if (showTimePicker === "start") setStartTime("22:00");
                  else setEndTime("06:30");
                  setShowTimePicker(null);
                }}
                className={`flex-1 py-2 rounded-xl ${accent.bgClass} text-black text-xs font-bold cursor-pointer hover:opacity-90`}
              >
                Set Time
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
