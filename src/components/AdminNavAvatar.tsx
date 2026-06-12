"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { LayoutDashboard } from "lucide-react";
import { getAuthToken } from "@/utils/auth";

interface AdminUser {
  username: string;
}

export default function AdminNavAvatar({ onNavigate }: { onNavigate?: () => void }) {
  const [user, setUser] = useState<AdminUser | null>(null);

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const stored = localStorage.getItem("user");
        if (stored) {
          const parsed = JSON.parse(stored);
          if (parsed?.username) {
            setUser({ username: parsed.username });
          }
        }

        const token = getAuthToken();
        const response = await fetch("/api/auth/verify", {
          credentials: "include",
          headers: token ? { Authorization: `Bearer ${token}` } : {},
        });

        if (response.ok) {
          const data = await response.json();
          if (data.success && data.user?.username) {
            setUser({ username: data.user.username });
            localStorage.setItem("user", JSON.stringify(data.user));
            return;
          }
        }

        setUser(null);
        localStorage.removeItem("user");
      } catch {
        setUser(null);
      }
    };

    checkAuth();
  }, []);

  if (!user) return null;

  const initial = user.username.charAt(0).toUpperCase();

  return (
    <Link
      href="/dashboard"
      onClick={onNavigate}
      title="Go to Dashboard"
      className="group flex items-center gap-2 pl-1 pr-2 py-1 rounded-full border border-blue-500/30 dark:border-blue-400/30 bg-blue-500/10 dark:bg-blue-500/20 hover:bg-blue-500/20 dark:hover:bg-blue-500/30 transition-all duration-200 hover:scale-105 active:scale-95"
    >
      <span className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-blue-600 to-purple-600 text-white font-bold text-sm shadow-md ring-2 ring-white/80 dark:ring-gray-900/80">
        {initial}
        <span className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full bg-green-500 border-2 border-white dark:border-gray-900" />
      </span>
      <span className="hidden lg:flex items-center gap-1.5 text-sm font-medium text-gray-700 dark:text-gray-200 group-hover:text-blue-600 dark:group-hover:text-blue-400">
        <LayoutDashboard className="w-4 h-4" />
        Dashboard
      </span>
    </Link>
  );
}
