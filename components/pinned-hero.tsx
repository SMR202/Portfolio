"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import {
    FaGithub,
    FaLinkedin,
    FaEnvelope,
    FaFileDownload,
} from "react-icons/fa";
import profileImage from "@/app/media/profile.jpeg";

if (typeof window !== "undefined") {
    gsap.registerPlugin(ScrollTrigger);
}

export function PinnedHero() {
    const containerRef = useRef<HTMLDivElement>(null);
    const oldTextRef = useRef<HTMLDivElement>(null);
    const newTextRef = useRef<HTMLDivElement>(null);
    const buttonsRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const container = containerRef.current;
        const oldText = oldTextRef.current;
        const newText = newTextRef.current;
        const buttons = buttonsRef.current;

        if (!container || !oldText || !newText || !buttons) return;

        const timer = setTimeout(() => {
            // Set initial states
            gsap.set(newText, { opacity: 0, y: 30 });
            gsap.set(oldText, { opacity: 1, y: 0 });
            gsap.set(buttons, { opacity: 1, y: 0 });

            const ctx = gsap.context(() => {
                const tl = gsap.timeline({
                    scrollTrigger: {
                        trigger: container,
                        start: "top top",
                        end: "+=200%",
                        scrub: 1,
                        pin: true,
                        anticipatePin: 1,
                        markers: false,
                        onUpdate: (self) => {
                            console.log(
                                "ScrollTrigger progress:",
                                self.progress
                            );
                        },
                    },
                });

                // Create smooth crossfade
                tl.to(
                    oldText,
                    {
                        opacity: 0,
                        y: -30,
                        ease: "power2.inOut",
                    },
                    0
                )
                    .to(
                        buttons,
                        {
                            opacity: 0,
                            y: 20,
                            ease: "power2.inOut",
                        },
                        0
                    )
                    .to(
                        newText,
                        {
                            opacity: 1,
                            y: 0,
                            ease: "power2.inOut",
                        },
                        0.5
                    );
            }, container);

            return () => ctx.revert();
        }, 500);

        return () => clearTimeout(timer);
    }, []);

    return (
        <div ref={containerRef} className="relative min-h-screen">
            <section className="min-h-screen flex items-center justify-center px-4 sm:px-6 py-12 sm:py-0">
                <div className="max-w-7xl w-full">
                    <div className="grid grid-cols-1 lg:grid-cols-[2fr_auto_1fr] gap-8 sm:gap-12 lg:gap-16 items-center">
                        {/* Left Side - Name & Description */}
                        <div className="text-center lg:text-left relative min-h-[400px] flex flex-col justify-center">
                            {/* Text Container */}
                            <div className="relative mb-8">
                                {/* Original Text */}
                                <div
                                    ref={oldTextRef}
                                    className="space-y-6 sm:space-y-8"
                                >
                                    <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-8xl font-bold tracking-tight font-sans leading-tight">
                                        Sameer Amjad
                                    </h1>
                                    <p className="text-xl sm:text-2xl md:text-3xl lg:text-4xl text-gray-600 dark:text-gray-400 font-light font-sans">
                                        Software Developer & Automation Expert
                                    </p>
                                </div>

                                {/* New Message (Hidden Initially) */}
                                <div
                                    ref={newTextRef}
                                    className="absolute top-0 left-0 right-0 space-y-6 sm:space-y-8"
                                >
                                    <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-8xl font-bold tracking-tight font-sans leading-tight">
                                        Hi Stranger! 👋
                                    </h1>
                                    <p className="text-xl sm:text-2xl md:text-3xl lg:text-4xl text-gray-600 dark:text-gray-400 font-light font-sans">
                                        I'm Sameer and I get the job done, with
                                        ❤️
                                    </p>
                                </div>
                            </div>

                            {/* Buttons */}
                            <div
                                ref={buttonsRef}
                                className="flex flex-wrap gap-2 sm:gap-3 justify-center lg:justify-start"
                            >
                                <a
                                    href="https://github.com/smr202"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex items-center rounded-4xl gap-1 px-4 sm:px-5 py-2.5 sm:py-3 text-sm sm:text-base border-black dark:border-white hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition-all duration-300 font-sans"
                                >
                                    <FaGithub className="text-xl" />
                                    <span>GitHub</span>
                                </a>

                                <a
                                    href="https://linkedin.com/in/sameeramjd"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex items-center rounded-4xl gap-1 px-4 sm:px-5 py-2.5 sm:py-3 text-sm sm:text-base border-black dark:border-white hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition-all duration-300 font-sans"
                                >
                                    <FaLinkedin className="text-xl" />
                                    <span>LinkedIn</span>
                                </a>

                                <a
                                    href="mailto:sameeramjad202@gmail.com"
                                    className="flex items-center rounded-4xl gap-1 px-4 sm:px-5 py-2.5 sm:py-3 text-sm sm:text-base border-black dark:border-white hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition-all duration-300 font-sans"
                                >
                                    <FaEnvelope className="text-xl" />
                                    <span>Email</span>
                                </a>

                                <a
                                    href="/media/resume.pdf"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex items-center rounded-4xl gap-1 px-4 sm:px-5 py-2.5 sm:py-3 text-sm sm:text-base bg-black text-white dark:bg-white dark:text-black hover:opacity-80 transition-all duration-300 font-sans"
                                >
                                    <FaFileDownload className="text-xl" />
                                    <span>Resume</span>
                                </a>
                            </div>
                        </div>

                        {/* Vertical Divider */}
                        <div className="hidden lg:block w-px h-64 lg:h-80 xl:h-96 bg-gradient-to-b from-transparent via-black dark:via-white to-transparent" />

                        {/* Right Side - Profile Picture */}
                        <div className="flex justify-center lg:justify-end order-first lg:order-last">
                            <div className="relative group">
                                {/* Profile Image Container */}
                                <div className="relative w-48 h-48 sm:w-56 sm:h-56 md:w-64 md:h-64 lg:w-72 lg:h-72 xl:w-80 xl:h-80">
                                    {/* Hover Shadow/Glow Effect */}
                                    <div className="absolute inset-0 rounded-full bg-gradient-to-br from-gray-400 to-gray-600 dark:from-gray-600 dark:to-gray-400 opacity-0 group-hover:opacity-100 blur-2xl transition-opacity duration-500" />

                                    {/* Image */}
                                    <div className="relative w-full h-full rounded-full overflow-hidden border-4 border-black dark:border-white shadow-2xl group-hover:shadow-[0_0_60px_rgba(0,0,0,0.5)] dark:group-hover:shadow-[0_0_60px_rgba(255,255,255,0.5)] transition-all duration-500">
                                        <Image
                                            src={profileImage}
                                            alt="Sameer Amjad"
                                            fill
                                            className="object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                                            priority
                                        />

                                        {/* Optional: Overlay on hover */}
                                        <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                                    </div>

                                    {/* Decorative Ring */}
                                    <div className="absolute -inset-2 rounded-full border-2 border-dashed border-gray-300 dark:border-gray-700 opacity-0 group-hover:opacity-100 group-hover:rotate-180 transition-all duration-1000" />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
