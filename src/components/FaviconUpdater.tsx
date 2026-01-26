"use client";
import { useEffect } from "react";
import { useTheme } from "@/context/them_contest";

export default function FaviconUpdater() {
  const { theme } = useTheme();

  useEffect(() => {
    const updateFavicon = () => {
      // Remove all existing favicon links
      const existingFavicons = document.querySelectorAll("link[rel='icon'], link[rel='shortcut icon']");
      existingFavicons.forEach((link) => link.remove());

      // Create new favicon link
      const favicon = document.createElement("link");
      favicon.rel = "icon";
      favicon.type = "image/png";
      favicon.id = "favicon";
      favicon.href = theme === "dark" ? "/images/logo_dark_mood.png" : "/images/logo.png";
      
      // Add to head
      const head = document.head || document.getElementsByTagName("head")[0];
      head.appendChild(favicon);

      // Also update apple-touch-icon
      const appleIcon = document.querySelector("link[rel='apple-touch-icon']");
      if (appleIcon) {
        appleIcon.setAttribute("href", theme === "dark" ? "/images/logo_dark_mood.png" : "/images/logo.png");
      }
    };

    // Small delay to ensure DOM is ready
    const timer = setTimeout(updateFavicon, 100);
    updateFavicon();

    return () => clearTimeout(timer);
  }, [theme]);

  return null;
}
