"use client";

import React, { useEffect } from "react";
import { motion } from "framer-motion";
import useSkillsStore from "@/store/useSkillsStore";
import Loader from "@/components/loader";
import { Sparkles } from "lucide-react";

interface skill {
  _id: string;
  imageUrl: string;
  name: string;
  proficiency: number;
}

export default function Skills() {
  const { skills, fetchSkills, loading } = useSkillsStore();

  useEffect(() => {
    fetchSkills();
  }, []);

  return (
    <section className="relative w-full min-h-screen py-16 md:py-24 overflow-hidden overflow-x-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-900/10 via-purple-900/10 to-pink-900/10" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(59,130,246,0.1),transparent_50%)]" />
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-8">
        {/* Header */}
        <motion.div
          initial={{ y: -50, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12 md:mb-16"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <Sparkles className="w-8 h-8 md:w-10 md:h-10 text-blue-400" />
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
              My Skills
            </h1>
            <Sparkles className="w-8 h-8 md:w-10 md:h-10 text-pink-400" />
          </div>
          <p className="text-gray-600 dark:text-gray-400 text-lg md:text-xl max-w-2xl mx-auto">
            Technologies and tools I work with
          </p>
        </motion.div>

        {loading && (
          <div className="flex justify-center py-20">
            <Loader />
          </div>
        )}

        {/* Skills Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-8">
          {skills.map((skill: skill, index: number) => (
            <motion.div
              key={skill._id}
              initial={{ y: 50, opacity: 0, scale: 0.9 }}
              whileInView={{ y: 0, opacity: 1, scale: 1 }}
              transition={{ 
                duration: 0.5, 
                delay: index * 0.1,
                type: "spring",
                stiffness: 100
              }}
              viewport={{ once: true }}
              whileHover={{ y: -10, scale: 1.05 }}
              className="group relative"
            >
              <div className="relative h-full bg-gradient-to-br from-gray-100/80 dark:from-gray-800/50 to-white/80 dark:to-gray-900/50 backdrop-blur-sm border border-gray-300 dark:border-gray-700/50 rounded-2xl p-6 md:p-8 transition-all duration-300 hover:border-blue-500/50 dark:hover:border-blue-500/50 hover:shadow-2xl hover:shadow-blue-500/20">
                {/* Glow Effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/0 via-purple-500/0 to-pink-500/0 group-hover:from-blue-500/10 group-hover:via-purple-500/10 group-hover:to-pink-500/10 rounded-2xl transition-all duration-300" />
                
                {/* Skill Icon */}
                <div className="relative z-10 flex justify-center mb-6">
                  <div className="relative">
                    <div className="absolute inset-0 bg-gradient-to-br from-blue-400/20 to-purple-400/20 rounded-xl blur-xl group-hover:blur-2xl transition-all duration-300" />
                    <img
                      src={skill.imageUrl || "/images/default.jpg"}
                      alt={skill.name}
                      className="relative w-20 h-20 md:w-24 md:h-24 object-contain mx-auto filter drop-shadow-lg group-hover:scale-110 transition-transform duration-300"
                    />
                  </div>
                </div>

                {/* Skill Name */}
                <h3 className="relative z-10 text-xl md:text-2xl font-bold text-gray-900 dark:text-white text-center mb-6 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-blue-400 group-hover:via-purple-400 group-hover:to-pink-400 group-hover:bg-clip-text transition-all duration-300">
                  {skill.name}
                </h3>

                {/* Proficiency Bar */}
                <div className="relative z-10">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm text-gray-600 dark:text-gray-400 font-medium">Proficiency</span>
                    <span className="text-sm font-bold text-blue-600 dark:text-blue-400">{skill.proficiency}%</span>
                  </div>
                  <div className="relative w-full h-3 bg-gray-300 dark:bg-gray-700/50 rounded-full overflow-hidden backdrop-blur-sm">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.proficiency}%` }}
                      transition={{ 
                        duration: 1, 
                        delay: index * 0.1 + 0.3,
                        ease: "easeOut"
                      }}
                      viewport={{ once: true }}
                      className="absolute top-0 left-0 h-full bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 rounded-full shadow-lg shadow-blue-500/50"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-shimmer" />
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
