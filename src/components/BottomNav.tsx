import React from "react";
import { Home, Shield, Timer, Bot, Sprout } from "lucide-react";
import { useLocale } from "../i18n/LocaleContext";
import { useTheme } from "../theme/ThemeContext";

export type TabType = "home" | "blocks" | "modes" | "buddy" | "grow" | "settings";

interface BottomNavProps {
  activeTab: TabType;
  setActiveTab: (tab: TabType) => void;
}

export const BottomNav: React.FC<BottomNavProps> = ({ activeTab, setActiveTab }) => {
  const { t } = useLocale();
  const { accent } = useTheme();

  const tabs: { id: TabType; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
    { id: "home", label: t.tab_home, icon: Home },
    { id: "blocks", label: t.tab_blocks, icon: Shield },
    { id: "modes", label: t.tab_modes, icon: Timer },
    { id: "buddy", label: t.tab_buddy, icon: Bot },
    { id: "grow", label: t.tab_grow, icon: Sprout },
  ];

  return (
    <div className="fixed bottom-3 left-0 right-0 z-40 px-4 pointer-events-none">
      <nav className="max-w-md mx-auto pointer-events-auto bg-[#1E1E1E]/95 backdrop-blur-xl border border-white/10 rounded-2xl p-1.5 shadow-[0_8px_32px_rgba(0,0,0,0.5)] flex items-center justify-around">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;

          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex-1 flex flex-col items-center justify-center py-2 px-1 rounded-xl transition-all duration-200 cursor-pointer ${
                isActive
                  ? `${accent.bgLightClass} ${accent.textClass} font-bold`
                  : "text-zinc-400 hover:text-zinc-200 hover:bg-white/5"
              }`}
            >
              <Icon
                className={`w-5 h-5 transition-transform duration-200 ${
                  isActive ? `scale-110 ${accent.textClass} stroke-[2.2]` : "stroke-[1.8]"
                }`}
              />
              <span className={`text-[10px] mt-1 tracking-tight truncate max-w-full ${isActive ? `font-bold ${accent.textClass}` : "font-normal"}`}>
                {tab.label}
              </span>
            </button>
          );
        })}
      </nav>
    </div>
  );
};
