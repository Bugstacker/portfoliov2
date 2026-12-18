
"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const navigation = [
    { id: "about", label: "About", number: "01" },
    { id: "experience", label: "Experience", number: "02" },
    { id: "projects", label: "Projects", number: "03" },
    { id: "writing", label: "Writing", number: "04" },
    { id: "contact", label: "Contact", number: "05" },
];

const Navbar = () => {
    const [activeSection, setActiveSection] = useState("about");

    useEffect(() => {
        const sections = navigation
            .map(({ id }) => document.getElementById(id))
            .filter((section): section is HTMLElement => section !== null);

        if (!sections.length) return;

        const observer = new IntersectionObserver(
            (entries) => {
                const visibleSections = entries
                    .filter((entry) => entry.isIntersecting)
                    .sort(
                        (a, b) =>
                            b.intersectionRatio - a.intersectionRatio
                    );

                if (visibleSections.length > 0) {
                    setActiveSection(visibleSections[0].target.id);
                }
            },
            {
                rootMargin: "-20% 0px -55% 0px",
                threshold: [0, 0.1, 0.25, 0.5, 0.75],
            }
        );

        sections.forEach((section) => observer.observe(section));

        return () => observer.disconnect();
    }, []);

    return (
        <nav
            className="hidden lg:block"
            aria-label="Main navigation"
        >
            <div className="mb-5 flex items-center gap-3">
                <span className="h-px w-6 bg-emerald-400/70" />

                <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-slate-500">
                    Navigation
                </span>
            </div>

            <ul className="flex w-fit flex-col gap-1">
                {navigation.map(({ id, label, number }) => {
                    const isActive = activeSection === id;

                    return (
                        <li key={id}>
                            <Link
                                href={`#${id}`}
                                aria-current={isActive ? "location" : undefined}
                                className="group flex w-fit items-center gap-4 py-2.5 outline-none"
                            >
                                {/* NUMBER */}
                                <span
                                    className={`font-mono text-[10px] transition-colors duration-300 ${
                                        isActive
                                            ? "text-emerald-400"
                                            : "text-slate-600 group-hover:text-emerald-400"
                                    }`}
                                >
                                    {number}
                                </span>

                                {/* INDICATOR */}
                                <span
                                    className={`relative h-px transition-all duration-300 ${
                                        isActive
                                            ? "w-12 bg-emerald-400"
                                            : "w-6 bg-slate-700 group-hover:w-12 group-hover:bg-emerald-400"
                                    }`}
                                >
                                    {isActive && (
                                        <span className="absolute right-0 top-1/2 h-1.5 w-1.5 -translate-y-1/2 translate-x-1/2 rounded-full bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.8)]" />
                                    )}
                                </span>

                                {/* LABEL */}
                                <span
                                    className={`font-mono text-xs uppercase tracking-[0.18em] transition-colors duration-300 ${
                                        isActive
                                            ? "translate-x-1 text-slate-100"
                                            : "text-slate-500 group-hover:translate-x-1 group-hover:text-slate-200"
                                    }`}
                                >
                                    {label}
                                </span>
                            </Link>
                        </li>
                    );
                })}
            </ul>

            {/* CURRENT SECTION */}
            <div className="mt-8 border-l border-white/10 pl-4">
                <p className="font-mono text-[9px] uppercase tracking-widest text-slate-600">
                    Currently viewing
                </p>

                <p className="mt-2 font-mono text-xs text-emerald-400">
                    {navigation.find(
                        (item) => item.id === activeSection
                    )?.label ?? "About"}
                    <span className="ml-2 animate-pulse">_</span>
                </p>
            </div>
        </nav>
    );
};

export default Navbar;
