"use client";
import { useEffect } from "react";
import Mywork from "./my-works/page";
import About from "./about/page";
import Skills from "./skills/page";
import ContactForm from "./contact/page";
import useProjectsStore from "@/store/useMyWorksStore";
import { Code, Terminal, Rocket } from "lucide-react";
import TriangleGrid from "@/components/TriangleGrid";

export default function Home() {
  const { fetchProjects } = useProjectsStore();

  useEffect(() => {
    fetchProjects();
  }, []);

  return (
    <div className="flex flex-col items-center justify-center gap-0 w-full overflow-x-hidden">
      {/* Hero Section */}
      <section className="relative w-full min-h-[calc(100vh-72px)] flex items-center justify-center overflow-hidden" style={{ overflow: "hidden" }}>
        {/* Triangle Grid Background - يمتد خارج الهيرو */}
        <div className="absolute inset-0 overflow-hidden" style={{ width: "120%", height: "120%", left: "-10%", top: "-10%" }}>
          <TriangleGrid />
        </div>
        
        {/* Background Gradient - بدون animate-pulse */}
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50/50 dark:from-blue-900/20 via-purple-50/50 dark:via-purple-900/20 to-pink-50/50 dark:to-pink-900/20" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(59,130,246,0.15),transparent_50%)] dark:bg-[radial-gradient(circle_at_50%_50%,rgba(59,130,246,0.1),transparent_50%)]" />
        
        <div className="relative z-20 text-center px-4 md:px-8 max-w-5xl mx-auto backdrop-blur-sm bg-white/5 dark:bg-black/5 rounded-2xl p-8 md:p-12">
          <div className="flex justify-center gap-4 mb-6">
            <Code className="w-12 h-12 md:w-16 md:h-16 text-blue-600 dark:text-blue-400" />
            <Terminal className="w-12 h-12 md:w-16 md:h-16 text-purple-600 dark:text-purple-400" />
            <Rocket className="w-12 h-12 md:w-16 md:h-16 text-pink-600 dark:text-pink-400" />
          </div>
          
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 dark:from-blue-400 dark:via-purple-400 dark:to-pink-400 bg-clip-text text-transparent">
            JavaScript Developer
          </h1>
          
          <p className="text-lg md:text-xl text-gray-800 dark:text-gray-300 mb-8 max-w-2xl mx-auto leading-relaxed font-medium">
            Building modern, scalable web applications with cutting-edge technologies
          </p>
          
          <div className="flex flex-wrap justify-center gap-4">
            <span className="px-4 py-2 bg-blue-100 dark:bg-blue-500/20 backdrop-blur-sm border border-blue-500/50 dark:border-blue-400/30 rounded-full text-blue-700 dark:text-blue-300 text-sm font-semibold shadow-sm">
              React
            </span>
            <span className="px-4 py-2 bg-purple-100 dark:bg-purple-500/20 backdrop-blur-sm border border-purple-500/50 dark:border-purple-400/30 rounded-full text-purple-700 dark:text-purple-300 text-sm font-semibold shadow-sm">
              Next.js
            </span>
            <span className="px-4 py-2 bg-pink-100 dark:bg-pink-500/20 backdrop-blur-sm border border-pink-500/50 dark:border-pink-400/30 rounded-full text-pink-700 dark:text-pink-300 text-sm font-semibold shadow-sm">
              TypeScript
            </span>
            <span className="px-4 py-2 bg-green-100 dark:bg-green-500/20 backdrop-blur-sm border border-green-500/50 dark:border-green-400/30 rounded-full text-green-700 dark:text-green-300 text-sm font-semibold shadow-sm">
              Node.js
            </span>
          </div>
        </div>
      </section>

      {/* Sections */}
      <div className="w-full overflow-hidden">
        <About />
      </div>

      <div className="w-full overflow-hidden">
        <Mywork />
      </div>

      <div className="w-full overflow-hidden">
        <Skills />
      </div>

      <div className="w-full overflow-hidden">
        <ContactForm />
      </div>
    </div>
  );
}
