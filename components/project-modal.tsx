"use client";

import { useEffect, useState, useRef } from "react";
import { motion } from "framer-motion";
import {
    FaTimes,
    FaChevronLeft,
    FaChevronRight,
    FaGithub,
    FaExternalLinkAlt,
} from "react-icons/fa";
import { MacbookMockup } from "./macbook-mockup";
import { Project } from "@/lib/project-data";
import Lenis from "lenis";
import Lenis from "lenis";

interface ProjectModalProps {
    project: Project;
    onClose: () => void;
    allProjects: Project[];
    onNavigate: (project: Project) => void;
}

export function ProjectModal({
    project,
    onClose,
    allProjects,
    onNavigate,
}: ProjectModalProps) {
    const [activeTab, setActiveTab] = useState<
        "overview" | "tech" | "features" | "gallery"
    >("overview");
    const [isExpanded, setIsExpanded] = useState(false);
    const scrollRef = useRef<HTMLDivElement>(null);
    const lenisRef = useRef<Lenis | null>(null);

    // Initialize Lenis smooth scroll for modal
    useEffect(() => {
        if (!scrollRef.current) return;

        const lenis = new Lenis({
            wrapper: scrollRef.current,
            content: scrollRef.current,
            duration: 1.2,
            easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
            orientation: "vertical",
            smoothWheel: true,
        });

        lenisRef.current = lenis;

        function raf(time: number) {
            lenis.raf(time);
            requestAnimationFrame(raf);
        }

        requestAnimationFrame(raf);

        return () => {
            lenis.destroy();
        };
    }, []);

    // Keyboard controls
    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === "Escape") onClose();
            if (e.key === "ArrowLeft") handlePrevProject();
            if (e.key === "ArrowRight") handleNextProject();
        };

        window.addEventListener("keydown", handleKeyDown);
        return () => window.removeEventListener("keydown", handleKeyDown);
    }, [project]);

    // Body scroll lock
    useEffect(() => {
        document.body.style.overflow = "hidden";
        return () => {
            document.body.style.overflow = "unset";
        };
    }, []);

    const currentIndex = allProjects.findIndex((p) => p.id === project.id);
    const handlePrevProject = () => {
        if (currentIndex > 0) {
            onNavigate(allProjects[currentIndex - 1]);
            setActiveTab("overview");
        }
    };
    const handleNextProject = () => {
        if (currentIndex < allProjects.length - 1) {
            onNavigate(allProjects[currentIndex + 1]);
            setActiveTab("overview");
        }
    };

    const tabs = [
        { id: "overview", label: "Overview" },
        { id: "tech", label: "Tech Stack" },
        { id: "features", label: "Features" },
        { id: "gallery", label: "Gallery" },
    ] as const;

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md"
            onClick={onClose}
        >
            <motion.div
                initial={{ y: 100, scale: 0.95, opacity: 0 }}
                animate={{ y: 0, scale: 1, opacity: 1 }}
                exit={{ y: 100, scale: 0.95, opacity: 0 }}
                transition={{ duration: 0.3, type: "spring", damping: 25 }}
                onClick={(e) => e.stopPropagation()}
                onWheel={(e) => e.stopPropagation()}
                className="relative w-full max-w-7xl max-h-[90vh] flex bg-white dark:bg-gray-950 rounded-2xl shadow-2xl overflow-hidden"
            >
                {/* Close Button - Absolute positioned top-right */}
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 z-50 p-2 bg-white dark:bg-gray-950 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition-colors shadow-lg"
                    aria-label="Close modal"
                >
                    <FaTimes className="text-lg text-black dark:text-white" />
                </button>

                {/* Left Side - Content */}
                <div className="flex-1 flex flex-col min-w-0">
                    {/* Header */}
                    <div className="sticky top-0 z-10 bg-white dark:bg-gray-950 border-b border-gray-200 dark:border-gray-800 px-6 py-4 rounded-tl-2xl">
                        <div className="flex-1 min-w-0">
                            <h2 className="text-xl md:text-2xl font-bold font-sans text-black dark:text-white truncate">
                                {project.title}
                            </h2>
                            <p className="text-xs text-gray-500 dark:text-gray-400 font-mono mt-1">
                                {project.category} • {project.year}
                            </p>
                        </div>

                        {/* Navigation Arrows */}
                        <div className="flex items-center gap-2 mt-3">
                            <button
                                onClick={handlePrevProject}
                                disabled={currentIndex === 0}
                                className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
                                aria-label="Previous project"
                            >
                                <FaChevronLeft className="text-sm text-black dark:text-white" />
                            </button>
                            <span className="text-xs text-gray-500 dark:text-gray-400 font-mono">
                                {currentIndex + 1} / {allProjects.length}
                            </span>
                            <button
                                onClick={handleNextProject}
                                disabled={
                                    currentIndex === allProjects.length - 1
                                }
                                className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
                                aria-label="Next project"
                            >
                                <FaChevronRight className="text-sm text-black dark:text-white" />
                            </button>
                        </div>

                        {/* Tabs */}
                        <div className="flex gap-1 mt-3 overflow-x-auto">
                            {tabs.map((tab) => (
                                <button
                                    key={tab.id}
                                    onClick={() => setActiveTab(tab.id)}
                                    className={`px-3 py-1.5 text-xs font-mono rounded-lg transition-colors whitespace-nowrap ${
                                        activeTab === tab.id
                                            ? "bg-black dark:bg-white text-white dark:text-black"
                                            : "hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-600 dark:text-gray-400"
                                    }`}
                                >
                                    {tab.label}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Content */}
                    <div
                        ref={scrollRef}
                        className="overflow-y-auto flex-1 p-6"
                        onWheel={(e) => e.stopPropagation()}
                        onTouchMove={(e) => e.stopPropagation()}
                    >
                        {activeTab === "overview" && (
                            <motion.div
                                key="overview"
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.3 }}
                                className="space-y-8"
                            >
                                {/* Problem */}
                                <div className="space-y-3">
                                    <h3 className="text-xl font-bold font-sans text-black dark:text-white flex items-center gap-2">
                                        <span className="text-2xl">🎯</span>{" "}
                                        Problem
                                    </h3>
                                    <p className="text-gray-700 dark:text-gray-300 font-sans leading-relaxed">
                                        {project.problem}
                                    </p>
                                </div>

                                {/* Solution */}
                                <div className="space-y-3">
                                    <h3 className="text-xl font-bold font-sans text-black dark:text-white flex items-center gap-2">
                                        <span className="text-2xl">💡</span>{" "}
                                        Solution
                                    </h3>
                                    <p className="text-gray-700 dark:text-gray-300 font-sans leading-relaxed">
                                        {project.solution}
                                    </p>
                                </div>

                                {/* Impact */}
                                <div className="space-y-3">
                                    <h3 className="text-xl font-bold font-sans text-black dark:text-white flex items-center gap-2">
                                        <span className="text-2xl">📈</span>{" "}
                                        Impact
                                    </h3>
                                    <p className="text-gray-700 dark:text-gray-300 font-sans leading-relaxed">
                                        {project.impact}
                                    </p>
                                </div>
                            </motion.div>
                        )}

                        {activeTab === "tech" && (
                            <motion.div
                                key="tech"
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.3 }}
                                className="space-y-6"
                            >
                                <h3 className="text-2xl font-bold font-sans text-black dark:text-white mb-6">
                                    Technologies Used
                                </h3>
                                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                                    {project.tech.map((tech, index) => (
                                        <motion.div
                                            key={tech}
                                            initial={{ opacity: 0, scale: 0.9 }}
                                            animate={{ opacity: 1, scale: 1 }}
                                            transition={{
                                                duration: 0.2,
                                                delay: index * 0.05,
                                            }}
                                            className="p-4 border border-gray-300 dark:border-gray-700 rounded-xl hover:border-black dark:hover:border-white transition-colors text-center"
                                        >
                                            <p className="font-mono text-sm text-black dark:text-white">
                                                {tech}
                                            </p>
                                        </motion.div>
                                    ))}
                                </div>
                            </motion.div>
                        )}

                        {activeTab === "features" && (
                            <motion.div
                                key="features"
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.3 }}
                                className="space-y-6"
                            >
                                <h3 className="text-2xl font-bold font-sans text-black dark:text-white mb-6">
                                    Key Features
                                </h3>
                                <div className="space-y-4">
                                    {project.features.map((feature, index) => (
                                        <motion.div
                                            key={index}
                                            initial={{ opacity: 0, x: -20 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            transition={{
                                                duration: 0.3,
                                                delay: index * 0.1,
                                            }}
                                            className="flex items-start gap-3 p-4 bg-gray-50 dark:bg-gray-900 rounded-lg"
                                        >
                                            <span className="text-xl mt-0.5">
                                                ✓
                                            </span>
                                            <p className="flex-1 text-gray-700 dark:text-gray-300 font-sans">
                                                {feature}
                                            </p>
                                        </motion.div>
                                    ))}
                                </div>
                            </motion.div>
                        )}

                        {activeTab === "gallery" && (
                            <motion.div
                                key="gallery"
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.3 }}
                                className="space-y-6"
                            >
                                <h3 className="text-2xl font-bold font-sans text-black dark:text-white mb-6">
                                    Project Gallery
                                </h3>
                                {project.gallery.length > 0 ? (
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        {project.gallery.map((image, index) => (
                                            <motion.div
                                                key={index}
                                                initial={{
                                                    opacity: 0,
                                                    scale: 0.9,
                                                }}
                                                animate={{
                                                    opacity: 1,
                                                    scale: 1,
                                                }}
                                                transition={{
                                                    duration: 0.3,
                                                    delay: index * 0.1,
                                                }}
                                                className="aspect-video bg-gradient-to-br from-gray-200 to-gray-400 dark:from-gray-800 dark:to-gray-900 rounded-xl overflow-hidden"
                                            >
                                                {/* Placeholder for actual images */}
                                                <div className="flex items-center justify-center h-full">
                                                    <p className="text-gray-500 dark:text-gray-400 font-mono text-sm">
                                                        Image {index + 1}
                                                    </p>
                                                </div>
                                            </motion.div>
                                        ))}
                                    </div>
                                ) : (
                                    <div className="text-center py-12 text-gray-500 dark:text-gray-400 font-sans">
                                        No gallery images available
                                    </div>
                                )}
                            </motion.div>
                        )}
                    </div>

                    {/* Footer with CTA buttons */}
                    <div className="sticky bottom-0 bg-white dark:bg-gray-950 border-t border-gray-200 dark:border-gray-800 px-6 py-3">
                        <div className="flex flex-wrap gap-2 justify-center">
                            {project.githubUrl && (
                                <a
                                    href={project.githubUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex items-center gap-2 px-4 py-2 border border-black dark:border-white text-black dark:text-white hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition-all duration-300 rounded-lg font-sans text-sm"
                                >
                                    <FaGithub />
                                    <span>Code</span>
                                </a>
                            )}
                            {project.demoUrl && (
                                <a
                                    href={project.demoUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex items-center gap-2 px-4 py-2 bg-black dark:bg-white text-white dark:text-black hover:opacity-80 transition-all duration-300 rounded-lg font-sans text-sm"
                                >
                                    <FaExternalLinkAlt />
                                    <span>Demo</span>
                                </a>
                            )}
                        </div>
                    </div>
                </div>

                {/* Right Side - Floating MacBook */}
                <motion.div
                    className="hidden lg:flex items-center justify-center p-8 relative"
                    style={{ width: "45%" }}
                >
                    <motion.div
                        onHoverStart={() => setIsExpanded(true)}
                        onHoverEnd={() => setIsExpanded(false)}
                        onClick={() => setIsExpanded(!isExpanded)}
                        animate={{
                            scale: isExpanded ? 1.4 : 1,
                            x: isExpanded ? -150 : 0,
                            zIndex: isExpanded ? 50 : 10,
                        }}
                        transition={{
                            duration: 0.5,
                            ease: [0.34, 1.56, 0.64, 1],
                        }}
                        className="relative cursor-pointer w-full"
                    >
                        <MacbookMockup
                            demoUrl={project.demoUrl}
                            thumbnail={project.thumbnail}
                            title={project.title}
                        />

                        {/* Hover hint */}
                        <motion.div
                            animate={{
                                opacity: isExpanded ? 0 : 1,
                            }}
                            className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-black/80 text-white px-3 py-1.5 rounded-full text-xs font-mono pointer-events-none whitespace-nowrap"
                        >
                            Hover to expand
                        </motion.div>
                    </motion.div>
                </motion.div>
            </motion.div>
        </motion.div>
    );
}
