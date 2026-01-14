"use client";

import { motion } from "framer-motion";
import Image from "next/image";

interface MacbookMockupProps {
    demoUrl?: string;
    thumbnail?: string;
    title?: string;
}

export function MacbookMockup({
    demoUrl,
    thumbnail,
    title,
}: MacbookMockupProps) {
    return (
        <div className="relative w-full max-w-5xl mx-auto">
            {/* MacBook Pro Frame */}
            <div className="relative">
                {/* Screen */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    className="relative aspect-[16/10] bg-black rounded-t-lg overflow-hidden shadow-2xl"
                    style={{
                        boxShadow:
                            "0 0 0 8px #1a1a1a, 0 0 0 10px #0a0a0a, 0 20px 60px rgba(0,0,0,0.5)",
                    }}
                >
                    {/* Camera notch */}
                    <div className="absolute top-2 left-1/2 -translate-x-1/2 w-20 h-5 bg-black rounded-full z-10 border border-gray-800" />

                    {/* Screen content */}
                    <div className="absolute inset-2 bg-white dark:bg-gray-900 rounded-lg overflow-hidden">
                        {demoUrl ? (
                            <iframe
                                src={demoUrl}
                                className="w-full h-full"
                                title={title || "Project Demo"}
                                loading="lazy"
                            />
                        ) : thumbnail ? (
                            <div className="relative w-full h-full">
                                <Image
                                    src={thumbnail}
                                    alt={title || "Project"}
                                    fill
                                    className="object-cover"
                                />
                            </div>
                        ) : (
                            <div className="flex items-center justify-center h-full bg-gradient-to-br from-gray-100 to-gray-300 dark:from-gray-800 dark:to-gray-900">
                                <div className="text-center space-y-4">
                                    <div className="text-6xl opacity-20">
                                        💻
                                    </div>
                                    <p className="text-gray-500 dark:text-gray-400 font-mono text-sm">
                                        Demo coming soon
                                    </p>
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Screen glare effect */}
                    <div
                        className="absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-transparent pointer-events-none"
                        style={{
                            maskImage:
                                "linear-gradient(to bottom right, white 0%, transparent 50%)",
                        }}
                    />
                </motion.div>

                {/* Keyboard Base */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.6, delay: 0.4 }}
                    className="relative h-4 bg-gradient-to-b from-gray-300 via-gray-400 to-gray-500 dark:from-gray-700 dark:via-gray-800 dark:to-gray-900"
                    style={{
                        clipPath: "polygon(5% 0%, 95% 0%, 100% 100%, 0% 100%)",
                        boxShadow: "0 10px 40px rgba(0,0,0,0.3)",
                    }}
                />

                {/* Bottom Base (Trackpad area) */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.6, delay: 0.5 }}
                    className="h-1 bg-gradient-to-b from-gray-500 to-gray-600 dark:from-gray-800 dark:to-gray-900 rounded-b-2xl mx-auto"
                    style={{
                        width: "95%",
                        boxShadow: "0 5px 20px rgba(0,0,0,0.2)",
                    }}
                />
            </div>

            {/* Shadow underneath */}
            <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 w-3/4 h-8 bg-black/20 dark:bg-black/40 rounded-full blur-2xl" />
        </div>
    );
}
