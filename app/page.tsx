"use client";

import { motion } from "framer-motion";
import {
    FaGithub,
    FaLinkedin,
    FaEnvelope,
    FaFileDownload,
} from "react-icons/fa";
import {
    SiPython,
    SiCplusplus,
    SiJavascript,
    SiReact,
    SiNodedotjs,
    SiDocker,
    SiKubernetes,
    SiTensorflow,
    SiPytorch,
    SiTypescript,
} from "react-icons/si";
import { DiJava } from "react-icons/di";

export default function Home() {
    const projects = [
        {
            id: 1,
            title: "AI Automation Platform",
            description: "Automated workflow system using machine learning",
            tech: ["Python", "TensorFlow", "Docker"],
            demoUrl: "#",
        },
        {
            id: 2,
            title: "Real-Time Analytics Dashboard",
            description: "Live data visualization with WebSocket integration",
            tech: ["React", "Node.js", "D3.js"],
            demoUrl: "#",
        },
        {
            id: 3,
            title: "Cloud Infrastructure Manager",
            description: "Kubernetes-based deployment automation",
            tech: ["Go", "Kubernetes", "AWS"],
            demoUrl: "#",
        },
    ];

    const skills = [
        { name: "Python", icon: SiPython },
        { name: "C++", icon: SiCplusplus },
        { name: "Java", icon: DiJava },
        { name: "JavaScript", icon: SiJavascript },
        { name: "TypeScript", icon: SiTypescript },
        { name: "React", icon: SiReact },
        { name: "Node.js", icon: SiNodedotjs },
        { name: "Docker", icon: SiDocker },
        { name: "Kubernetes", icon: SiKubernetes },
        { name: "TensorFlow", icon: SiTensorflow },
        { name: "PyTorch", icon: SiPytorch },
    ];

    return (
        <div className="bg-white dark:bg-black text-black dark:text-white">
            {/* Hero Section */}
            <section className="min-h-screen flex items-center justify-center px-6">
                <div className="max-w-6xl w-full">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        className="space-y-8"
                    >
                        <motion.h1
                            className="text-7xl md:text-9xl font-bold tracking-tight"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.2 }}
                        >
                            Sameer
                        </motion.h1>

                        <motion.p
                            className="text-2xl md:text-4xl text-gray-600 dark:text-gray-400 font-light"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.4 }}
                        >
                            Software Developer & Automation Expert
                        </motion.p>

                        <motion.div
                            className="flex flex-wrap gap-4 pt-8"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.6 }}
                        >
                            <a
                                href="https://github.com/sameer"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center gap-2 px-6 py-3 border-2 border-black dark:border-white hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition-all duration-300"
                            >
                                <FaGithub className="text-xl" />
                                <span>GitHub</span>
                            </a>

                            <a
                                href="https://linkedin.com/in/sameer"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center gap-2 px-6 py-3 border-2 border-black dark:border-white hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition-all duration-300"
                            >
                                <FaLinkedin className="text-xl" />
                                <span>LinkedIn</span>
                            </a>

                            <a
                                href="mailto:sameer@example.com"
                                className="flex items-center gap-2 px-6 py-3 border-2 border-black dark:border-white hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition-all duration-300"
                            >
                                <FaEnvelope className="text-xl" />
                                <span>Email</span>
                            </a>

                            <a
                                href="/resume.pdf"
                                download
                                className="flex items-center gap-2 px-6 py-3 bg-black text-white dark:bg-white dark:text-black hover:opacity-80 transition-all duration-300"
                            >
                                <FaFileDownload className="text-xl" />
                                <span>Resume</span>
                            </a>
                        </motion.div>
                    </motion.div>
                </div>
            </section>

            {/* Projects Section */}
            <section className="min-h-screen py-32 px-6">
                <div className="max-w-6xl mx-auto">
                    <motion.h2
                        className="text-5xl md:text-7xl font-bold mb-20"
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        transition={{ duration: 0.8 }}
                        viewport={{ once: true }}
                    >
                        Featured Projects
                    </motion.h2>

                    <div className="space-y-32">
                        {projects.map((project, index) => (
                            <motion.div
                                key={project.id}
                                initial={{ opacity: 0, y: 50 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{
                                    duration: 0.8,
                                    delay: index * 0.2,
                                }}
                                viewport={{ once: true }}
                                className="group"
                            >
                                <div className="relative overflow-hidden">
                                    {/* MacBook Mockup Container */}
                                    <div className="relative aspect-[16/10] bg-gray-100 dark:bg-gray-900 rounded-lg shadow-2xl border-8 border-gray-800 dark:border-gray-700">
                                        <div className="absolute inset-0 bg-gradient-to-br from-gray-200 to-gray-300 dark:from-gray-800 dark:to-gray-900 flex items-center justify-center">
                                            <div className="text-center space-y-4 p-8">
                                                <h3 className="text-3xl font-bold">
                                                    {project.title}
                                                </h3>
                                                <p className="text-lg text-gray-600 dark:text-gray-400">
                                                    {project.description}
                                                </p>
                                                <div className="flex flex-wrap gap-2 justify-center">
                                                    {project.tech.map(
                                                        (tech) => (
                                                            <span
                                                                key={tech}
                                                                className="px-4 py-2 border border-black dark:border-white text-sm"
                                                            >
                                                                {tech}
                                                            </span>
                                                        )
                                                    )}
                                                </div>
                                            </div>
                                        </div>

                                        {/* Hover overlay with demo preview */}
                                        <motion.div
                                            className="absolute inset-0 bg-black/90 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                                            initial={false}
                                        >
                                            <div className="text-white text-center space-y-4">
                                                <div className="text-6xl">
                                                    ▶
                                                </div>
                                                <p className="text-xl">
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
                    </div>
                </div>
            </section>

            {/* Skills Section */}
            <section className="min-h-screen py-32 px-6 bg-gray-50 dark:bg-gray-950">
                <div className="max-w-6xl mx-auto">
                    <motion.h2
                        className="text-5xl md:text-7xl font-bold mb-20"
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
                                className="flex flex-col items-center justify-center p-8 bg-white dark:bg-black border-2 border-gray-200 dark:border-gray-800 hover:border-black dark:hover:border-white transition-all duration-300"
                            >
                                <skill.icon className="text-6xl mb-4" />
                                <span className="text-sm font-medium">
                                    {skill.name}
                                </span>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Contact Section */}
            <section className="min-h-screen flex items-center justify-center px-6">
                <div className="max-w-4xl w-full">
                    <motion.div
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        transition={{ duration: 0.8 }}
                        viewport={{ once: true }}
                        className="space-y-12"
                    >
                        <h2 className="text-5xl md:text-7xl font-bold">
                            Get In Touch
                        </h2>

                        <p className="text-2xl text-gray-600 dark:text-gray-400">
                            I'm always open to discussing new projects, creative
                            ideas, or opportunities to be part of your visions.
                        </p>

                        <div className="space-y-6">
                            <motion.a
                                href="mailto:sameer@example.com"
                                className="block text-4xl md:text-6xl font-bold hover:text-gray-600 dark:hover:text-gray-400 transition-colors duration-300"
                                whileHover={{ x: 20 }}
                            >
                                sameer@example.com →
                            </motion.a>

                            <div className="flex flex-wrap gap-6 pt-8">
                                <motion.a
                                    href="https://github.com/sameer"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-xl hover:underline"
                                    whileHover={{ x: 10 }}
                                >
                                    GitHub →
                                </motion.a>

                                <motion.a
                                    href="https://linkedin.com/in/sameer"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-xl hover:underline"
                                    whileHover={{ x: 10 }}
                                >
                                    LinkedIn →
                                </motion.a>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Footer */}
            <footer className="py-12 px-6 border-t border-gray-200 dark:border-gray-800">
                <div className="max-w-6xl mx-auto text-center text-gray-600 dark:text-gray-400">
                    <p>© 2026 Sameer. Built with Next.js & Framer Motion.</p>
                </div>
            </footer>
        </div>
    );
}
