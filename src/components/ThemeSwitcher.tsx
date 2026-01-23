"use client";

import { useTheme } from "../../context/them_contest";
import { motion } from "framer-motion";
import { Sun, Moon } from "lucide-react";

interface ThemeSwitcherProops {
  className?: string;
}

export default function ThemeSwitcher({ className }: ThemeSwitcherProops) {
  const { theme, toggleTheme } = useTheme();

  return (
    <div className={className}>
      <motion.button
        onClick={toggleTheme}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="relative p-2 rounded-lg bg-gray-800 dark:bg-gray-700 border border-gray-700 dark:border-gray-600 hover:bg-gray-700 dark:hover:bg-gray-600 transition-colors duration-300"
        aria-label="Toggle theme"
      >
        <motion.div
          initial={false}
          animate={{ rotate: theme === "dark" ? 0 : 180 }}
          transition={{ duration: 0.3 }}
        >
          {theme === "dark" ? (
            <Moon className="w-5 h-5 text-blue-400" />
          ) : (
            <Sun className="w-5 h-5 text-yellow-400" />
          )}
        </motion.div>
      </motion.button>
    </div>
  );
}
