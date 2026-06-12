"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import {
  Bot,
  Send,
  Loader2,
  User,
  Sparkles,
  Plus,
  MessageSquare,
  Trash2,
  PanelLeftClose,
  PanelLeft,
  X,
} from "lucide-react";
import { toast } from "sonner";
import apiClient from "@/utils/axios";
import { useConversations, ChatMessage } from "@/hooks/useConversations";
import { useVisualViewport } from "@/hooks/useVisualViewport";
import MessageContent from "@/components/assistant/MessageContent";
import {
  ASSISTANT_MODELS,
  ASSISTANT_MODEL_STORAGE_KEY,
  DEFAULT_ASSISTANT_MODEL,
  getAssistantModelLabel,
  type AssistantModelId,
} from "@/constants/assistantModels";

const SUGGESTIONS = [
  "اكتب لي API route محمي بـ JWT في Next.js",
  "كيف أصلح خطأ CORS في مشروعي؟",
  "اشرح لي الفرق بين useEffect و useCallback",
  "اكتب دالة لرفع صورة إلى Cloudinary",
];

export default function AssistantPage() {
  const {
    hydrated,
    conversations,
    activeId,
    activeConversation,
    newConversation,
    selectConversation,
    deleteConversation,
    updateMessages,
  } = useConversations();

  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [selectedModel, setSelectedModel] = useState<AssistantModelId>(
    DEFAULT_ASSISTANT_MODEL
  );
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const loadingRef = useRef(false);
  const keyboardOffset = useVisualViewport();

  const messages = activeConversation?.messages ?? [];

  useEffect(() => {
    const stored = localStorage.getItem(ASSISTANT_MODEL_STORAGE_KEY);
    if (
      stored &&
      ASSISTANT_MODELS.some((model) => model.id === stored)
    ) {
      setSelectedModel(stored as AssistantModelId);
    }
  }, []);

  useEffect(() => {
    loadingRef.current = loading;
  }, [loading]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading, activeId]);

  useEffect(() => {
    setInput("");
    textareaRef.current?.focus();
  }, [activeId]);

  const adjustTextareaHeight = useCallback(() => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = `${Math.min(el.scrollHeight, 120)}px`;
  }, []);

  useEffect(() => {
    adjustTextareaHeight();
  }, [input, adjustTextareaHeight]);

  const sendMessage = useCallback(
    async (text: string) => {
      const trimmed = text.trim();
      if (!trimmed || loadingRef.current || !activeId) return;

      const userMessage: ChatMessage = { role: "user", content: trimmed };
      const updatedMessages = [...messages, userMessage];

      updateMessages(activeId, updatedMessages);
      setInput("");
      setLoading(true);

      if (textareaRef.current) {
        textareaRef.current.style.height = "auto";
      }

      try {
        const response = await apiClient.post("assistant/chat", {
          messages: updatedMessages,
          model: selectedModel,
        });

        if (response.data.success) {
          updateMessages(activeId, [
            ...updatedMessages,
            { role: "assistant", content: response.data.message },
          ]);
        } else {
          throw new Error(response.data.message || "فشل في الحصول على رد");
        }
      } catch (error: unknown) {
        const err = error as { response?: { data?: { message?: string } } };
        toast.error(
          err.response?.data?.message || "حدث خطأ أثناء إرسال الرسالة"
        );
        updateMessages(activeId, messages);
        setInput(trimmed);
      } finally {
        setLoading(false);
        setTimeout(() => textareaRef.current?.focus(), 100);
      }
    },
    [activeId, messages, selectedModel, updateMessages]
  );

  const handleModelChange = (modelId: AssistantModelId) => {
    setSelectedModel(modelId);
    localStorage.setItem(ASSISTANT_MODEL_STORAGE_KEY, modelId);
  };

  const handleSend = () => {
    const value = textareaRef.current?.value ?? input;
    sendMessage(value);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleNewChat = () => {
    newConversation();
    setSidebarOpen(false);
    setInput("");
  };

  const handleSelectChat = (id: string) => {
    selectConversation(id);
    setSidebarOpen(false);
  };

  const formatDate = (ts: number) => {
    const d = new Date(ts);
    const now = new Date();
    if (d.toDateString() === now.toDateString()) {
      return d.toLocaleTimeString("ar", { hour: "2-digit", minute: "2-digit" });
    }
    return d.toLocaleDateString("ar", { month: "short", day: "numeric" });
  };

  if (!hydrated) {
    return (
      <div className="h-full flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-blue-500" />
      </div>
    );
  }

  return (
    <div className="h-full flex min-h-0 relative">
      {/* Sidebar overlay - mobile */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/60 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Conversations sidebar */}
      <aside
        className={`${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        } lg:translate-x-0 fixed lg:relative z-50 lg:z-auto
        w-72 h-full bg-gray-900 border-l border-gray-700 flex flex-col
        transition-transform duration-200 ease-in-out shrink-0`}
      >
        <div className="p-3 border-b border-gray-700 flex items-center gap-2">
          <button
            onClick={handleNewChat}
            className="flex-1 flex items-center justify-center gap-2 px-3 py-2.5 bg-gray-800 hover:bg-gray-700 text-white rounded-lg text-sm font-medium transition-colors"
          >
            <Plus className="w-4 h-4" />
            محادثة جديدة
          </button>
          <button
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden p-2 text-gray-400 hover:text-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-2 space-y-1">
          {conversations.map((conv) => (
            <div
              key={conv.id}
              className={`group flex items-center gap-1 rounded-lg transition-colors ${
                conv.id === activeId
                  ? "bg-gray-800"
                  : "hover:bg-gray-800/60"
              }`}
            >
              <button
                onClick={() => handleSelectChat(conv.id)}
                className="flex-1 flex items-start gap-2 px-3 py-2.5 text-right min-w-0"
              >
                <MessageSquare className="w-4 h-4 text-gray-400 shrink-0 mt-0.5" />
                <div className="min-w-0 flex-1">
                  <p className="text-sm text-gray-200 truncate">{conv.title}</p>
                  <p className="text-xs text-gray-500">
                    {formatDate(conv.updatedAt)}
                  </p>
                </div>
              </button>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  deleteConversation(conv.id);
                }}
                className="opacity-100 lg:opacity-0 lg:group-hover:opacity-100 p-2 mr-1 text-gray-500 hover:text-red-400 transition-all"
                title="حذف المحادثة"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      </aside>

      {/* Main chat area */}
      <div className="flex-1 flex flex-col min-h-0 min-w-0">
        {/* Chat header */}
        <div className="flex items-center gap-3 px-3 sm:px-4 py-3 border-b border-gray-700/50 shrink-0">
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="p-2 text-gray-400 hover:text-white hover:bg-gray-800 rounded-lg transition-colors"
          >
            {sidebarOpen ? (
              <PanelLeftClose className="w-5 h-5" />
            ) : (
              <PanelLeft className="w-5 h-5" />
            )}
          </button>
          <div className="flex items-center gap-2 min-w-0 flex-1">
            <div className="p-1.5 bg-gradient-to-br from-purple-500 to-blue-600 rounded-lg shrink-0">
              <Sparkles className="w-4 h-4 text-white" />
            </div>
            <div className="min-w-0">
              <h1 className="text-sm sm:text-base font-semibold text-white truncate">
                {activeConversation?.title || "المساعد الشخصي"}
              </h1>
              <p className="text-xs text-gray-400 hidden sm:block">
                {getAssistantModelLabel(selectedModel)} — مساعد برمجي
              </p>
            </div>
          </div>
          <label className="sr-only" htmlFor="assistant-model">
            نموذج الذكاء الاصطناعي
          </label>
          <select
            id="assistant-model"
            value={selectedModel}
            onChange={(e) =>
              handleModelChange(e.target.value as AssistantModelId)
            }
            disabled={loading}
            className="shrink-0 max-w-[9.5rem] sm:max-w-none text-xs sm:text-sm bg-gray-800 border border-gray-700 text-gray-200 rounded-lg px-2 sm:px-3 py-1.5 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50"
            title="اختر نموذج الذكاء الاصطناعي"
          >
            {ASSISTANT_MODELS.map((model) => (
              <option key={model.id} value={model.id}>
                {model.label}
              </option>
            ))}
          </select>
          <button
            onClick={handleNewChat}
            className="lg:hidden p-2 text-gray-400 hover:text-white hover:bg-gray-800 rounded-lg"
          >
            <Plus className="w-5 h-5" />
          </button>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto overscroll-contain px-3 sm:px-4 py-4">
          {messages.length === 0 ? (
            <div className="flex flex-col items-center justify-center min-h-full text-center px-2">
              <div className="p-4 bg-gray-800/50 rounded-full mb-4">
                <Bot className="w-10 h-10 sm:w-12 sm:h-12 text-blue-400" />
              </div>
              <h2 className="text-lg sm:text-xl font-semibold text-white mb-2">
                مرحباً! كيف يمكنني مساعدتك؟
              </h2>
              <p className="text-gray-400 mb-6 max-w-md text-sm">
                مساعدك البرمجي. أساعدك في كتابة الكود، حل الأخطاء، ومراجعة
                الحلول — مع كتل كود قابلة للنسخ.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 w-full max-w-lg">
                {SUGGESTIONS.map((suggestion) => (
                  <button
                    key={suggestion}
                    type="button"
                    onClick={() => sendMessage(suggestion)}
                    disabled={loading}
                    className="text-right text-sm px-4 py-3 bg-gray-800/80 hover:bg-gray-700 text-gray-300 rounded-xl transition-colors border border-gray-700/50 active:scale-[0.98]"
                  >
                    {suggestion}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div className="space-y-4 max-w-3xl mx-auto w-full">
              {messages.map((msg, index) => (
                <div
                  key={index}
                  className={`flex gap-2 sm:gap-3 ${
                    msg.role === "user" ? "flex-row-reverse" : ""
                  }`}
                >
                  <div
                    className={`flex-shrink-0 w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center ${
                      msg.role === "user" ? "bg-blue-600" : "bg-purple-600"
                    }`}
                  >
                    {msg.role === "user" ? (
                      <User className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-white" />
                    ) : (
                      <Bot className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-white" />
                    )}
                  </div>
                  <div
                    className={`max-w-[85%] sm:max-w-[80%] px-3 sm:px-4 py-2.5 sm:py-3 rounded-2xl text-sm leading-relaxed ${
                      msg.role === "user"
                        ? "bg-blue-600 text-white rounded-tr-sm"
                        : "bg-gray-800 text-gray-100 rounded-tl-sm border border-gray-700/50"
                    }`}
                  >
                    <MessageContent
                      content={msg.content}
                      isUser={msg.role === "user"}
                    />
                  </div>
                </div>
              ))}

              {loading && (
                <div className="flex gap-2 sm:gap-3 max-w-3xl mx-auto">
                  <div className="flex-shrink-0 w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-purple-600 flex items-center justify-center">
                    <Bot className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-white" />
                  </div>
                  <div className="bg-gray-700/80 border border-gray-600/60 px-4 py-3 rounded-2xl rounded-tl-sm">
                    <div className="flex items-center gap-2 text-gray-100">
                      <Loader2 className="w-4 h-4 animate-spin text-blue-300" />
                      <span className="text-sm font-medium text-gray-100">جاري التفكير...</span>
                    </div>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>
          )}
        </div>

        {/* Input area - rises with keyboard */}
        <div
          className="shrink-0 border-t border-gray-700/50 bg-gray-900/95 backdrop-blur-sm px-3 sm:px-4 pt-3"
          style={{
            paddingBottom: `calc(0.75rem + ${keyboardOffset}px + env(safe-area-inset-bottom, 0px))`,
          }}
        >
          <div className="max-w-3xl mx-auto flex gap-2 items-end">
            <textarea
              ref={textareaRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="اكتب رسالتك..."
              rows={1}
              disabled={loading}
              enterKeyHint="send"
              className="flex-1 resize-none bg-gray-800 border border-gray-600 rounded-xl px-4 py-3 text-white text-base placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 min-h-[48px] max-h-[120px] leading-relaxed"
            />
            <button
              type="button"
              onClick={handleSend}
              disabled={loading || !input.trim()}
              aria-label="إرسال"
              className="flex-shrink-0 w-12 h-12 flex items-center justify-center bg-blue-600 hover:bg-blue-700 active:bg-blue-800 disabled:bg-blue-600/40 disabled:cursor-not-allowed text-white rounded-xl transition-colors touch-manipulation"
            >
              {loading ? (
                <Loader2 className="w-5 h-5 animate-spin" />
              ) : (
                <Send className="w-5 h-5" />
              )}
            </button>
          </div>
          <p className="text-center text-xs text-gray-500 mt-2 pb-1 hidden sm:block">
            Enter للإرسال — Shift+Enter لسطر جديد
          </p>
        </div>
      </div>
    </div>
  );
}
