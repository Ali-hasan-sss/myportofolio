"use client";
import { useState } from "react";
import { usePathname } from "next/navigation";
import DashboardNav from "./components/navbar.tsx";
import DashboardHeader from "@/components/DashboardHeader";
import ProtectedRoute from "@/components/ProtectedRoute";

export default function DashboardLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const pathname = usePathname();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const isLoginPage = pathname === "/dashboard/login";
  const isAssistantPage = pathname === "/dashboard/assistant";

  if (isLoginPage) {
    return <>{children}</>;
  }

  return (
    <ProtectedRoute>
      <div className="h-[100dvh] bg-gradient-to-br from-gray-900 to-gray-800 overflow-hidden flex flex-col">
        <DashboardHeader
          onMenuToggle={() => setIsMenuOpen(!isMenuOpen)}
          isMenuOpen={isMenuOpen}
        />

        <div className="flex flex-1 min-h-0 relative">
          {isMenuOpen && (
            <div
              className="fixed inset-0 bg-black bg-opacity-50 z-30 lg:hidden"
              onClick={() => setIsMenuOpen(false)}
            />
          )}

          <div
            className={`${
              isMenuOpen ? "block" : "hidden"
            } lg:block lg:w-64 z-40 relative h-full min-h-0`}
          >
            <div className="h-full min-h-0 overflow-y-auto dashboard-sidebar">
              <DashboardNav />
            </div>
          </div>

          <main
            className={`flex-1 min-h-0 ${
              isAssistantPage
                ? "overflow-hidden"
                : "p-4 sm:p-6 overflow-y-auto dashboard-content"
            }`}
          >
            {isAssistantPage ? (
              children
            ) : (
              <div className="max-w-7xl mx-auto">{children}</div>
            )}
          </main>
        </div>
      </div>
    </ProtectedRoute>
  );
}
