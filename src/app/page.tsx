
import {
    IoLogoGithub,
    IoLogoInstagram,
    IoLogoTwitter,
    IoLogoWhatsapp,
} from "react-icons/io5";
import { RiLinkedinBoxLine } from "react-icons/ri";
import { FaArrowUpRightFromSquare, FaXTwitter } from "react-icons/fa6";

import Experience from "@/components/experience";
import Project from "@/components/project";
import Blog from "@/components/blog";
import Navbar from "@/components/navbar";
import ContactForm from "@/components/contact-form";
import Link from "next/link";
import PortfolioClock from "@/components/portfolio-clock";

const socialLinks = [
    {
        label: "GitHub",
        href: "https://github.com/Bugstacker",
        icon: IoLogoGithub,
        color: "text-[#f0f6fc]",
        glow: "hover:drop-shadow-[0_0_8px_rgba(240,246,252,0.5)]",
    },
    {
        label: "LinkedIn",
        href: "https://www.linkedin.com/in/kenneth-matovu/",
        icon: RiLinkedinBoxLine,
        color: "text-[#0A66C2]",
        glow: "hover:drop-shadow-[0_0_8px_rgba(10,102,194,0.6)]",
    },
    {
        label: "Instagram",
        href: "https://www.instagram.com/emaky_sr",
        icon: IoLogoInstagram,
        color: "text-[#E879A5]",
        glow: "hover:drop-shadow-[0_0_8px_rgba(225,48,108,0.6)]",
    },
    {
        label: "WhatsApp",
        href: "https://wa.me/819018908433",
        icon: IoLogoWhatsapp,
        color: "text-[#25D366]",
        glow: "hover:drop-shadow-[0_0_8px_rgba(37,211,102,0.6)]",
    },
    {
        label: "X",
        href: "https://x.com/emkaysr",
        icon: FaXTwitter,
        color: "text-[#f0f6fc]",
        glow: "hover:drop-shadow-[0_0_8px_rgba(240,246,252,0.5)]",
    },
];

