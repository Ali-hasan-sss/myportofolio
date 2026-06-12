"use client";

import { usePathname } from "next/navigation";
import NavBar from "@/components/header/navbar";
import Footer from "@/components/footer";
import VisitorAssistant from "@/components/visitor-assistant/VisitorAssistant";

export function ConditionalNavBar() {
  const pathname = usePathname();
  if (pathname?.startsWith("/dashboard")) return null;
  return <NavBar />;
}

export function ConditionalFooter() {
  const pathname = usePathname();
  if (pathname?.startsWith("/dashboard")) return null;
  return <Footer />;
}

export function ConditionalVisitorAssistant() {
  const pathname = usePathname();
  if (pathname?.startsWith("/dashboard")) return null;
  return <VisitorAssistant />;
}
