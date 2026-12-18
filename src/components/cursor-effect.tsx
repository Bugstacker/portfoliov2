
"use client";

import { useEffect, useRef, ReactNode } from "react";

interface CursorEffectLayoutProps {
    children: ReactNode;
}

export default function CursorEffectLayout({
                                               children,
                                           }: CursorEffectLayoutProps) {
    const glowRef = useRef<HTMLDivElement>(null);
    const dotRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const glow = glowRef.current;
        const dot = dotRef.current;

        if (!glow || !dot) return;

        const isTouchDevice = window.matchMedia("(pointer: coarse)").matches;
        const prefersReducedMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches;

        if (isTouchDevice || prefersReducedMotion) return;

        let frameId: number;

        const handlePointerMove = (event: PointerEvent) => {
            cancelAnimationFrame(frameId);

            frameId = requestAnimationFrame(() => {
                const { clientX, clientY } = event;

                glow.style.setProperty("--x", `${clientX}px`);
                glow.style.setProperty("--y", `${clientY}px`);

                dot.style.transform = `translate3d(${clientX - 3}px, ${
                    clientY - 3
                }px, 0)`;
            });
        };

        window.addEventListener("pointermove", handlePointerMove);

        return () => {
            window.removeEventListener("pointermove", handlePointerMove);
            cancelAnimationFrame(frameId);
        };
    }, []);

    return (
        <div className="relative isolate min-h-screen bg-[#0b0d0c]">

            {/* TECHNICAL GRID */}
            <div
                aria-hidden="true"
                className="pointer-events-none fixed inset-0 z-[1] opacity-[0.12]"
                style={{
                    backgroundImage: `
                        linear-gradient(rgba(148, 163, 184, 0.12) 1px, transparent 1px),
                        linear-gradient(90deg, rgba(148, 163, 184, 0.12) 1px, transparent 1px)
                    `,
                    backgroundSize: "60px 60px",
                    maskImage:
                        "radial-gradient(ellipse at center, black 0%, transparent 85%)",
                    WebkitMaskImage:
                        "radial-gradient(ellipse at center, black 0%, transparent 85%)",
                }}
            />

            {/* AMBIENT CURSOR SPOTLIGHT */}
            <div
                ref={glowRef}
                aria-hidden="true"
                className="pointer-events-none fixed inset-0 z-[40] opacity-100"
                style={{
                    background: `
                        radial-gradient(
                            550px circle at var(--x, -1000px) var(--y, -1000px),
                            rgba(16, 185, 129, 0.12),
                            rgba(16, 185, 129, 0.045) 35%,
                            transparent 70%
                        )
                    `,
                    mixBlendMode: "screen",
                }}
            />

            {/* NEON CURSOR */}
            <div
                ref={dotRef}
                aria-hidden="true"
                className="pointer-events-none fixed left-0 top-0 z-[50] hidden h-1.5 w-1.5 rounded-full bg-emerald-300 shadow-[0_0_12px_4px_rgba(52,211,153,0.7)] md:block"
                style={{
                    willChange: "transform",
                }}
            />

            {/* PAGE CONTENT */}
            <div className="relative z-2">
                {children}
            </div>

        </div>
    );
}
