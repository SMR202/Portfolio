"use client";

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
}

const allSkills: Skill[] = [
    { name: "C / C++", icon: SiCplusplus, color: "#00599C" },
    { name: "Python", icon: SiPython, color: "#3776AB" },
    { name: "JavaScript", icon: SiJavascript, color: "#F7DF1E" },
    { name: "TypeScript", icon: SiTypescript, color: "#3178C6" },
    { name: "Java", icon: DiJava, color: "#007396" },
    { name: "Kotlin", icon: SiKotlin, color: "#7F52FF" },
    { name: "HTML", icon: SiHtml5, color: "#E34F26" },
    { name: "CSS", icon: SiCss3, color: "#1572B6" },
    { name: "Tailwind CSS", icon: SiTailwindcss, color: "#06B6D4" },
    { name: "React", icon: SiReact, color: "#61DAFB" },
    { name: "Next.js", icon: SiNextdotjs, color: "#000000" },
    { name: "React Native", icon: SiReact, color: "#61DAFB" },
    { name: "Expo", icon: SiExpo, color: "#000020" },
    { name: "Android", icon: SiAndroid, color: "#3DDC84" },
    { name: "Firebase", icon: SiFirebase, color: "#FFCA28" },
    { name: "Node.js", icon: SiNodedotjs, color: "#339933" },
    { name: "Express.js", icon: SiExpress, color: "#000000" },
    { name: "Docker", icon: SiDocker, color: "#2496ED" },
    { name: "PostgreSQL", icon: SiPostgresql, color: "#4169E1" },
    { name: "MySQL", icon: SiMysql, color: "#4479A1" },
    { name: "Supabase", icon: SiSupabase, color: "#3ECF8E" },
];

// Split skills into 3 rows
const row1Skills = allSkills.slice(0, 7);
const row2Skills = allSkills.slice(7, 14);
const row3Skills = allSkills.slice(14, 21);

function SkillItem({ skill }: { skill: Skill }) {
    return (
        <div className="group relative flex items-center gap-4 px-8 py-4 bg-white dark:bg-gray-900 border-2 border-gray-200 dark:border-gray-800 rounded-2xl hover:border-gray-400 dark:hover:border-gray-600 transition-all duration-300 hover:scale-105 hover:shadow-xl mx-4 flex-shrink-0">
            {/* Glow effect on hover */}
            <div
                className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-xl -z-10"
                style={{
                    background: `radial-gradient(circle, ${skill.color}40, transparent 70%)`,
                }}
            />

            {/* Icon */}
            <div
                className="text-4xl transition-all duration-300 group-hover:scale-110"
                style={{
                    color: skill.color,
                }}
            >
                <skill.icon />
            </div>

            {/* Name */}
            <span className="text-lg font-semibold font-mono text-gray-900 dark:text-gray-100 whitespace-nowrap">
                {skill.name}
            </span>

            {/* Accent line */}
            <div
                className="absolute bottom-0 left-0 right-0 h-0.5 scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"
                style={{ backgroundColor: skill.color }}
            />
        </div>
    );
}

function MarqueeRow({
    skills,
    direction = "left",
    speed = 40,
}: {
    skills: Skill[];
    direction?: "left" | "right";
    speed?: number;
}) {
    // Duplicate skills multiple times to create seamless loop
    const duplicatedSkills = [
        ...skills,
        ...skills,
        ...skills,
        ...skills,
        ...skills,
    ];

    return (
        <div className="relative overflow-hidden py-4">
            {/* Gradient fades on edges */}
            <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-white dark:from-black to-transparent z-10 pointer-events-none" />
            <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-white dark:from-black to-transparent z-10 pointer-events-none" />

            {/* Scrolling container */}
            <motion.div
                className="flex"
                animate={{
                    x: direction === "left" ? ["0%", "-20%"] : ["-20%", "0%"],
                }}
                transition={{
                    duration: speed,
                    repeat: Infinity,
                    ease: "linear",
                    repeatType: "loop",
                }}
            >
                {duplicatedSkills.map((skill, index) => (
                    <SkillItem key={`${skill.name}-${index}`} skill={skill} />
                ))}
            </motion.div>
        </div>
    );
}

export default function SkillArea() {
    return (
        <section className="relative w-full py-32 overflow-hidden">
            {/* Background effects */}
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-gray-50 dark:via-gray-900/50 to-transparent pointer-events-none" />

            <div className="relative">
                {/* Section Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-20 px-6"
                >
                    <h2 className="text-5xl md:text-7xl font-bold mb-6 font-sans">
                        Skills & Technologies
                    </h2>
                    <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-400 font-sans max-w-3xl mx-auto">
                        Tools I use to craft exceptional digital experiences
                    </p>
                </motion.div>

                {/* Marquee Rows */}
                <div className="space-y-6">
                    <MarqueeRow
                        skills={row1Skills}
                        direction="left"
                        speed={30}
                    />
                    <MarqueeRow
                        skills={row2Skills}
                        direction="right"
                        speed={25}
                    />
                    <MarqueeRow
                        skills={row3Skills}
                        direction="left"
                        speed={35}
                    />
                </div>
            </div>
        </section>
    );
}
