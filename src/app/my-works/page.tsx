"use client";

import React, { useEffect } from "react";
import { motion } from "framer-motion";
import useProjectsStore from "@/store/useMyWorksStore";
import ServiceCard from "@/components/cards/serviceCard";
import Loader from "@/components/loader";
import { Briefcase, Code2 } from "lucide-react";

interface project {
  _id: string;
  name: string;
  projectUrl?: string;
  codeUrl?: string;
  imagePath: string;
}

export default function Mywork() {
  const { projects, fetchProjects, loading } = useProjectsStore();

  useEffect(() => {
    fetchProjects();
  }, []);

  return (
    <section className="relative w-full min-h-screen py-16 md:py-24 overflow-hidden overflow-x-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-gradient-to-br from-purple-900/10 via-blue-900/10 to-pink-900/10" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_50%,rgba(147,51,234,0.1),transparent_50%)]" />
      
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
            <Briefcase className="w-8 h-8 md:w-10 md:h-10 text-purple-400" />
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold bg-gradient-to-r from-purple-400 via-blue-400 to-pink-400 bg-clip-text text-transparent">
              My Projects
            </h1>
            <Code2 className="w-8 h-8 md:w-10 md:h-10 text-blue-400" />
          </div>
          <p className="text-gray-600 dark:text-gray-400 text-lg md:text-xl max-w-2xl mx-auto">
            A collection of my recent work and projects
          </p>
        </motion.div>

        {loading && (
          <div className="flex justify-center py-20">
            <Loader />
          </div>
        )}

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
          {projects.map((project: project, index: number) => (
            <motion.div
              key={project._id}
              initial={{ y: 50, opacity: 0, scale: 0.9 }}
              whileInView={{ y: 0, opacity: 1, scale: 1 }}
              transition={{ 
                duration: 0.6, 
                delay: index * 0.15,
                type: "spring",
                stiffness: 100
              }}
              viewport={{ once: true }}
              className="flex justify-center"
            >
              <ServiceCard
                title={project.name}
                image={project.imagePath || "/default-image.jpg"}
                projectUrl={project.projectUrl}
                codeUrl={project.codeUrl}
              />
            </motion.div>
          ))}
        </div>

        {!loading && projects.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-20"
          >
            <p className="text-gray-600 dark:text-gray-400 text-lg">No projects available yet</p>
          </motion.div>
        )}
      </div>
    </section>
  );
}
