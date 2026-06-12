"use client";

import { useEffect } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Briefcase, Code2, ArrowLeft, ExternalLink, Github } from "lucide-react";
import useProjectsStore from "@/store/useMyWorksStore";
import Loader from "@/components/loader";
import InfiniteMarquee from "@/components/InfiniteMarquee";

interface Project {
  _id: string;
  name: string;
  projectUrl?: string;
  codeUrl?: string;
  imagePath: string;
}

function ProjectMarqueeCard({ project }: { project: Project }) {
  return (
    <div className="mx-3 w-72 sm:w-80 shrink-0 group">
      <div className="bg-gradient-to-br from-white/90 dark:from-gray-800/80 to-gray-50/90 dark:to-gray-900/80 backdrop-blur-sm border border-gray-300/80 dark:border-gray-700/50 rounded-2xl overflow-hidden transition-all duration-300 hover:border-purple-500/50 hover:shadow-xl hover:shadow-purple-500/10">
        <div className="relative h-40 overflow-hidden">
          <img
            src={project.imagePath || "/default-image.jpg"}
            alt={project.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            draggable={false}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-gray-900/70 to-transparent" />
          <h3 className="absolute bottom-3 right-3 left-3 text-lg font-bold text-white truncate">
            {project.name}
          </h3>
        </div>
        <div className="p-4 flex gap-2">
          {project.projectUrl && (
            <a
              href={project.projectUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="flex-1 flex items-center justify-center gap-1.5 py-2 text-xs sm:text-sm bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              Live Site
            </a>
          )}
          {project.codeUrl && (
            <a
              href={project.codeUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="flex-1 flex items-center justify-center gap-1.5 py-2 text-xs sm:text-sm bg-gray-700 hover:bg-gray-600 text-white rounded-lg transition-colors"
            >
              <Github className="w-3.5 h-3.5" />
              Code
            </a>
          )}
        </div>
      </div>
    </div>
  );
}

export default function ProjectsMarqueeSection() {
  const { projects, fetchProjects, loading } = useProjectsStore();

  useEffect(() => {
    fetchProjects();
  }, []);

  return (
    <section className="relative w-full py-16 md:py-20 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-purple-900/10 via-blue-900/10 to-pink-900/10" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_50%,rgba(147,51,234,0.1),transparent_50%)]" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-8">
        <motion.div
          initial={{ y: 40, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          viewport={{ once: true }}
          className="text-center mb-10"
        >
          <div className="flex items-center justify-center gap-3 mb-3">
            <Briefcase className="w-7 h-7 text-purple-400" />
            <h2 className="text-3xl md:text-5xl font-bold bg-gradient-to-r from-purple-400 via-blue-400 to-pink-400 bg-clip-text text-transparent">
              My Projects
            </h2>
            <Code2 className="w-7 h-7 text-blue-400" />
          </div>
          <p className="text-gray-600 dark:text-gray-400">
            Drag or hover to pause the carousel
          </p>
        </motion.div>

        {loading ? (
          <div className="flex justify-center py-16">
            <Loader />
          </div>
        ) : projects.length > 0 ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            viewport={{ once: true }}
          >
            <InfiniteMarquee speed={40} direction="right" className="py-2">
              {projects.map((project: Project) => (
                <ProjectMarqueeCard key={project._id} project={project} />
              ))}
            </InfiniteMarquee>
          </motion.div>
        ) : (
          <p className="text-center text-gray-500 py-10">No projects yet</p>
        )}

        <motion.div
          initial={{ y: 20, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          viewport={{ once: true }}
          className="flex justify-center mt-8"
        >
          <Link
            href="/my-works"
            className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white rounded-full font-medium shadow-lg shadow-purple-500/25 transition-all hover:scale-105 active:scale-95"
          >
            View All
            <ArrowLeft className="w-4 h-4" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
