"use client";

import { ReactLenis, useLenis } from "lenis/react";
import { ReactNode, useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

interface SmoothScrollProviderProps {
    children: ReactNode;
}

function LenisScrollIntegration() {
    const lenis = useLenis();

    useEffect(() => {
        if (typeof window !== "undefined") {
            gsap.registerPlugin(ScrollTrigger);

            // Update ScrollTrigger on Lenis scroll
            if (lenis) {
                lenis.on("scroll", ScrollTrigger.update);
            }

            // Refresh ScrollTrigger after Lenis initializes
            const timeout = setTimeout(() => {
                ScrollTrigger.refresh();
            }, 100);

            return () => {
                clearTimeout(timeout);
                if (lenis) {
                    lenis.off("scroll", ScrollTrigger.update);
                }
            };
        }
    }, [lenis]);

    return null;
}

export function SmoothScrollProvider({ children }: SmoothScrollProviderProps) {
    return (
        <ReactLenis
            root
            options={{
                duration: 1.2,
                easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
                orientation: "vertical",
                gestureOrientation: "vertical",
                smoothWheel: true,
                wheelMultiplier: 1,
                smoothTouch: false,
                touchMultiplier: 2,
                infinite: false,
            }}
        >
            <LenisScrollIntegration />
            {children}
        </ReactLenis>
    );
}
