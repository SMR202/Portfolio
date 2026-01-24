"use client";

import { motion } from "framer-motion";
import {
    SiPython,
    SiCplusplus,
    SiJavascript,
    SiReact,
    SiNodedotjs,
    SiTypescript,
    SiKotlin,
    SiPostgresql,
    SiMysql,
    SiSupabase,
    SiExpo,
    SiAndroid,
    SiFirebase,
    SiExpress,
    SiSocketdotio,
    SiHtml5,
    SiCss3,
    SiNextdotjs,
} from "react-icons/si";
import { DiJava } from "react-icons/di";
import { SiTailwindcss } from "react-icons/si";
import { SiDocker } from "react-icons/si";
import { ModeToggle } from "@/components/theme-toggle";
import { PinnedHero } from "@/components/pinned-hero";
import { BentoGrid } from "@/components/bento-grid";
import { projects } from "@/lib/project-data";
import SkillArea from "@/components/skill-area";

export default function Home() {
    //     const skills = [
    //         { name: "C / C++", icon: SiCplusplus },
    //         { name: "Python", icon: SiPython },
    //         { name: "JavaScript", icon: SiJavascript },
    //         { name: "TypeScript", icon: SiTypescript },
    //         { name: "Java", icon: DiJava },
    //         { name: "Kotlin", icon: SiKotlin },
    //         { name: "HTML", icon: SiHtml5 },
    //         { name: "CSS", icon: SiCss3 },
    //         { name: "Tailwind CSS", icon: SiTailwindcss },
    //         { name: "React", icon: SiReact },
    //         { name: "Next.js", icon: SiNextdotjs },
    //         { name: "React-Native", icon: SiReact },
    //         { name: "Expo", icon: SiExpo },
    //         { name: "Android", icon: SiAndroid },
    //         { name: "Firebase", icon: SiFirebase },
    //         { name: "Node.js", icon: SiNodedotjs },
    //         { name: "Express.js", icon: SiExpress },
    //         { name: "Docker", icon: SiDocker },
    //         { name: "PostgreSQL", icon: SiPostgresql },
    //         { name: "MySQL", icon: SiMysql },
    //         { name: "Supabase", icon: SiSupabase },
    //     ];

    return (
        <div className="bg-white dark:bg-black text-black dark:text-white">
            {/* Theme Toggle - Fixed Position */}
            <div className="fixed top-6 right-6 z-50">
                <ModeToggle />
            </div>

            {/* Hero Section - Pinned with Text Transition */}
            <PinnedHero />

            {/* Projects Section - Bento Grid with Modal */}
            <BentoGrid projects={projects} />

            <SkillArea />

            {/* Skills Section
            <section className="min-h-screen py-32 px-6">
                <div className="max-w-6xl mx-auto">
                    <motion.h2
                        className="text-5xl md:text-7xl font-bold mb-20 font-sans"
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        transition={{ duration: 0.8 }}
                        viewport={{ once: true }}
                    >
                        Skills & Technologies
                    </motion.h2>

                    <div className="grid grid-cols-2 md:grid-cols-5 gap-8">
                        {skills.map((skill, index) => (
                            <motion.div
                                key={skill.name}
                                initial={{ opacity: 0, scale: 0.5 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                transition={{
                                    duration: 0.5,
                                    delay: index * 0.1,
                                }}
                                viewport={{ once: true }}
                                whileHover={{ scale: 1.1 }}
                                className="flex flex-col items-center justify-center p-8 hover:border-gray-500 dark:hover:border-gray-400 transition-all duration-300"
                            >
                                <skill.icon className="text-6xl mb-4" />
                                <span className="text-sm font-medium font-mono text-gray-600 dark:text-gray-400">
                                    {skill.name}
                                </span>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section> */}

            {/* Contact Section */}
            <section className="min-h-screen flex items-center justify-center px-6">
                <div className="max-w-4xl w-full">
                    <div className="space-y-12">
                        <motion.h2
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-100px" }}
                            transition={{
                                duration: 0.8,
                                ease: [0.25, 0.4, 0.25, 1],
                            }}
                            className="text-5xl md:text-7xl font-bold font-sans"
                        >
                            Get In Touch
                        </motion.h2>

                        <motion.p
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-100px" }}
                            transition={{
                                duration: 0.8,
                                delay: 0.2,
                                ease: [0.25, 0.4, 0.25, 1],
                            }}
                            className="text-2xl text-gray-600 dark:text-gray-400 font-sans"
                        >
                            I'm always open to discussing new projects, creative
                            ideas, or opportunities to be part of your visions.
                        </motion.p>

                        <div className="space-y-6">
                            <motion.a
                                initial={{ opacity: 0, x: -40 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true, margin: "-100px" }}
                                transition={{
                                    duration: 0.8,
                                    delay: 0.4,
                                    ease: [0.25, 0.4, 0.25, 1],
                                }}
                                href="mailto:sameeramjad202@gmail.com"
                                className="block text-3xl md:text-5xl font-bold hover:text-gray-600 dark:hover:text-gray-400 transition-colors duration-300 font-mono"
                                whileHover={{ x: 20 }}
                            >
                                sameeramjad202@gmail.com →
                            </motion.a>

                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, margin: "-100px" }}
                                transition={{
                                    duration: 0.8,
                                    delay: 0.6,
                                    ease: [0.25, 0.4, 0.25, 1],
                                }}
                                className="flex flex-wrap gap-6 pt-8"
                            >
                                <motion.a
                                    href="https://github.com/smr202"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-xl hover:underline font-sans"
                                    whileHover={{ x: 10 }}
                                >
                                    GitHub →
                                </motion.a>

                                <motion.a
                                    href="https://linkedin.com/in/sameeramjd"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-xl hover:underline font-sans"
                                    whileHover={{ x: 10 }}
                                >
                                    LinkedIn →
                                </motion.a>
                            </motion.div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="py-12 px-6 border-t border-gray-200 dark:border-gray-800">
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="max-w-6xl mx-auto text-center text-gray-600 dark:text-gray-400"
                >
                    <p className="font-sans">
                        © 2026 Sameer. Built with Next.js & Framer Motion.
                    </p>
                </motion.div>
            </footer>
        </div>
    );
}
