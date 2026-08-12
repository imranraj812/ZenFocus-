import React, { useState, useRef, useEffect } from "react";
import { Bot, Send, Sparkles, User } from "lucide-react";
import { useLocale } from "../i18n/LocaleContext";
import { useTheme } from "../theme/ThemeContext";

interface Message {
  id: string;
  sender: "bot" | "user";
  text: string;
}

export const BuddyTab: React.FC = () => {
  const { t, currentLanguage } = useLocale();
  const { accent } = useTheme();

  const [messages, setMessages] = useState<Message[]>(() => {
    const saved = localStorage.getItem("zenfocus_chat_history");
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      } catch (e) { /* ignore */ }
    }
    return [
      {
        id: "1",
        sender: "bot",
        text: t.buddy_greeting,
      },
    ];
  });

  const [input, setInput] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Save chat history to localStorage
  useEffect(() => {
    localStorage.setItem("zenfocus_chat_history", JSON.stringify(messages));
  }, [messages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, loading]);

  const handleSend = async (textToSend?: string) => {
    const query = textToSend || input;
    if (!query.trim() || loading) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      sender: "user",
      text: query,
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!textToSend) setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/buddy", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: query,
          language: currentLanguage.code,
        }),
      });

      const data = await res.json();
      const botMsg: Message = {
        id: (Date.now() + 1).toString(),
        sender: "bot",
        text: data.reply || "Take a deep breath and stay present. Focus on one small task right now.",
      };
      setMessages((prev) => [...prev, botMsg]);
    } catch (e) {
      const botMsg: Message = {
        id: (Date.now() + 1).toString(),
        sender: "bot",
        text: "Stay strong! Taking control of your attention is a superpower.",
      };
      setMessages((prev) => [...prev, botMsg]);
    } finally {
      setLoading(false);
    }
  };

  const promptPills = [
    t.pill_detox_tip,
    t.pill_want_to_scroll,
    t.pill_suggest_activity,
    t.pill_stop_addiction,
  ];

  return (
    <div className="flex flex-col h-[calc(100dvh-135px)] sm:h-[calc(100dvh-145px)] pb-[72px] animate-fade-in">
      {/* ZenBuddy Header Card */}
      <div className="bg-[#1E1E1E] border border-white/5 rounded-2xl p-3 flex items-center justify-between gap-3 mb-2 shadow-md shrink-0">
        <div className="flex items-center gap-2.5">
          <div className={`w-9 h-9 rounded-xl ${accent.bgLightClass} border ${accent.borderClass} flex items-center justify-center ${accent.textClass}`}>
            <Bot className="w-5 h-5 stroke-[2]" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-white leading-tight flex items-center gap-1.5">
              {t.buddy_header_title}
              <Sparkles className={`w-3.5 h-3.5 ${accent.textClass}`} />
            </h3>
            <p className="text-[11px] text-zinc-400 mt-0.5">{t.buddy_header_subtitle}</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span className="px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-[10px] font-semibold flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" /> AI Online
          </span>
        </div>
      </div>

      {/* Messages Scroll Area */}
      <div className="flex-1 min-h-0 overflow-y-auto space-y-3 pr-1 py-1 scrollbar-thin scroll-smooth">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex items-start gap-2.5 ${
              msg.sender === "user" ? "flex-row-reverse" : "flex-row"
            }`}
          >
            <div
              className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 mt-0.5 text-xs font-bold ${
                msg.sender === "user"
                  ? `${accent.bgClass} text-black`
                  : `bg-zinc-800 ${accent.textClass} border ${accent.borderClass}`
              }`}
            >
              {msg.sender === "user" ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
            </div>

            <div
              className={`max-w-[82%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed shadow-sm ${
                msg.sender === "user"
                  ? `${accent.bgClass} text-black font-semibold rounded-tr-none`
                  : "bg-[#1E1E1E] border border-white/5 text-zinc-200 rounded-tl-none"
              }`}
            >
              {msg.text}
            </div>
          </div>
        ))}

        {loading && (
          <div className="flex items-center gap-2 text-zinc-400 text-xs italic pl-2 py-1">
            <Bot className={`w-4 h-4 animate-bounce ${accent.textClass}`} />
            <span>ZenBuddy is thinking...</span>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Quick Action Chips Horizontal Row */}
      <div className="py-2 flex items-center gap-2 overflow-x-auto no-scrollbar shrink-0">
        {promptPills.map((pill, idx) => (
          <button
            key={idx}
            type="button"
            onClick={() => handleSend(pill)}
            className="px-3 py-1.5 rounded-full bg-[#1E1E1E] border border-emerald-500/30 hover:border-emerald-500/60 text-emerald-400 text-[11px] font-semibold whitespace-nowrap transition-all cursor-pointer hover:bg-emerald-500/10 active:scale-95 shrink-0 shadow-sm flex items-center gap-1.5"
          >
            <Sparkles className="w-3 h-3 text-emerald-400 opacity-80" />
            <span>{pill}</span>
          </button>
        ))}
      </div>

      {/* Input Field & Send Button Pinned Above Bottom Nav */}
      <div className="bg-[#1E1E1E] border border-white/10 rounded-2xl p-2 sm:p-2.5 flex items-center gap-2 shadow-xl shrink-0">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSend()}
          placeholder={t.ask_placeholder}
          className="flex-1 bg-zinc-900/90 border border-white/5 focus:border-emerald-500/40 rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-zinc-500 focus:outline-none transition-colors"
        />
        <button
          type="button"
          onClick={() => handleSend()}
          disabled={!input.trim() || loading}
          className={`w-10 h-10 rounded-xl ${accent.bgClass} hover:opacity-90 text-black flex items-center justify-center transition-all disabled:opacity-40 cursor-pointer shrink-0 shadow-md font-bold`}
          style={{ boxShadow: input.trim() ? `0 2px 10px ${accent.glowColor}` : "none" }}
        >
          <Send className="w-4 h-4 stroke-[2.5]" />
        </button>
      </div>
    </div>
  );
};
