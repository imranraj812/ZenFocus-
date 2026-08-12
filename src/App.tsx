import React, { useState } from "react";
import { LocaleProvider } from "./i18n/LocaleContext";
import { ThemeProvider, useTheme } from "./theme/ThemeContext";
import { Header } from "./components/Header";
import { BottomNav, TabType } from "./components/BottomNav";
import { HomeTab } from "./components/HomeTab";
import { BlocksTab } from "./components/BlocksTab";
import { ModesTab } from "./components/ModesTab";
import { BuddyTab } from "./components/BuddyTab";
import { GrowTab } from "./components/GrowTab";
import { SettingsTab } from "./components/SettingsTab";
import { BlockOverlayModal } from "./components/BlockOverlayModal";
import { AndroidCodeExporter } from "./components/AndroidCodeExporter";
import { SplashScreen } from "./components/SplashScreen";
import { OnboardingModal } from "./components/OnboardingModal";
import { Code2 } from "lucide-react";
import { useStreakState } from "./components/StreakCounter";

function MainAppContent() {
  const { accent } = useTheme();
  const { streakData, toggleDay, toggleBrokenState, incrementStreak } = useStreakState();
  const [showSplash, setShowSplash] = useState<boolean>(true);
  const [showOnboarding, setShowOnboarding] = useState<boolean>(() => {
    return localStorage.getItem("zenfocus_onboarding_completed") !== "true";
  });
  const [activeTab, setActiveTab] = useState<TabType>("home");
  const [previousTab, setPreviousTab] = useState<TabType>("home");
  const [quickFocusActive, setQuickFocusActive] = useState<boolean>(true);
  const [simulatedBlockApp, setSimulatedBlockApp] = useState<string | null>(null);
  const [isAndroidCodeModalOpen, setIsAndroidCodeModalOpen] = useState<boolean>(false);

  const handleTabChange = (newTab: TabType) => {
    if (activeTab !== "settings") {
      setPreviousTab(activeTab);
    }
    setActiveTab(newTab);
  };

  const handleOpenSettings = () => {
    if (activeTab !== "settings") {
      setPreviousTab(activeTab);
    }
    setActiveTab("settings");
  };

  const handleBackFromSettings = () => {
    setActiveTab(previousTab);
  };

  return (
    <LocaleProvider>
      <div className="min-h-screen bg-[#121212] text-zinc-100 flex flex-col font-sans">
        {/* Android 12+ Interactive Web Preview Splash Screen */}
        {showSplash && (
          <SplashScreen
            onFinish={() => setShowSplash(false)}
            durationMs={1500}
          />
        )}

        {/* Top Header Bar */}
        <Header
          onOpenSettings={handleOpenSettings}
          streakData={streakData}
          onToggleDay={toggleDay}
          onToggleBroken={toggleBrokenState}
          onIncrementStreak={incrementStreak}
        />

        {/* Main Content Area */}
        <main className="flex-1 max-w-xl sm:max-w-2xl md:max-w-3xl lg:max-w-4xl w-full mx-auto p-3 sm:p-5 relative">
          {activeTab === "home" && (
            <HomeTab
              quickFocusActive={quickFocusActive}
              setQuickFocusActive={setQuickFocusActive}
            />
          )}

          {activeTab === "blocks" && (
            <BlocksTab
              onSimulateBlock={(appName) => setSimulatedBlockApp(appName)}
            />
          )}

          {activeTab === "modes" && <ModesTab />}

          {activeTab === "buddy" && <BuddyTab />}

          {activeTab === "grow" && (
            <GrowTab
              streakData={streakData}
              onToggleDay={toggleDay}
              onToggleBroken={toggleBrokenState}
              onIncrementStreak={incrementStreak}
            />
          )}

          {activeTab === "settings" && (
            <SettingsTab
              onBack={handleBackFromSettings}
              onOpenAndroidExport={() => setIsAndroidCodeModalOpen(true)}
              onReplaySplash={() => setShowSplash(true)}
              onReplayOnboarding={() => setShowOnboarding(true)}
              streakData={streakData}
              onToggleDay={toggleDay}
              onToggleBroken={toggleBrokenState}
              onIncrementStreak={incrementStreak}
            />
          )}
        </main>


        {/* First-Time Onboarding & Permissions Modal */}
        <OnboardingModal
          isOpen={showOnboarding && !showSplash}
          onClose={() => setShowOnboarding(false)}
        />

        {/* Floating Android Source Code Button with Dynamic Accent */}
        <div className="fixed bottom-20 right-4 z-30">
          <button
            onClick={() => setIsAndroidCodeModalOpen(true)}
            className={`flex items-center gap-2 px-3.5 py-2.5 rounded-full bg-[#1E1E1E] border ${accent.borderClass} ${accent.textClass} text-xs font-bold shadow-2xl ${accent.bgLightClass} transition-all cursor-pointer group`}
            style={{ boxShadow: `0 0 15px ${accent.glowColor}` }}
            title="View Native Android Studio Source Code"
          >
            <Code2 className="w-4 h-4 group-hover:rotate-12 transition-transform" />
            <span className="hidden sm:inline">Android Source Code</span>
          </button>
        </div>

        {/* Floating Bottom Navigation Bar */}
        <BottomNav activeTab={activeTab} setActiveTab={handleTabChange} />

        {/* Block Overlay Screen Simulation */}
        {simulatedBlockApp && (
          <BlockOverlayModal
            appName={simulatedBlockApp}
            onClose={() => setSimulatedBlockApp(null)}
          />
        )}

        {/* Android Code Exporter Modal */}
        <AndroidCodeExporter
          isOpen={isAndroidCodeModalOpen}
          onClose={() => setIsAndroidCodeModalOpen(false)}
        />
      </div>
    </LocaleProvider>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <MainAppContent />
    </ThemeProvider>
  );
}
