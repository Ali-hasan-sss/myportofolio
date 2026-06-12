"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Bot,
  X,
  Send,
  Loader2,
  Sparkles,
  ExternalLink,
  Mail,
  Phone,
  User,
} from "lucide-react";
import axios from "axios";
import { useVisualViewport } from "@/hooks/useVisualViewport";

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

interface SiteContext {
  about: {
    name?: string;
    profession?: string;
    description?: string;
    email?: string;
    phoneNo?: string;
    image?: string;
  };
  projects: {
    _id: string;
    name: string;
    imagePath?: string;
    projectUrl?: string;
    codeUrl?: string;
  }[];
  skills: {
    _id: string;
    name: string;
    imageUrl?: string;
    proficiency?: number;
  }[];
  socialLinks: { _id?: string; iconUrl?: string; url: string }[];
}

const TIP_KEY = "visitor-assistant-tip-dismissed";
const QUICK_QUESTIONS = [
  "من هو علي حسن؟",
  "ما مشاريعك؟",
  "ما مهاراتك؟",
  "كيف أتواصل معك؟",
];

export default function VisitorAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [showTip, setShowTip] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [context, setContext] = useState<SiteContext | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const keyboardOffset = useVisualViewport();

  useEffect(() => {
    const dismissed = localStorage.getItem(TIP_KEY);
    if (!dismissed) {
      const timer = setTimeout(() => setShowTip(true), 2000);
      return () => clearTimeout(timer);
    }
  }, []);

  useEffect(() => {
    if (isOpen && !context) {
      axios.get("/api/visitor-assistant/context").then((res) => {
        if (res.data.success) {
          setContext({
            about: res.data.about || {},
            projects: res.data.projects || [],
            skills: res.data.skills || [],
            socialLinks: res.data.socialLinks || [],
          });
        }
      });
    }
  }, [isOpen, context]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading, isOpen]);

  const dismissTip = () => {
    setShowTip(false);
    localStorage.setItem(TIP_KEY, "1");
  };

  const sendMessage = useCallback(
    async (text: string) => {
      const trimmed = text.trim();
      if (!trimmed || loading) return;

      const userMsg: ChatMessage = { role: "user", content: trimmed };
      const updated = [...messages, userMsg];
      setMessages(updated);
      setInput("");
      setLoading(true);

      try {
        const res = await axios.post("/api/visitor-assistant/chat", {
          messages: updated,
        });
        if (res.data.success) {
          setMessages((prev) => [
            ...prev,
            { role: "assistant", content: res.data.message },
          ]);
        } else {
          throw new Error(res.data.message);
        }
      } catch {
        setMessages((prev) => [
          ...prev.slice(0, -1),
          { role: "assistant", content: "عذراً، حدث خطأ. حاول مرة أخرى." },
        ]);
        setInput(trimmed);
      } finally {
        setLoading(false);
      }
    },
    [messages, loading]
  );

  return (
    <>
      {/* Chat Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.25 }}
            className="fixed z-[60] flex flex-col bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 shadow-2xl rounded-2xl overflow-hidden
              inset-x-3 bottom-[5.5rem] h-[min(70dvh,520px)]
              sm:inset-x-auto sm:right-6 sm:bottom-24 sm:w-[380px] sm:h-[min(75dvh,560px)]"
            style={{
              marginBottom: keyboardOffset > 0 ? keyboardOffset : undefined,
            }}
          >
            {/* Header */}
            <div className="flex items-center justify-between px-4 py-3 bg-gradient-to-r from-blue-600 to-purple-600 shrink-0">
              <div className="flex items-center gap-2">
                <div className="p-1.5 bg-white/20 rounded-lg">
                  <Bot className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="text-white font-semibold text-sm">مساعد الموقع</p>
                  <p className="text-blue-100 text-xs">مدعوم بالذكاء الاصطناعي</p>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="p-1.5 text-white/80 hover:text-white hover:bg-white/10 rounded-lg"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Content */}
            <div className="flex-1 overflow-y-auto overscroll-contain p-3 space-y-3 min-h-0">
              {/* About snippet */}
              {context?.about?.name && (
                <div className="flex items-center gap-3 p-3 bg-gray-50 dark:bg-gray-800/50 rounded-xl border border-gray-200 dark:border-gray-700/50">
                  {context.about.image && (
                    <img
                      src={context.about.image}
                      alt={context.about.name}
                      className="w-12 h-12 rounded-full object-cover border-2 border-blue-500/30"
                    />
                  )}
                  <div className="min-w-0">
                    <p className="font-bold text-gray-900 dark:text-white text-sm">
                      {context.about.name}
                    </p>
                    <p className="text-xs text-gray-500 dark:text-gray-400 truncate">
                      {context.about.profession}
                    </p>
                  </div>
                </div>
              )}

              {/* Projects slider */}
              {context && context.projects.length > 0 && (
                <div>
                  <p className="text-xs font-semibold text-gray-500 dark:text-gray-400 mb-2 px-1">
                    Projects
                  </p>
                  <div className="flex gap-3 overflow-x-auto hide-scrollbar snap-x snap-mandatory pb-1 -mx-1 px-1">
                    {context.projects.map((p) => (
                      <a
                        key={p._id}
                        href={p.projectUrl || p.codeUrl || "#"}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="snap-start shrink-0 w-36 block rounded-xl overflow-hidden border border-gray-200 dark:border-gray-700 hover:border-purple-500/50 transition-colors"
                      >
                        <div className="h-20 relative">
                          <img
                            src={p.imagePath || "/default-image.jpg"}
                            alt={p.name}
                            className="w-full h-full object-cover"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                          <p className="absolute bottom-1.5 right-2 left-2 text-white text-xs font-semibold truncate">
                            {p.name}
                          </p>
                        </div>
                      </a>
                    ))}
                  </div>
                </div>
              )}

              {/* Skills */}
              {context && context.skills.length > 0 && (
                <div>
                  <p className="text-xs font-semibold text-gray-500 dark:text-gray-400 mb-2 px-1">
                    Skills
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {context.skills.slice(0, 8).map((s) => (
                      <span
                        key={s._id}
                        className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-gray-100 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-full text-xs text-gray-700 dark:text-gray-300"
                      >
                        {s.imageUrl && (
                          <img src={s.imageUrl} alt="" className="w-4 h-4 object-contain" />
                        )}
                        {s.name}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Contact */}
              {context && (context.about?.email || context.socialLinks.length > 0) && (
                <div className="flex flex-wrap gap-2">
                  {context.about?.email && (
                    <a
                      href={`mailto:${context.about.email}`}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 rounded-lg border border-blue-200 dark:border-blue-800"
                    >
                      <Mail className="w-3.5 h-3.5" />
                      Email
                    </a>
                  )}
                  {context.about?.phoneNo && (
                    <a
                      href={`tel:${context.about.phoneNo}`}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs bg-green-50 dark:bg-green-900/30 text-green-700 dark:text-green-300 rounded-lg border border-green-200 dark:border-green-800"
                    >
                      <Phone className="w-3.5 h-3.5" />
                      Call
                    </a>
                  )}
                  {context.socialLinks.map((s, i) => (
                    <a
                      key={s._id || i}
                      href={s.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 p-1.5 rounded-lg border border-gray-200 dark:border-gray-700 hover:border-purple-500/50 transition-colors"
                    >
                      {s.iconUrl ? (
                        <img src={s.iconUrl} alt="" className="w-6 h-6 object-contain" />
                      ) : (
                        <ExternalLink className="w-4 h-4 text-gray-500" />
                      )}
                    </a>
                  ))}
                </div>
              )}

              {/* Chat messages */}
              {messages.length > 0 && (
                <div className="space-y-2 pt-2 border-t border-gray-200 dark:border-gray-700/50">
                  {messages.map((msg, i) => (
                    <div
                      key={i}
                      className={`flex gap-2 ${msg.role === "user" ? "flex-row-reverse" : ""}`}
                    >
                      <div
                        className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 ${
                          msg.role === "user" ? "bg-blue-600" : "bg-purple-600"
                        }`}
                      >
                        {msg.role === "user" ? (
                          <User className="w-3 h-3 text-white" />
                        ) : (
                          <Bot className="w-3 h-3 text-white" />
                        )}
                      </div>
                      <div
                        className={`max-w-[85%] px-3 py-2 rounded-xl text-xs leading-relaxed ${
                          msg.role === "user"
                            ? "bg-blue-600 text-white rounded-tr-sm"
                            : "bg-gray-100 dark:bg-gray-800 text-gray-800 dark:text-gray-200 rounded-tl-sm"
                        }`}
                      >
                        {msg.content}
                      </div>
                    </div>
                  ))}
                  {loading && (
                    <div className="flex gap-2">
                      <div className="w-6 h-6 rounded-full bg-purple-600 flex items-center justify-center">
                        <Loader2 className="w-3 h-3 text-white animate-spin" />
                      </div>
                      <div className="px-3 py-2 bg-gray-100 dark:bg-gray-800 rounded-xl text-xs text-gray-500">
                        جاري الكتابة...
                      </div>
                    </div>
                  )}
                  <div ref={messagesEndRef} />
                </div>
              )}

              {/* Quick questions when no messages */}
              {messages.length === 0 && (
                <div className="grid grid-cols-2 gap-2">
                  {QUICK_QUESTIONS.map((q) => (
                    <button
                      key={q}
                      type="button"
                      onClick={() => sendMessage(q)}
                      disabled={loading}
                      className="text-right text-xs px-3 py-2 bg-gray-50 dark:bg-gray-800 hover:bg-gray-100 dark:hover:bg-gray-700 border border-gray-200 dark:border-gray-700 rounded-lg text-gray-700 dark:text-gray-300 transition-colors"
                    >
                      {q}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Input */}
            <div
              className="shrink-0 p-3 border-t border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900/80"
              style={{
                paddingBottom: `calc(0.75rem + env(safe-area-inset-bottom, 0px))`,
              }}
            >
              <div className="flex gap-2">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault();
                      sendMessage(input);
                    }
                  }}
                  placeholder="اسأل عن علي حسن أو مشاريعه..."
                  disabled={loading}
                  className="flex-1 px-3 py-2.5 text-sm bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-xl text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <button
                  type="button"
                  onClick={() => sendMessage(input)}
                  disabled={loading || !input.trim()}
                  className="p-2.5 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-600/40 text-white rounded-xl transition-colors"
                >
                  {loading ? (
                    <Loader2 className="w-5 h-5 animate-spin" />
                  ) : (
                    <Send className="w-5 h-5" />
                  )}
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* One-time tooltip */}
      <AnimatePresence>
        {showTip && !isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.9 }}
            className="fixed z-[59] bottom-[5.5rem] right-4 sm:right-6 max-w-[220px]"
          >
            <div className="relative bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl shadow-xl p-3">
              <button
                onClick={dismissTip}
                className="absolute top-1.5 left-1.5 p-0.5 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200"
              >
                <X className="w-3.5 h-3.5" />
              </button>
              <div className="flex items-start gap-2 pr-4">
                <Sparkles className="w-4 h-4 text-purple-500 shrink-0 mt-0.5" />
                <p className="text-xs text-gray-700 dark:text-gray-200 leading-relaxed">
                  مرحباً! أنا <strong>مساعدك الذكي</strong> — اسألني عن علي حسن ومشاريعه
                </p>
              </div>
              <div className="absolute -bottom-2 right-8 w-4 h-4 bg-white dark:bg-gray-800 border-r border-b border-gray-200 dark:border-gray-700 rotate-45" />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating button */}
      <motion.button
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 1, type: "spring", stiffness: 200 }}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => {
          setIsOpen(!isOpen);
          if (showTip) dismissTip();
        }}
        className="fixed z-[58] bottom-5 right-4 sm:right-6 w-14 h-14 sm:w-16 sm:h-16 bg-gradient-to-br from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white rounded-full shadow-2xl shadow-blue-500/30 flex items-center justify-center transition-colors"
        style={{ marginBottom: "env(safe-area-inset-bottom, 0px)" }}
        aria-label="Open smart assistant"
      >
        <Bot className="w-7 h-7 sm:w-8 sm:h-8" />
        <span className="absolute -top-1 -left-1 px-1.5 py-0.5 bg-gradient-to-r from-pink-500 to-purple-500 text-white text-[10px] font-bold rounded-full border-2 border-white dark:border-gray-900 shadow">
          AI
        </span>
        {!isOpen && (
          <span className="absolute inset-0 rounded-full animate-ping bg-blue-500/20" />
        )}
      </motion.button>
    </>
  );
}