export default function Home() {
    return (
        <div className="min-h-screen bg-[#0b0d0c] text-slate-400 selection:bg-emerald-400/30 selection:text-white">

            <div className="mx-auto grid min-h-screen max-w-360 grid-cols-1 gap-16 px-6 pb-12 sm:px-10 lg:grid-cols-[minmax(300px,0.85fr)_minmax(0,1.15fr)] lg:gap-20 lg:px-16 xl:px-24">

                {/* LEFT SIDEBAR */}
                <aside className="lg:sticky lg:top-0 lg:flex lg:h-screen lg:flex-col lg:justify-between relative isolate">

                    {/* Sidebar atmospheric accents */}
                    <div className="pointer-events-none absolute inset-x-0 top-0 z-0 h-140 overflow-hidden md:translate-x-12 lg:translate-x-0">

                        {/* Emerald ambient glow */}
                        <div className="absolute -right-16 top-20 h-72 w-72 rounded-full bg-emerald-400/4.5 blur-[100px] md:-right-4 md:top-12" />

                        {/* Fine technical grid */}
                        <div
                            className="absolute right-0 top-8 h-72 w-72 opacity-[0.035]"
                            style={{
                                backgroundImage:
                                    "linear-gradient(rgba(52,211,153,0.6) 1px, transparent 1px), linear-gradient(90deg, rgba(52,211,153,0.6) 1px, transparent 1px)",
                                backgroundSize: "32px 32px",
                                maskImage: "radial-gradient(ellipse at center, black 10%, transparent 75%)",
                                WebkitMaskImage: "radial-gradient(ellipse at center, black 10%, transparent 75%)",
                            }}
                        />

                        {/* Orbital geometry */}
                        <svg
                            className="absolute -right-16 top-10 h-80 w-80 text-emerald-400/8 md:-right-4"
                            viewBox="0 0 320 320"
                            fill="none"
                        >
                            <defs>
                                <filter id="orbit-glow">
                                    <feGaussianBlur stdDeviation="3" />
                                </filter>
                            </defs>

                            {/* Static orbital geometry */}
                            <circle cx="160" cy="160" r="120" stroke="currentColor" strokeWidth="0.7" />
                            <circle cx="160" cy="160" r="90" stroke="currentColor" strokeWidth="0.7" strokeDasharray="3 8" />
                            <circle cx="160" cy="160" r="55" stroke="currentColor" strokeWidth="0.7" />

                            <path d="M40 160H280M160 40V280" stroke="currentColor" strokeWidth="0.7" />

                            {/* First orbiting dot */}
                            <g className="motion-reduce:hidden">
                                <circle
                                    r="6"
                                    fill="#34d399"
                                    opacity="0.15"
                                    filter="url(#orbit-glow)"
                                >
                                    <animateMotion
                                        dur="24s"
                                        repeatCount="indefinite"
                                        path="M160 40 A120 120 0 1 1 159.99 40"
                                    />
                                </circle>

                                <circle r="2.5" fill="#34d399">
                                    <animateMotion
                                        dur="24s"
                                        repeatCount="indefinite"
                                        path="M160 40 A120 120 0 1 1 159.99 40"
                                    />
                                </circle>
                            </g>

                            {/* Second orbiting dot */}
                            <g className="motion-reduce:hidden">
                                <circle
                                    r="5"
                                    fill="#6ee7b7"
                                    opacity="0.12"
                                    filter="url(#orbit-glow)"
                                >
                                    <animateMotion
                                        dur="32s"
                                        repeatCount="indefinite"
                                        path="M160 70 A90 90 0 1 0 159.99 70"
                                    />
                                </circle>

                                <circle r="2" fill="#6ee7b7">
                                    <animateMotion
                                        dur="32s"
                                        repeatCount="indefinite"
                                        path="M160 70 A90 90 0 1 0 159.99 70"
                                    />
                                </circle>
                            </g>

                            {/* Static accent points */}
                            <circle cx="280" cy="160" r="2" fill="#34d399" opacity="0.4" />
                            <circle cx="160" cy="215" r="2" fill="#34d399" opacity="0.4" />
                        </svg>

                        {/* Soft fade into page background */}
                        <div className="absolute inset-0 bg-linear-to-b from-transparent via-transparent to-[#0b0d0c]" />
                    </div>

                    <header className="pt-12 lg:pt-0 relative z-10">

                        <div className="mb-8 lg:my-4 flex items-center gap-3">
                            <span className="h-px w-8 bg-emerald-400" />
                                <PortfolioClock />
                        </div>


                        <div className="relative w-fit">
                            {/* Subtle ambient glow */}
                            <div className="absolute -inset-x-8 top-1/3 -z-10 h-24 bg-emerald-400/10 blur-[60px]" />

                            <h1 className="font-(family-name:--font-geist-mono) text-5xl font-bold leading-[1.08] tracking-[-0.075em] text-slate-100 sm:text-6xl xl:text-7xl">
                                Kenneth
                                <span className="relative mt-1 block w-fit bg-linear-to-r from-emerald-300 via-emerald-400 to-teal-200 bg-clip-text text-transparent">
                                    Matovu.
                                    <span className="absolute -bottom-2 left-1 h-0.75 w-1/3 rounded-full bg-linear-to-r from-emerald-400 to-transparent" />
                                </span>
                            </h1>

                            <p className="mt-6 font-(family-name:--font-geist-mono) text-[10px] uppercase tracking-[0.3em] text-slate-500">
                                Engineering <span className="text-emerald-400">digital experiences</span>
                            </p>
                        </div>



                        <div className="mt-6 flex flex-wrap items-center gap-3">
                            <span className="relative flex h-2 w-2">
                                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-50" />
                                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                            </span>

                            <h2 className="font-(family-name:--font-geist-mono) text-sm font-medium tracking-[0.06em] text-slate-200 sm:text-base">
                                Full-Stack Software Engineer
                            </h2>

                            <span className="rounded border border-emerald-400/20 bg-emerald-400/5 px-2 py-1 font-mono text-[9px] uppercase tracking-widest text-emerald-400">
                                Available for opportunities
                            </span>
                        </div>


                        <p className="mt-5 max-w-md text-sm leading-7 text-slate-400 sm:text-base">
                            I design and engineer digital products, combining
                            thoughtful user interfaces with reliable software
                            and well-structured backend systems.
                        </p>

                        <div className="mt-6 flex items-center gap-3">
                            <span className="relative flex h-2.5 w-2.5">
                                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-50" />
                                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
                            </span>

                            <span className="font-mono text-xs tracking-wide text-slate-400">
                                Building things for the web
                            </span>
                        </div>

                        {/* NAVIGATION */}
                        <div className="my-12">
                            <Navbar />
                        </div>

                    </header>

                    {/* SOCIAL LINKS */}
                    <div className="mt-12 lg:mb-6 lg:mt-0 relative z-10">

                        <p className="mb-5 font-mono text-[10px] uppercase tracking-[0.25em] text-slate-500">
                            Find me elsewhere
                        </p>

                        <div className="flex items-center gap-5">
                            {socialLinks.map(({ label, href, icon: Icon, color, glow }) => (
                                <a
                                    key={label}
                                    href={href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label={label}
                                    title={label}
                                    className={`group inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/5 bg-white/2 transition-all duration-300 hover:-translate-y-1 hover:border-white/10 hover:bg-white/6 ${color} ${glow}`}
                                >
                                    <Icon className="h-5 w-5 transition-transform duration-300 hover:scale-110" />
                                </a>
                            ))}
                        </div>

                    </div>

                </aside>

                {/* RIGHT CONTENT */}
                <main className="min-w-0 space-y-28 lg:pt-12">

                    {/* ABOUT */}
                    <section
                        id="about"
                        className="scroll-mt-24 space-y-8"
                    >

                        <SectionHeading number="01" title="About me" />

                        <div className="space-y-5 text-sm leading-8 text-slate-400 sm:text-base">

                            <p>
                                I'm a software engineer passionate about
                                building digital experiences that bring
                                together thoughtful design, accessibility
                                and solid engineering. I enjoy working
                                across the stack, from crafting intuitive
                                interfaces to developing the backend
                                functionality that powers them.
                            </p>

                            <p>
                                My work involves taking ideas from early
                                concepts to functional products. I work
                                with clients to understand their business
                                needs, translate those requirements into
                                digital solutions, and build applications
                                that are practical, maintainable and
                                designed with their users in mind.
                            </p>

                            <p>
                                Beyond software development, I have a
                                background in{" "}
                                <span className="font-medium text-slate-200">
                                    Digital Forensics and Criminal Investigation
                                </span>
                                , which has also shaped my interest in
                                cybersecurity, technology research and
                                understanding how systems work beneath
                                the surface.
                            </p>

                            <p>
                                Over the years, I've had the opportunity
                                to work with businesses across different
                                industries, from established companies
                                to growing startups. Each project has
                                given me a new perspective on solving
                                problems through technology.
                            </p>

                            <p>
                                Outside development, you'll probably find
                                me playing billiards, exploring new
                                technologies, researching something
                                interesting or spending time with friends.
                            </p>

                        </div>

                    </section>

                    {/* EXPERIENCE */}
                    <section
                        id="experience"
                        className="scroll-mt-24 space-y-10"
                    >

                        <SectionHeading number="02" title="Experience" />

                        <div className="space-y-10">

                            <Experience
                                duration="2024 — PRESENT"
                                title="Software Developer, Sonador Motors Co., Ltd"
                                description="Developed and maintained the company's digital presence and internal business applications. Built an invoice generation application used in daily operations, alongside web solutions that support vehicle listings, customer enquiries and business processes. Also contributed to digital marketing initiatives that improved the company's enquiry rate and sales performance."
                                techStack={[
                                    "React",
                                    "Next.js",
                                    "Tailwind CSS",
                                    "JavaScript",
                                    "Django",
                                    "Python",
                                    "Amazon S3",
                                    "Amazon RDS",
                                    "REST API",
                                ]}
                            />

                            <Experience
                                duration="2024 — 2025"
                                title="Full-Stack Developer, Resi Staffing & Services Ltd"
                                description="Built and maintained frontend and backend components for a staffing platform connecting job seekers with employers in the hospitality industry. Worked closely with the client to translate business requirements into functional application features while maintaining a focus on usability and accessibility."
                                techStack={[
                                    "TypeScript",
                                    "Next.js",
                                    "Tailwind CSS",
                                    "React",
                                    "HTML & CSS",
                                ]}
                            />

                            <Experience
                                duration="2023 — 2024"
                                title="Web Developer, Mina Care Services Ltd"
                                description="Developed and maintained the company's website and digital presence. Established social media channels, helped staff manage their online platforms and implemented digital initiatives that contributed to increased customer enquiries."
                                techStack={[
                                    "Next.js",
                                    "Tailwind CSS",
                                    "JavaScript",
                                    "REST API",
                                    "React",
                                    "HTML & CSS",
                                ]}
                            />

                        </div>

                        <Link
                            href="/resume.pdf"
                            target="_blank"
                            className="group inline-flex items-center gap-2 border-b border-transparent pb-1 font-mono text-sm font-medium text-slate-300 transition-all hover:border-emerald-400 hover:text-emerald-400"
                        >
                            View full resume

                            <FaArrowUpRightFromSquare className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                        </Link>

                    </section>

                    {/* PROJECTS */}
                    <section
                        id="projects"
                        className="scroll-mt-24 space-y-10"
                    >

                        <SectionHeading number="03" title="Selected projects" />

                        <p className="max-w-xl text-sm leading-7 text-slate-400">
                            A selection of products, platforms and websites
                            I've had the opportunity to design, develop
                            and contribute to.
                        </p>

                        <div className="space-y-10">

                            <Project
                                title="Sonador Motors Co., Ltd Website"
                                href="https://sonadormotors.jp"
                                description="A website showcasing the company's vehicle inventory and services. Visitors can explore available vehicles, check pricing and calculate shipping costs."
                                thumbnail="/sonador-motors.png"
                            />

                            <Project
                                title="Sonador Motors Invoice Generator"
                                href="#"
                                description="An internal business application that generates invoices and packing lists required for the company's daily operations."
                                thumbnail="/sonador-documents.png"
                            />

                            <Project
                                title="Resi Staffing & Services Web App"
                                href="https://resistaffingandservices.co.uk"
                                description="A staffing platform designed to connect job seekers with employers in the hospitality industry."
                                thumbnail="/rss.png"
                            />

                            <Project
                                title="Mina Care Services Website"
                                href="https://mina-care-services.co.uk"
                                description="A business website presenting the company's care services and providing an accessible point of contact for prospective clients."
                                thumbnail="/mina-care.png"
                            />

                            <Project
                                title="Hillva Honey"
                                href="https://hillvaandrea.com"
                                description="A digital presence for a raw honey brand from the Highlands of Rukiga in western Uganda, formed by an association of local beekeepers."
                                thumbnail="/hillvaandrea.png"
                            />

                        </div>

                        <p className="font-mono text-xs text-slate-500">
                            More projects coming soon.
                        </p>

                    </section>

                    {/* WRITING */}
                    <section
                        id="writing"
                        className="scroll-mt-24 space-y-10"
                    >

                        <SectionHeading number="04" title="Writing" />

                        <p className="max-w-xl text-sm leading-7 text-slate-400">
                            Sharing lessons, experiences and things I've
                            learned while exploring software development.
                        </p>

                        <Blog
                            thumbnail="/blog1.png"
                            title="How to Learn Web Development"
                            year="2023"
                            href="https://medium.com/@emkaysr/unlocking-success-in-web-development-tips-for-aspiring-developers-e55d33928eb4"
                        />

                    </section>

                    {/* CONTACT */}
                    <section
                        id="contact"
                        className="scroll-mt-24 space-y-8"
                    >

                        <SectionHeading number="05" title="Get in touch" />

                        <div className="max-w-xl space-y-4">

                            <h3 className="text-2xl font-semibold tracking-tight text-slate-100 sm:text-3xl">
                                Have something in mind ?
                            </h3>

                            <p className="text-sm leading-7 text-slate-400 sm:text-base">
                                Whether you have a project idea, an
                                interesting opportunity or simply want
                                to talk about technology, I'd be happy
                                to hear from you.
                            </p>

                        </div>

                        <ContactForm />

                    </section>

                    {/* FOOTER */}
                    <footer className="border-t border-white/10 pt-8">

                        <p className="text-xs leading-7 text-slate-500">
                            Loosely designed in{" "}
                            <span className="text-slate-300">Figma</span>{" "}
                            and developed in{" "}
                            <span className="text-slate-300">WebStorm</span>.
                            Built with{" "}
                            <span className="text-slate-300">Next.js</span>,{" "}
                            <span className="text-slate-300">TypeScript</span>{" "}
                            and{" "}
                            <span className="text-slate-300">Tailwind CSS</span>.
                            Deployed with{" "}
                            <span className="text-slate-300">Vercel</span>.
                        </p>

                        <p className="mt-4 font-mono text-[10px] uppercase tracking-widest text-slate-600">
                            © {new Date().getFullYear()} Kenneth Matovu. All rights reserved.
                        </p>

                    </footer>

                </main>

            </div>

        </div>
    );
}

/* REUSABLE SECTION HEADING */
function SectionHeading({
                            number,
                            title,
                        }: {
    number: string;
    title: string;
}) {
    return (
        <div className="flex items-center gap-4">

            <span className="font-mono text-xs tracking-widest text-emerald-400">
                {number}
            </span>

            <h2 className="font-(family-name:--font-geist-mono) text-sm font-bold uppercase tracking-[0.2em] text-slate-100">
                {title}
            </h2>

            <span className="h-px flex-1 bg-white/10" />

        </div>
    );
}
