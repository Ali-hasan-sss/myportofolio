"use client";
import ThemeSwitcher from "../ThemeSwitcher";
import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import { RiMenu3Fill } from "react-icons/ri";
import Image from "next/image";
import { useTheme } from "@/context/them_contest";
import AdminNavAvatar from "@/components/AdminNavAvatar";

export default function NavBar() {
  const [pathName, setPathName] = useState<string | null>(null);
  const [IsOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { theme } = useTheme();

  useEffect(() => {
    setPathName(window.location.pathname);
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  const navItems = [
    { label: "Home", link: "/" },
    { label: "About", link: "/about" },
    { label: "Skills", link: "/skills" },
    { label: "Projects", link: "/my-works" },
    { label: "Contact", link: "/contact" },
  ];

  return (
    <>
      <div
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
          scrolled || IsOpen
            ? "backdrop-blur-md bg-gradient-to-r from-blue-50/90 via-purple-50/90 to-pink-50/90 dark:from-blue-900/90 dark:via-purple-900/90 dark:to-pink-900/90 shadow-sm border-b border-blue-200/50 dark:border-blue-800/50"
            : "bg-transparent border-b border-transparent shadow-none"
        }`}
      >
        <div className="px-4 md:px-12 py-2 flex items-center justify-between gap-4">
          <a href="/" className="flex items-center hover:opacity-80 transition-opacity shrink-0">
            <Image
              src={theme === "dark" ? "/images/logo_dark_mood.png" : "/images/logo.png"}
              alt="Ali Hasan Logo"
              width={60}
              height={60}
              className="object-contain"
            />
          </a>

          <ul className="hidden md:flex flex-1 justify-center space-x-6 text-lg">
            {navItems.map((item, index) => (
              <li key={index}>
                <a
                  href={item.link}
                  className={`transition-all duration-300 ${
                    pathName === item.link
                      ? "bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 dark:from-blue-400 dark:via-purple-400 dark:to-pink-400 bg-clip-text text-transparent font-semibold"
                      : "text-gray-700 dark:text-gray-300 hover:bg-gradient-to-r hover:from-blue-600 hover:via-purple-600 hover:to-pink-600 dark:hover:from-blue-400 dark:hover:via-purple-400 dark:hover:to-pink-400 hover:bg-clip-text hover:text-transparent"
                  }`}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="hidden md:flex items-center gap-3 shrink-0">
            <ThemeSwitcher />
            <AdminNavAvatar />
          </div>

          <div className="flex md:hidden items-center gap-2 shrink-0">
            <AdminNavAvatar onNavigate={() => setIsOpen(false)} />
            <button
              type="button"
              className="p-2 rounded-lg hover:bg-blue-500/20 dark:hover:bg-blue-500/20 transition"
              onClick={() => setIsOpen(!IsOpen)}
            >
              <RiMenu3Fill className="text-2xl text-gray-700 dark:text-gray-300" />
            </button>
          </div>
        </div>
      </div>

      {/* ✅ القائمة الجانبية (الهاتف) مع أنيميشن */}
      <AnimatePresence>
        {IsOpen && (
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.4, ease: "easeInOut" }}
            className="fixed top-20 backdrop-blur-md right-0 w-full bg-gradient-to-br from-blue-50/95 via-purple-50/95 to-pink-50/95 dark:from-blue-900/95 dark:via-purple-900/95 dark:to-pink-900/95 shadow-lg z-50 p-6 flex flex-col border-t border-blue-200/50 dark:border-blue-800/50"
          >
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <ThemeSwitcher />
                <AdminNavAvatar onNavigate={() => setIsOpen(false)} />
              </div>
              <button
                className="self-end text-2xl mb-6 text-gray-700 dark:text-gray-300 hover:bg-gradient-to-r hover:from-blue-600 hover:via-purple-600 hover:to-pink-600 dark:hover:from-blue-400 dark:hover:via-purple-400 dark:hover:to-pink-400 hover:bg-clip-text hover:text-transparent transition-all"
                onClick={() => setIsOpen(false)}
              >
                ✕
              </button>
            </div>

            <ul className="flex flex-col backdrop-blur-md w-full space-y-4 text-lg">
              {navItems.map((item, index) => (
                <li key={index}>
                  <a
                    href={item.link}
                    className={`block py-3 px-4 text-center rounded-lg transition-all duration-300 ${
                      pathName === item.link 
                        ? "bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 dark:from-blue-500 dark:via-purple-500 dark:to-pink-500 text-white shadow-lg shadow-blue-500/50" 
                        : "text-gray-700 dark:text-gray-300 hover:bg-gradient-to-r hover:from-blue-500/20 hover:via-purple-500/20 hover:to-pink-500/20 dark:hover:from-blue-500/20 dark:hover:via-purple-500/20 dark:hover:to-pink-500/20 hover:text-blue-600 dark:hover:text-blue-400"
                    }`}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}