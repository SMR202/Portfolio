"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "framer-motion";

// Register plugin
if (typeof window !== "undefined") {
    gsap.registerPlugin(ScrollTrigger);
}

interface Project {
    id: number;
    title: string;
    description: string;
    tech: string[];
    demoUrl: string;
}

interface HorizontalProjectsProps {
    projects: Project[];
}

export function HorizontalProjects({ projects }: HorizontalProjectsProps) {
    const containerRef = useRef<HTMLDivElement>(null);
    const scrollContainerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const container = containerRef.current;
        const scrollContainer = scrollContainerRef.current;

        if (!container || !scrollContainer) return;

        // Small delay to ensure Lenis is initialized
        const timer = setTimeout(() => {
            const ctx = gsap.context(() => {
                // Get all project cards
                const cards = scrollContainer.children;
                const totalWidth = scrollContainer.scrollWidth;
                const windowWidth = window.innerWidth;

                // Calculate scroll distance
                const scrollDistance = totalWidth - windowWidth;

                console.log("ScrollTrigger Debug:", {
                    totalWidth,
                    windowWidth,
                    scrollDistance,
                    cardsCount: cards.length,
                });

                // Create horizontal scroll animation
                gsap.to(scrollContainer, {
                    x: () => -scrollDistance,
                    ease: "none",
                    force3D: true, // GPU acceleration
                    scrollTrigger: {
                        trigger: container,
                        start: "top top",
                        end: () => `+=${scrollDistance + windowWidth}`,
                        scrub: 0.5, // Reduced for smoother 60fps performance
                        pin: true,
                        anticipatePin: 1,
                        invalidateOnRefresh: true,
                    },
                });
            }, container);

            return () => ctx.revert();
        }, 500);

        return () => {
            clearTimeout(timer);
        };
    }, []);

    return (
        <div ref={containerRef} className="relative h-screen overflow-hidden">
            <div className="absolute top-8 left-6 z-10">
                <h2 className="text-5xl md:text-7xl font-bold font-sans text-black dark:text-white">
                    Featured Projects
                </h2>
            </div>

            <div
                ref={scrollContainerRef}
                className="flex h-full items-center gap-8 px-6"
                style={{
                    width: "max-content",
                    willChange: "transform", // GPU acceleration hint
                }}
            >
                {projects.map((project, index) => (
                    <motion.div
                        key={project.id}
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5, delay: index * 0.1 }}
                        className="group relative w-[90vw] md:w-[70vw] lg:w-[50vw] flex-shrink-0"
                    >
                        <div className="relative overflow-hidden">
                            {/* MacBook Mockup Container */}
                            <div className="relative aspect-[16/10] bg-gray-100 dark:bg-gray-900 rounded-lg shadow-2xl border-8 border-gray-800 dark:border-gray-700">
                                <div className="absolute inset-0 bg-gradient-to-br from-gray-200 to-gray-300 dark:from-gray-800 dark:to-gray-900 flex items-center justify-center">
                                    <div className="text-center space-y-4 p-8">
                                        <h3 className="text-3xl font-bold font-sans">
                                            {project.title}
                                        </h3>
                                        <p className="text-lg text-gray-600 dark:text-gray-400 font-sans">
                                            {project.description}
                                        </p>
                                        <div className="flex flex-wrap gap-2 justify-center">
                                            {project.tech.map((tech) => (
                                                <span
                                                    key={tech}
                                                    className="px-4 py-2 border border-black dark:border-white text-sm font-mono"
                                                >
                                                    {tech}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                </div>

                                {/* Hover overlay with demo preview */}
                                <motion.div
                                    className="absolute inset-0 bg-black/90 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                                    initial={false}
                                >
                                    <div className="text-white text-center space-y-4">
                                        <div className="text-6xl">▶</div>
                                        <p className="text-xl font-sans">
                                            View Demo
                                        </p>
                                    </div>
                                </motion.div>
                            </div>

                            {/* MacBook base */}
                            <div className="h-4 bg-gray-800 dark:bg-gray-700 rounded-b-lg mx-auto w-3/4 shadow-xl"></div>
                        </div>
                    </motion.div>
                ))}

                {/* Spacer at the end */}
                <div className="w-[50vw] flex-shrink-0" />
            </div>

            {/* Scroll Indicator */}
            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-center">
                <p className="text-sm text-gray-500 dark:text-gray-400 font-mono">
                    Scroll to explore →
                </p>
            </div>
        </div>
    );
}
