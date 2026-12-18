
import {
    IoLogoGithub,
    IoLogoInstagram,
    IoLogoTwitter,
    IoLogoWhatsapp,
} from "react-icons/io5";
import { RiLinkedinBoxLine } from "react-icons/ri";
import { FaArrowUpRightFromSquare } from "react-icons/fa6";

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
    },
    {
        label: "LinkedIn",
        href: "https://www.linkedin.com/in/kenneth-matovu/",
        icon: RiLinkedinBoxLine,
    },
    {
        label: "Instagram",
        href: "https://www.instagram.com/emaky_sr",
        icon: IoLogoInstagram,
    },
    {
        label: "WhatsApp",
        href: "https://wa.me/819018908433",
        icon: IoLogoWhatsapp,
    },
    {
        label: "X",
        href: "https://x.com/emkaysr",
        icon: IoLogoTwitter,
    },
];

export default function Home() {
    return (
        <div className="min-h-screen bg-[#0b0d0c] text-slate-400 selection:bg-emerald-400/30 selection:text-white">

            <div className="mx-auto grid min-h-screen max-w-360 grid-cols-1 gap-16 px-6 pb-12 sm:px-10 lg:grid-cols-[minmax(300px,0.85fr)_minmax(0,1.15fr)] lg:gap-20 lg:px-16 xl:px-24">

                {/* LEFT SIDEBAR */}
                <aside className="lg:sticky lg:top-0 lg:flex lg:h-screen lg:flex-col lg:justify-between lg:py-24">

                    <header className="pt-12 lg:pt-0">

                        <div className="mb-8 flex items-center gap-3">
                            <span className="h-px w-8 bg-emerald-400" />
                                <PortfolioClock />
                        </div>

                        <h1 className="max-w-xl font-(family-name:--font-geist-mono) text-4xl font-bold tracking-tight text-slate-100 sm:text-5xl xl:text-6xl">
                            Kenneth
                            <span className="block">Matovu.</span>
                        </h1>

                        <h2 className="mt-5 text-lg font-medium tracking-tight text-slate-200 sm:text-xl">
                            Full-Stack Software Engineer
                        </h2>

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
                    <div className="mt-12 lg:mt-0">

                        <p className="mb-5 font-mono text-[10px] uppercase tracking-[0.25em] text-slate-500">
                            Find me elsewhere
                        </p>

                        <div className="flex items-center gap-5">
                            {socialLinks.map(({ label, href, icon: Icon }) => (
                                <a
                                    key={label}
                                    href={href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label={label}
                                    title={label}
                                    className="text-slate-500 transition-colors duration-200 hover:text-emerald-400"
                                >
                                    <Icon className="h-5 w-5" />
                                </a>
                            ))}
                        </div>

                    </div>

                </aside>

                {/* RIGHT CONTENT */}
                <main className="min-w-0 space-y-28 pb-12 lg:py-24">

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
                                Have something in mind?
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

            <h2 className="font-[family-name:var(--font-geist-mono)] text-sm font-bold uppercase tracking-[0.2em] text-slate-100">
                {title}
            </h2>

            <span className="h-px flex-1 bg-white/10" />

        </div>
    );
}
