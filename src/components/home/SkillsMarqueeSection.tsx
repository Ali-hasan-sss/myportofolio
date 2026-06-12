"use client";

import { useEffect } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Sparkles, ArrowLeft } from "lucide-react";
import useSkillsStore from "@/store/useSkillsStore";
import Loader from "@/components/loader";
import InfiniteMarquee from "@/components/InfiniteMarquee";

interface Skill {
  _id: string;
  imageUrl: string;
  name: string;
  proficiency: number;
}

function SkillMarqueeCard({ skill }: { skill: Skill }) {
  return (
    <div className="mx-3 w-44 sm:w-52 shrink-0 group">
      <div className="h-full bg-gradient-to-br from-gray-100/90 dark:from-gray-800/80 to-white/90 dark:to-gray-900/80 backdrop-blur-sm border border-gray-300/80 dark:border-gray-700/50 rounded-2xl p-5 transition-all duration-300 hover:border-blue-500/50 hover:shadow-xl hover:shadow-blue-500/10">
        <div className="flex justify-center mb-4">
          <img
            src={skill.imageUrl || "/images/default.jpg"}
            alt={skill.name}
            className="w-16 h-16 object-contain group-hover:scale-110 transition-transform duration-300"
            draggable={false}
          />
        </div>
        <h3 className="text-center font-bold text-gray-900 dark:text-white mb-3 text-sm sm:text-base">
          {skill.name}
        </h3>
        <div className="w-full h-2 bg-gray-300 dark:bg-gray-700/50 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 rounded-full"
            style={{ width: `${skill.proficiency}%` }}
          />
        </div>
        <p className="text-center text-xs text-blue-600 dark:text-blue-400 mt-1.5 font-semibold">
          {skill.proficiency}%
        </p>
      </div>
    </div>
  );
}

export default function SkillsMarqueeSection() {
  const { skills, fetchSkills, loading } = useSkillsStore();

  useEffect(() => {
    fetchSkills();
  }, []);

  return (
    <section className="relative w-full py-16 md:py-20 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-blue-900/10 via-purple-900/10 to-pink-900/10" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(59,130,246,0.1),transparent_50%)]" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-8">
        <motion.div
          initial={{ y: 40, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          viewport={{ once: true }}
          className="text-center mb-10"
        >
          <div className="flex items-center justify-center gap-3 mb-3">
            <Sparkles className="w-7 h-7 text-blue-400" />
            <h2 className="text-3xl md:text-5xl font-bold bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
              My Skills
            </h2>
            <Sparkles className="w-7 h-7 text-pink-400" />
          </div>
          <p className="text-gray-600 dark:text-gray-400">
            Drag or hover to pause the carousel
          </p>
        </motion.div>

        {loading ? (
          <div className="flex justify-center py-16">
            <Loader />
          </div>
        ) : skills.length > 0 ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            viewport={{ once: true }}
          >
            <InfiniteMarquee speed={45} className="py-2">
              {skills.map((skill: Skill) => (
                <SkillMarqueeCard key={skill._id} skill={skill} />
              ))}
            </InfiniteMarquee>
          </motion.div>
        ) : null}

        <motion.div
          initial={{ y: 20, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          viewport={{ once: true }}
          className="flex justify-center mt-8"
        >
          <Link
            href="/skills"
            className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white rounded-full font-medium shadow-lg shadow-blue-500/25 transition-all hover:scale-105 active:scale-95"
          >
            View All
            <ArrowLeft className="w-4 h-4" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
