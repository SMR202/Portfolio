"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Project } from "@/lib/project-data";

interface ProjectCardProps {
    project: Project;
    onClick: () => void;
    featured?: boolean;
}

export function ProjectCard({
    project,
    onClick,
    featured = false,
}: ProjectCardProps) {
    return (
        <motion.div
            onClick={onClick}
            className={`group relative cursor-pointer overflow-hidden rounded-2xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 ${
                featured ? "col-span-2 row-span-2" : ""
            }`}
            whileHover={{ y: -8 }}
            transition={{ duration: 0.3 }}
            style={{ willChange: "transform" }}
        >
            {/* Card Content */}
            <div className="relative h-full flex flex-col">
                {/* Image Container */}
                <div
                    className={`relative overflow-hidden ${
                        featured ? "h-72" : "h-48"
                    }`}
                >
                    {/* Actual thumbnail or gradient fallback */}
                    {project.thumbnail ? (
                        <Image
                            src={project.thumbnail}
                            alt={project.title}
                            fill
                            className="object-cover"
                            sizes={
                                featured
                                    ? "(max-width: 768px) 100vw, 50vw"
                                    : "(max-width: 768px) 100vw, 25vw"
                            }
                        />
                    ) : (
                        <>
                            {/* Placeholder gradient if no image */}
                            <div className="absolute inset-0 bg-gradient-to-br from-gray-200 via-gray-300 to-gray-400 dark:from-gray-800 dark:via-gray-900 dark:to-black" />

                            {/* Project icon */}
                            <div className="absolute inset-0 flex items-center justify-center">
                                <div className="text-center space-y-2 p-6">
                                    <div className="text-5xl opacity-30">
                                        {project.category === "featured" &&
                                            "⭐"}
                                        {project.category === "web" && "🌐"}
                                        {project.category === "automation" &&
                                            "⚙️"}
                                        {project.category === "tool" && "🛠️"}
                                        {project.category === "coming-soon" &&
                                            "🚀"}
                                        {project.category === "game" && "🎮"}
                                    </div>
                                    <p className="text-xs text-gray-500 dark:text-gray-400 font-mono">
                                        {project.year}
                                    </p>
                                </div>
                            </div>
                        </>
                    )}

                    {/* Hover Overlay */}
                    <motion.div
                        className="absolute inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                        initial={false}
                    >
                        <div className="text-white text-center space-y-3">
                            <motion.div
                                initial={{ scale: 0.8, opacity: 0 }}
                                whileHover={{ scale: 1, opacity: 1 }}
                                className="text-4xl"
                            >
                                👁️
                            </motion.div>
                            <p className="text-lg font-semibold font-sans">
                                View Case Study
                            </p>
                        </div>
                    </motion.div>

                    {/* Category Badge */}
                    <div className="absolute top-4 right-4 z-10">
                        <span className="px-3 py-1 bg-black/80 dark:bg-white/80 text-white dark:text-black text-xs font-mono rounded-full backdrop-blur-sm">
                            {project.category}
                        </span>
                    </div>
                </div>

                {/* Text Content */}
                <div
                    className={`flex-1 p-6 flex flex-col ${
                        featured ? "space-y-4" : "space-y-3"
                    }`}
                >
                    <div className="flex-1">
                        <h3
                            className={`font-bold font-sans text-black dark:text-white mb-2 ${
                                featured ? "text-2xl md:text-3xl" : "text-xl"
                            }`}
                        >
                            {project.title}
                        </h3>
                        <p
                            className={`text-gray-600 dark:text-gray-400 font-sans ${
                                featured ? "text-base" : "text-sm"
                            } line-clamp-2`}
                        >
                            {project.shortDesc}
                        </p>
                    </div>

                    {/* Tech Stack */}
                    <div className="flex flex-wrap gap-2">
                        {project.tech.slice(0, featured ? 5 : 3).map((tech) => (
                            <span
                                key={tech}
                                className="px-3 py-1 text-xs font-mono border border-gray-300 dark:border-gray-700 rounded-md hover:border-black dark:hover:border-white transition-colors"
                            >
                                {tech}
                            </span>
                        ))}
                        {project.tech.length > (featured ? 5 : 3) && (
                            <span className="px-3 py-1 text-xs font-mono text-gray-500 dark:text-gray-400">
                                +{project.tech.length - (featured ? 5 : 3)} more
                            </span>
                        )}
                    </div>
                </div>
            </div>

            {/* Hover Glow Effect */}
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
                <div
                    className="absolute inset-0 rounded-2xl"
                    style={{
                        boxShadow:
                            "0 0 40px rgba(0,0,0,0.3), inset 0 0 60px rgba(255,255,255,0.05)",
                    }}
                />
            </div>
        </motion.div>
    );
}
