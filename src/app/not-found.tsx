
import Link from "next/link";
import Image from "next/image";
import { FaArrowLeft, FaArrowUpRightFromSquare, FaTerminal } from "react-icons/fa6";

const NotFound = () => {
    return (
        <main className="relative flex min-h-screen items-center overflow-hidden bg-[#0b0d0c] px-6 py-20 text-slate-100 sm:px-12 lg:px-20">

            {/* Ambient emerald glow */}
            <div className="pointer-events-none absolute -left-40 top-1/4 h-96 w-96 rounded-full bg-emerald-400/[0.07] blur-[130px]" />
            <div className="pointer-events-none absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-emerald-400/5 blur-[130px]" />

            {/* Subtle technical grid */}
            <div
                className="pointer-events-none absolute inset-0 opacity-[0.025]"
                style={{
                    backgroundImage:
                        "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
                    backgroundSize: "60px 60px",
                }}
            />

            <div className="relative mx-auto grid w-full max-w-6xl items-center gap-12 md:grid-cols-2 lg:gap-20">

                {/* Text content */}
                <section className="relative z-10 text-center md:text-left">

                    {/* Error status */}
                    <div className="mb-8 inline-flex items-center gap-3 rounded-full border border-emerald-400/20 bg-emerald-400/[0.04] px-4 py-2">
                        <FaTerminal className="h-3.5 w-3.5 text-emerald-400" />

                        <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-emerald-400">
                            System response / 404
                        </span>

                        <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
                    </div>

                    {/* Heading */}
                    <h1 className="font-(family-name:--font-geist-mono) text-5xl font-bold leading-[1.05] tracking-[-0.07em] text-slate-100 sm:text-6xl lg:text-7xl">
                        Lost in
                        <span className="mt-2 block bg-linear-to-r from-emerald-300 via-emerald-400 to-teal-200 bg-clip-text text-transparent">
                            the void.
                        </span>
                    </h1>

                    {/* Error code */}
                    <div className="mt-6 flex items-center justify-center gap-3 md:justify-start">
                        <span className="h-px w-8 bg-emerald-400/60" />

                        <p className="font-mono text-xs tracking-[0.25em] text-slate-500">
                            ERROR <span className="text-emerald-400">404</span>
                            <span className="mx-2 text-slate-700">/</span>
                            PAGE NOT FOUND
                        </p>
                    </div>

                    {/* Description */}
                    <p className="mx-auto mt-8 max-w-md text-sm leading-7 text-slate-400 md:mx-0 sm:text-base">
                        Looks like this route took an unexpected detour.
                        The page you&apos;re searching for doesn&apos;t exist
                        or may have moved somewhere else.
                    </p>

                    {/* CTA */}
                    <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row md:items-start">

                        <Link
                            href="/"
                            className="group inline-flex items-center gap-3 rounded-lg bg-emerald-400 px-6 py-3.5 font-mono text-xs font-semibold tracking-wide text-[#08110c] transition-all duration-300 hover:-translate-y-1 hover:bg-emerald-300 hover:shadow-[0_0_30px_rgba(52,211,153,0.2)]"
                        >
                            <FaArrowLeft className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-1" />

                            Back to homepage
                        </Link>

                        <Link
                            href="/#projects"
                            className="group inline-flex items-center gap-2 px-4 py-3.5 font-mono text-xs tracking-wide text-slate-400 transition-colors hover:text-emerald-400"
                        >
                            Explore projects

                            <FaArrowUpRightFromSquare className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                        </Link>
                    </div>

                    {/* Bottom metadata */}
                    <div className="mt-14 flex items-center justify-center gap-3 font-mono text-[10px] uppercase tracking-widest text-slate-600 md:justify-start">
                        <span>KM</span>
                        <span className="h-px w-6 bg-slate-700" />
                        <span>Keep exploring</span>
                    </div>
                </section>

                {/* Illustration */}
                <div className="relative mx-auto w-full max-w-md">

                    {/* Illustration glow */}
                    <div className="absolute inset-10 rounded-full bg-emerald-400/8 blur-[80px]" />

                    <div className="relative">
                        <Image
                            src="/404.png"
                            alt="3D illustration representing a missing page"
                            width={500}
                            height={552}
                            priority
                            className="relative h-auto w-full object-contain drop-shadow-[0_0_35px_rgba(52,211,153,0.08)]"
                        />
                    </div>

                    {/* Floating error label */}
                    <div className="absolute bottom-8 right-0 rounded-lg border border-white/[0.08] bg-[#101513]/90 px-4 py-3 shadow-xl backdrop-blur-md sm:right-4">
                        <p className="font-mono text-[9px] uppercase tracking-widest text-slate-500">
                            Request status
                        </p>

                        <p className="mt-1 flex items-center gap-2 font-mono text-xs text-emerald-400">
                            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                            Route unavailable
                        </p>
                    </div>
                </div>
            </div>
        </main>
    );
};

export default NotFound;
