import React, { useState } from "react";
import { Shield, Globe, Check, Lock, Eye, Monitor, ArrowRight, X } from "lucide-react";
import { useLocale } from "../i18n/LocaleContext";
import { LANGUAGES } from "../i18n/translations";

interface OnboardingModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const OnboardingModal: React.FC<OnboardingModalProps> = ({ isOpen, onClose }) => {
  const { currentLanguage, setLanguage, t } = useLocale();

  // Permission Granted States
  const [accessibilityGranted, setAccessibilityGranted] = useState<boolean>(false);
  const [usageAccessGranted, setUsageAccessGranted] = useState<boolean>(false);
  const [overlayGranted, setOverlayGranted] = useState<boolean>(false);

  // Language Picker Modal State
  const [isLangPickerOpen, setIsLangPickerOpen] = useState<boolean>(false);

  if (!isOpen) return null;

  const handleCompleteOnboarding = () => {
    localStorage.setItem("zenfocus_onboarding_completed", "true");
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-black/85 backdrop-blur-md animate-fade-in text-white overflow-y-auto">
      <div className="bg-[#1C1C1E] border border-emerald-500/30 rounded-3xl w-full max-w-lg p-5 sm:p-6 shadow-2xl space-y-5 relative my-auto">
        
        {/* Header Bar with Title & Top-Right Globe Language Switcher */}
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-2xl bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center text-emerald-400 shrink-0">
              <Shield className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base sm:text-lg font-extrabold text-white">
                {t.onboarding_title || "Welcome to ZenFocus"}
              </h2>
              <p className="text-xs text-zinc-400 leading-snug">
                {t.onboarding_subtitle || "Set up core permissions to enable AI focus shields"}
              </p>
            </div>
          </div>

          {/* Globe Language Switcher Button */}
          <button
            onClick={() => setIsLangPickerOpen(true)}
            className="px-3 py-1.5 rounded-xl bg-zinc-800 hover:bg-zinc-700 border border-white/10 text-xs font-bold text-zinc-200 flex items-center gap-1.5 transition-all cursor-pointer shrink-0 hover:border-emerald-500/40"
          >
            <Globe className="w-4 h-4 text-emerald-400" />
            <span>{LANGUAGES.find((l) => l.code === currentLanguage.code)?.flag || "🌐"}</span>
            <span className="uppercase">{currentLanguage.code}</span>
          </button>
        </div>

        {/* Privacy First Banner */}
        <div className="p-3 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 flex items-center gap-3">
          <Lock className="w-4 h-4 text-emerald-400 shrink-0" />
          <p className="text-xs text-emerald-300 font-semibold leading-relaxed">
            {t.privacy_first_banner || "Privacy First: We do not collect or upload any personal data."}
          </p>
        </div>

        {/* 3 Core Permission Cards */}
        <div className="space-y-3">
          {/* Card 1: Accessibility Service */}
          <div className="bg-zinc-900/90 border border-white/10 rounded-2xl p-3.5 flex items-center justify-between gap-3 transition-all hover:border-emerald-500/30">
            <div className="flex items-start gap-3">
              <div className="w-9 h-9 rounded-xl bg-emerald-500/15 border border-emerald-500/20 flex items-center justify-center text-emerald-400 shrink-0 mt-0.5">
                <Eye className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-xs font-extrabold text-white">
                  {t.perm_accessibility_title || "1. Accessibility Service"}
                </h3>
                <p className="text-[11px] text-zinc-400 leading-relaxed mt-0.5">
                  {t.perm_accessibility_tagline || "Used strictly to block Shorts, Reels, and adult/casino ads."}
                </p>
              </div>
            </div>

            {accessibilityGranted ? (
              <span className="px-3 py-1.5 rounded-xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-xs font-extrabold flex items-center gap-1 shrink-0">
                <Check className="w-3.5 h-3.5" />
                <span>{t.badge_permission_active || "Granted"}</span>
              </span>
            ) : (
              <button
                onClick={() => setAccessibilityGranted(true)}
                className="px-3.5 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-xs transition-all cursor-pointer shrink-0 shadow-md"
              >
                {t.btn_enable_permission || "Enable"}
              </button>
            )}
          </div>

          {/* Card 2: Usage Access Permission */}
          <div className="bg-zinc-900/90 border border-white/10 rounded-2xl p-3.5 flex items-center justify-between gap-3 transition-all hover:border-emerald-500/30">
            <div className="flex items-start gap-3">
              <div className="w-9 h-9 rounded-xl bg-sky-500/15 border border-sky-500/20 flex items-center justify-center text-sky-400 shrink-0 mt-0.5">
                <Monitor className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-xs font-extrabold text-white">
                  {t.perm_usage_title || "2. Usage Access Permission"}
                </h3>
                <p className="text-[11px] text-zinc-400 leading-relaxed mt-0.5">
                  {t.perm_usage_tagline || "Used only to calculate your daily app screen time limits."}
                </p>
              </div>
            </div>

            {usageAccessGranted ? (
              <span className="px-3 py-1.5 rounded-xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-xs font-extrabold flex items-center gap-1 shrink-0">
                <Check className="w-3.5 h-3.5" />
                <span>{t.badge_permission_active || "Granted"}</span>
              </span>
            ) : (
              <button
                onClick={() => setUsageAccessGranted(true)}
                className="px-3.5 py-1.5 rounded-xl bg-sky-600 hover:bg-sky-500 text-white font-extrabold text-xs transition-all cursor-pointer shrink-0 shadow-md"
              >
                {t.btn_enable_permission || "Enable"}
              </button>
            )}
          </div>

          {/* Card 3: Display Over Other Apps */}
          <div className="bg-zinc-900/90 border border-white/10 rounded-2xl p-3.5 flex items-center justify-between gap-3 transition-all hover:border-emerald-500/30">
            <div className="flex items-start gap-3">
              <div className="w-9 h-9 rounded-xl bg-purple-500/15 border border-purple-500/20 flex items-center justify-center text-purple-400 shrink-0 mt-0.5">
                <Shield className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-xs font-extrabold text-white">
                  {t.perm_system_alert_title || "3. Display Over Other Apps"}
                </h3>
                <p className="text-[11px] text-zinc-400 leading-relaxed mt-0.5">
                  {t.perm_system_alert_tagline || "Used to display focus timer and block screen overlays."}
                </p>
              </div>
            </div>

            {overlayGranted ? (
              <span className="px-3 py-1.5 rounded-xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-xs font-extrabold flex items-center gap-1 shrink-0">
                <Check className="w-3.5 h-3.5" />
                <span>{t.badge_permission_active || "Granted"}</span>
              </span>
            ) : (
              <button
                onClick={() => setOverlayGranted(true)}
                className="px-3.5 py-1.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-extrabold text-xs transition-all cursor-pointer shrink-0 shadow-md"
              >
                {t.btn_enable_permission || "Enable"}
              </button>
            )}
          </div>
        </div>

        {/* Bottom "Get Started" Action Button */}
        <button
          onClick={handleCompleteOnboarding}
          className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-black font-extrabold text-sm flex items-center justify-center gap-2 shadow-xl shadow-emerald-500/20 cursor-pointer transition-all active:scale-[0.98]"
        >
          <span>{t.btn_continue_app || "Get Started"}</span>
          <ArrowRight className="w-4 h-4" />
        </button>

        {/* Language Picker Pop-up Modal */}
        {isLangPickerOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in">
            <div className="bg-[#242426] border border-white/10 rounded-2xl w-full max-w-xs p-4 space-y-3 shadow-2xl">
              <div className="flex items-center justify-between pb-2 border-b border-white/10">
                <span className="text-xs font-bold text-white flex items-center gap-2">
                  <Globe className="w-4 h-4 text-emerald-400" />
                  <span>Select Primary Language</span>
                </span>
                <button
                  onClick={() => setIsLangPickerOpen(false)}
                  className="text-zinc-400 hover:text-white p-1 rounded-lg"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="grid grid-cols-1 gap-1.5 max-h-60 overflow-y-auto pr-1">
                {LANGUAGES.map((lang) => (
                  <button
                    key={lang.code}
                    onClick={() => {
                      setLanguage(lang.code);
                      setIsLangPickerOpen(false);
                    }}
                    className={`w-full p-2.5 rounded-xl border text-xs font-extrabold flex items-center justify-between transition-all cursor-pointer ${
                      currentLanguage.code === lang.code
                        ? "bg-emerald-500/20 border-emerald-500 text-emerald-300"
                        : "bg-zinc-900 border-white/5 text-zinc-300 hover:bg-zinc-800"
                    }`}
                  >
                    <span className="flex items-center gap-2">
                      <span className="text-base">{lang.flag}</span>
                      <span>{lang.nativeName}</span>
                    </span>
                    <span className="text-[10px] uppercase text-zinc-500">{lang.code}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
