"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
    SiCplusplus,
    SiPython,
    SiJavascript,
    SiTypescript,
    SiKotlin,
    SiHtml5,
    SiCss3,
    SiTailwindcss,
    SiReact,
    SiNextdotjs,
    SiExpo,
    SiAndroid,
    SiFirebase,
    SiNodedotjs,
    SiExpress,
    SiDocker,
    SiPostgresql,
    SiMysql,
    SiSupabase,
} from "react-icons/si";
import { DiJava } from "react-icons/di";

interface Skill {
    name: string;
    icon: React.ElementType;
    color: string;
    depth: number; // 1-3, determines z-index and parallax intensity
}

const skills: Skill[] = [
    { name: "C / C++", icon: SiCplusplus, color: "#00599C", depth: 2 },
    { name: "Python", icon: SiPython, color: "#3776AB", depth: 1 },
    { name: "JavaScript", icon: SiJavascript, color: "#F7DF1E", depth: 3 },
    { name: "TypeScript", icon: SiTypescript, color: "#3178C6", depth: 1 },
    { name: "Java", icon: DiJava, color: "#007396", depth: 2 },
    { name: "Kotlin", icon: SiKotlin, color: "#7F52FF", depth: 3 },
    { name: "HTML", icon: SiHtml5, color: "#E34F26", depth: 1 },
    { name: "CSS", icon: SiCss3, color: "#1572B6", depth: 2 },
    { name: "Tailwind CSS", icon: SiTailwindcss, color: "#06B6D4", depth: 3 },
    { name: "React", icon: SiReact, color: "#61DAFB", depth: 2 },
    { name: "Next.js", icon: SiNextdotjs, color: "#000000", depth: 1 },
    { name: "React-Native", icon: SiReact, color: "#61DAFB", depth: 3 },
    { name: "Expo", icon: SiExpo, color: "#000020", depth: 1 },
    { name: "Android", icon: SiAndroid, color: "#3DDC84", depth: 2 },
    { name: "Firebase", icon: SiFirebase, color: "#FFCA28", depth: 3 },
    { name: "Node.js", icon: SiNodedotjs, color: "#339933", depth: 2 },
    { name: "Express.js", icon: SiExpress, color: "#000000", depth: 1 },
    { name: "Docker", icon: SiDocker, color: "#2496ED", depth: 3 },
    { name: "PostgreSQL", icon: SiPostgresql, color: "#4169E1", depth: 1 },
    { name: "MySQL", icon: SiMysql, color: "#4479A1", depth: 2 },
    { name: "Supabase", icon: SiSupabase, color: "#3ECF8E", depth: 3 },
];

function SkillCard({ skill, index }: { skill: Skill; index: number }) {
    const [isHovered, setIsHovered] = useState(false);

    return (
        <div
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            className="group relative cursor-pointer"
            style={{
                transformStyle: "preserve-3d",
                zIndex: isHovered ? 50 : 10 + skill.depth,
                willChange: "transform",
            }}
        >
            <div
                className="relative overflow-hidden rounded-2xl border-2 border-border bg-background/40 backdrop-blur-xl p-8 h-full transition-all duration-300 ease-out group-hover:scale-105 group-hover:-translate-y-2"
                style={{
                    transform: `translateZ(${skill.depth * 20}px)`,
                    boxShadow: isHovered
                        ? `0 ${skill.depth * 20}px ${skill.depth * 40}px -${
                              skill.depth * 10
                          }px ${skill.color}40`
                        : `0 ${skill.depth * 8}px ${skill.depth * 16}px -${
                              skill.depth * 4
                          }px rgba(0,0,0,0.1)`,
                    willChange: "transform",
                }}
            >
                {/* Glassmorphism gradient background */}
                <div
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                    style={{
                        background: `radial-gradient(circle at 50% 0%, ${skill.color}15, transparent 70%)`,
                    }}
                />

                {/* Animated gradient border */}
                <div
                    className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    style={{
                        background: `linear-gradient(135deg, ${skill.color}40, transparent)`,
                        maskImage:
                            "linear-gradient(transparent, transparent calc(100% - 2px), black calc(100% - 2px))",
                    }}
                />

                {/* Floating light effect - simplified for performance */}
                <div
                    className="absolute -top-1/2 -right-1/2 w-full h-full rounded-full blur-3xl opacity-0 group-hover:opacity-20 transition-opacity duration-500 pointer-events-none"
                    style={{
                        background: `radial-gradient(circle, ${skill.color}, transparent 70%)`,
                    }}
                />

                {/* Content */}
                <div className="relative flex flex-col items-center justify-center gap-4 h-full min-h-[160px]">
                    <div
                        style={{
                            color: isHovered ? skill.color : "currentColor",
                            willChange: "transform",
                        }}
                        className="text-5xl md:text-6xl transition-all duration-300 group-hover:scale-110"
                    >
                        <skill.icon />
                    </div>

                    <span className="text-sm md:text-base font-mono font-semibold text-center px-3 py-1.5 rounded-full bg-background/60 backdrop-blur-sm border border-border group-hover:border-primary/50 transition-all duration-300 group-hover:translate-y-1">
                        {skill.name}
                    </span>

                    {/* Depth indicator dots
                    <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1">
                        {Array.from({ length: skill.depth }).map((_, i) => (
                            <motion.div
                                key={i}
                                className="w-1.5 h-1.5 rounded-full bg-primary/40"
                                animate={{
                                    scale: isHovered ? [1, 1.5, 1] : 1,
                                }}
                                transition={{
                                    duration: 0.6,
                                    delay: i * 0.1,
                                    repeat: isHovered ? Infinity : 0,
                                }}
                            />
                        ))}
                    </div> */}
                </div>
            </div>
        </div>
    );
}

export default function SkillArea() {
    return (
        <section className="relative w-full py-32 overflow-hidden">
            {/* Ambient background effects */}
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent pointer-events-none" />

            <div className="container mx-auto px-6">
                {/* Section Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-4xl md:text-6xl font-bold mb-4">
                        Skills & Technologies
                    </h2>
                    <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
                        Tools I use to craft exceptional digital experiences
                    </p>
                </motion.div>

                {/* Floating Cards Grid */}
                <div
                    className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6 md:gap-8 max-w-7xl mx-auto"
                    style={{
                        perspective: "1000px",
                        transform: "translateZ(0)",
                        backfaceVisibility: "hidden",
                    }}
                >
                    {skills.map((skill, index) => (
                        <SkillCard
                            key={skill.name}
                            skill={skill}
                            index={index}
                        />
                    ))}
                </div>

                {/* Interaction Hint */}
                <motion.p
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.8 }}
                    className="text-center text-sm text-muted-foreground mt-16"
                >
                    Hover over cards to experience the depth
                </motion.p>
            </div>
        </section>
    );
}
