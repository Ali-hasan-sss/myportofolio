"use client";
import { ExternalLink, Code, Github } from "lucide-react";
import { motion } from "framer-motion";

interface serviceCardProops {
  title: string;
  des?: string;
  image: string;
  projectUrl?: string;
  codeUrl?: string;
}

export default function ServiceCard({
  title,
  des,
  image,
  projectUrl,
  codeUrl,
}: serviceCardProops) {
  return (
    <motion.div
      whileHover={{ y: -10 }}
      transition={{ duration: 0.3 }}
      className="group relative w-full max-w-sm"
    >
      <div className="relative h-full bg-gradient-to-br from-white/80 dark:from-gray-800/80 to-gray-50/80 dark:to-gray-900/80 backdrop-blur-sm border border-gray-300 dark:border-gray-700/50 rounded-2xl overflow-hidden transition-all duration-300 hover:border-purple-500/50 dark:hover:border-purple-500/50 hover:shadow-2xl hover:shadow-purple-500/20">
        {/* Glow Effect */}
        <div className="absolute inset-0 bg-gradient-to-br from-purple-500/0 via-blue-500/0 to-pink-500/0 group-hover:from-purple-500/10 group-hover:via-blue-500/10 group-hover:to-pink-500/10 transition-all duration-300" />
        
        {/* Image Container */}
        <div className="relative h-48 md:h-56 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-t from-gray-900/80 via-transparent to-transparent z-10" />
          <img 
            src={image} 
            alt={title} 
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-gray-900/60 to-transparent z-10" />
        </div>

        {/* Content */}
        <div className="relative z-10 p-6">
          <h3 className="text-xl md:text-2xl font-bold text-gray-900 dark:text-white mb-2 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-purple-400 group-hover:via-blue-400 group-hover:to-pink-400 group-hover:bg-clip-text transition-all duration-300">
            {title}
          </h3>
          {des && (
            <p className="text-gray-600 dark:text-gray-400 text-sm mb-4 line-clamp-2">
              {des}
            </p>
          )}

          {/* Action Buttons */}
          <div className="flex flex-col gap-3 mt-6">
            {projectUrl && (
              <motion.a
                href={projectUrl}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center justify-center gap-2 px-4 py-3 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white rounded-lg font-medium transition-all duration-300 shadow-lg shadow-blue-500/30 hover:shadow-blue-500/50"
              >
                <ExternalLink className="w-4 h-4" />
                Visit Live Site
              </motion.a>
            )}
            {codeUrl && (
              <motion.a
                href={codeUrl}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center justify-center gap-2 px-4 py-3 bg-gradient-to-r from-gray-700 to-gray-800 hover:from-gray-600 hover:to-gray-700 text-white rounded-lg font-medium transition-all duration-300 border border-gray-600 hover:border-gray-500"
              >
                <Github className="w-4 h-4" />
                View Source Code
              </motion.a>
            )}
          </div>
        </div>

        {/* Decorative Elements */}
        <div className="absolute top-4 right-4 w-2 h-2 bg-purple-400 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 animate-pulse" />
        <div className="absolute top-4 right-8 w-2 h-2 bg-blue-400 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 animate-pulse" style={{ animationDelay: '0.2s' }} />
      </div>
    </motion.div>
  );
}
