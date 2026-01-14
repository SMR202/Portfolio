"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ProjectCard } from "./project-card";
import { ProjectModal } from "./project-modal";
import { Project } from "@/lib/project-data";

interface BentoGridProps {
    projects: Project[];
}

export function BentoGrid({ projects }: BentoGridProps) {
    const [selectedProject, setSelectedProject] = useState<Project | null>(
        null
    );

    const featuredProjects = projects.filter((p) => p.category === "featured");
    const regularProjects = projects.filter((p) => p.category !== "featured");

    return (
        <>
            <section className="py-20 px-4 sm:px-6 lg:px-8">
                <div className="max-w-7xl mx-auto">
                    {/* Section Header */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="mb-16 text-center"
                    >
                        <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold font-sans mb-6 text-black dark:text-white">
                            Featured Work
                        </h2>
                        <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-400 font-sans max-w-3xl mx-auto">
                            Crafting digital experiences that solve real
                            problems and delight users
                        </p>
                    </motion.div>

                    {/* Bento Grid */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 auto-rows-fr"
                    >
                        {/* Featured Projects (larger cards) */}
                        {featuredProjects.map((project, index) => (
                            <motion.div
                                key={project.id}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{
                                    duration: 0.5,
                                    delay: index * 0.1,
                                }}
                            >
                                <ProjectCard
                                    project={project}
                                    onClick={() => setSelectedProject(project)}
                                    featured
                                />
                            </motion.div>
                        ))}

                        {/* Regular Projects */}
                        {regularProjects.map((project, index) => (
                            <motion.div
                                key={project.id}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{
                                    duration: 0.5,
                                    delay:
                                        (featuredProjects.length + index) * 0.1,
                                }}
                            >
                                <ProjectCard
                                    project={project}
                                    onClick={() => setSelectedProject(project)}
                                />
                            </motion.div>
                        ))}
                    </motion.div>
                </div>
            </section>

            {/* Project Modal */}
            <AnimatePresence>
                {selectedProject && (
                    <ProjectModal
                        project={selectedProject}
                        onClose={() => setSelectedProject(null)}
                        allProjects={projects}
                        onNavigate={setSelectedProject}
                    />
                )}
            </AnimatePresence>
        </>
    );
}
