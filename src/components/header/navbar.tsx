"use client";
import ThemeSwitcher from "../ThemeSwitcher";
import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import { RiMenu3Fill } from "react-icons/ri";

export default function NavBar() {
  const [pathName, setPathName] = useState<string | null>(null);
  const [IsOpen, setIsOpen] = useState(false);
  useEffect(() => {
    setPathName(window.location.pathname); // يتم التحديث بعد تحميل الصفحة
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
      {/* ✅ Navbar ثابت في الأعلى */}
      <div className="fixed top-0 left-0 w-full backdrop-blur-md bg-gradient-to-r from-blue-50/90 via-purple-50/90 to-pink-50/90 dark:from-blue-900/90 dark:via-purple-900/90 dark:to-pink-900/90 shadow-sm z-50 border-b border-blue-200/50 dark:border-blue-800/50">
        <div className="px-4 md:px-12 py-4 flex items-center justify-between">
          <h1 className="font-bold text-3xl bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 dark:from-blue-400 dark:via-purple-400 dark:to-pink-400 bg-clip-text text-transparent">
            Ali <span className="bg-gradient-to-r from-pink-600 via-purple-600 to-blue-600 dark:from-pink-400 dark:via-purple-400 dark:to-blue-400 bg-clip-text text-transparent">Hasan</span>
          </h1>

          {/* ✅ مبدّل الثيم */}
          <ThemeSwitcher className="hidden md:block" />

          {/* ✅ الروابط للشاشات الكبيرة */}
          <ul className="hidden md:flex space-x-6 text-lg">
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

          {/* ✅ زر القائمة (الهاتف) */}
          <button
            type="button"
            className="md:hidden p-2 rounded-lg hover:bg-blue-500/20 dark:hover:bg-blue-500/20 transition"
            onClick={() => setIsOpen(!IsOpen)}
          >
            <RiMenu3Fill className="text-2xl text-gray-700 dark:text-gray-300" />
          </button>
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
            {/* ✅ مبدّل الثيم داخل القائمة الجانبية */}
            <div className="flex items-center justify-between ">
              <ThemeSwitcher />
              <button
                className="self-end text-2xl mb-6 text-gray-700 dark:text-gray-300 hover:bg-gradient-to-r hover:from-blue-600 hover:via-purple-600 hover:to-pink-600 dark:hover:from-blue-400 dark:hover:via-purple-400 dark:hover:to-pink-400 hover:bg-clip-text hover:text-transparent transition-all"
                onClick={() => setIsOpen(false)}
              >
                ✕
              </button>
            </div>

            {/* روابط القائمة الجانبية */}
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
