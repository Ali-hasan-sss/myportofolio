"use client";

import { useCallback, useEffect, useState } from "react";

export interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

export interface Conversation {
  id: string;
  title: string;
  messages: ChatMessage[];
  createdAt: number;
  updatedAt: number;
}

const STORAGE_KEY = "assistant-conversations";

function loadStorage(): { conversations: Conversation[]; activeId: string | null } {
  if (typeof window === "undefined") {
    return { conversations: [], activeId: null };
  }
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { conversations: [], activeId: null };
    return JSON.parse(raw);
  } catch {
    return { conversations: [], activeId: null };
  }
}

function saveStorage(
  conversations: Conversation[],
  activeId: string | null
) {
  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify({ conversations, activeId })
  );
}

function generateTitle(messages: ChatMessage[]): string {
  const first = messages.find((m) => m.role === "user");
  if (!first) return "محادثة جديدة";
  return first.content.length > 40
    ? first.content.slice(0, 40) + "..."
    : first.content;
}

function createConversation(): Conversation {
  const now = Date.now();
  return {
    id: crypto.randomUUID(),
    title: "محادثة جديدة",
    messages: [],
    createdAt: now,
    updatedAt: now,
  };
}

export function useConversations() {
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const data = loadStorage();
    if (data.conversations.length === 0) {
      const first = createConversation();
      setConversations([first]);
      setActiveId(first.id);
      saveStorage([first], first.id);
    } else {
      setConversations(data.conversations);
      setActiveId(data.activeId ?? data.conversations[0].id);
    }
    setHydrated(true);
  }, []);

  const persist = useCallback(
    (convs: Conversation[], active: string | null) => {
      setConversations(convs);
      setActiveId(active);
      saveStorage(convs, active);
    },
    []
  );

  const activeConversation =
    conversations.find((c) => c.id === activeId) ?? null;

  const newConversation = useCallback(() => {
    const conv = createConversation();
    const updated = [conv, ...conversations];
    persist(updated, conv.id);
    return conv.id;
  }, [conversations, persist]);

  const selectConversation = useCallback(
    (id: string) => {
      setActiveId(id);
      saveStorage(conversations, id);
    },
    [conversations]
  );

  const deleteConversation = useCallback(
    (id: string) => {
      const updated = conversations.filter((c) => c.id !== id);
      if (updated.length === 0) {
        const conv = createConversation();
        persist([conv], conv.id);
        return;
      }
      const nextActive = activeId === id ? updated[0].id : activeId;
      persist(updated, nextActive);
    },
    [conversations, activeId, persist]
  );

  const updateMessages = useCallback(
    (id: string, messages: ChatMessage[]) => {
      const updated = conversations.map((c) =>
        c.id === id
          ? {
              ...c,
              messages,
              title: c.title === "محادثة جديدة" ? generateTitle(messages) : c.title,
              updatedAt: Date.now(),
            }
          : c
      );
      updated.sort((a, b) => b.updatedAt - a.updatedAt);
      persist(updated, id);
    },
    [conversations, persist]
  );

  return {
    hydrated,
    conversations,
    activeId,
    activeConversation,
    newConversation,
    selectConversation,
    deleteConversation,
    updateMessages,
  };
}
