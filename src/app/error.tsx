"use client";

import { FaArrowLeft, FaRotateRight, FaTriangleExclamation } from "react-icons/fa6";
import Link from "next/link";

type ErrorProps = {
    error: Error & { digest?: string };
    reset: () => void;
};

const ErrorPage = ({ error, reset }: ErrorProps) => {
    return (
        <main className="relative flex min-h-screen items-center overflow-hidden bg-[#0b0d0c] px-6 py-20 text-slate-100 sm:px-12 lg:px-20">

            {/* Ambient emerald glow */}
            <div className="pointer-events-none absolute -left-40 top-1/4 h-96 w-96 rounded-full bg-emerald-400/[0.07] blur-[130px]" />
            <div className="pointer-events-none absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-emerald-400/[0.05] blur-[130px]" />

            {/* Technical grid */}
            <div
                className="pointer-events-none absolute inset-0 opacity-[0.025]"
                style={{
                    backgroundImage:
                        "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
                    backgroundSize: "60px 60px",
                }}
            />

            <div className="relative mx-auto grid w-full max-w-6xl items-center gap-14 md:grid-cols-2">

                {/* Error content */}
                <section className="relative z-10 text-center md:text-left">

                    {/* Status */}
                    <div className="mb-8 inline-flex items-center gap-3 rounded-full border border-amber-400/20 bg-amber-400/[0.04] px-4 py-2">
                        <FaTriangleExclamation className="h-3.5 w-3.5 text-amber-400" />

                        <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-amber-400">
                            System response / 500
                        </span>

                        <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-amber-400" />
                    </div>

                    {/* Heading */}
                    <h1 className="font-(family-name:--font-geist-mono) text-5xl font-bold leading-[1.05] tracking-[-0.07em] text-slate-100 sm:text-6xl lg:text-7xl">
                        Something
                        <span className="mt-2 block bg-gradient-to-r from-emerald-300 via-emerald-400 to-teal-200 bg-clip-text text-transparent">
                            went wrong.
                        </span>
                    </h1>

                    {/* Error label */}
                    <div className="mt-6 flex items-center justify-center gap-3 md:justify-start">
                        <span className="h-px w-8 bg-emerald-400/60" />

                        <p className="font-mono text-xs tracking-[0.25em] text-slate-500">
                            UNEXPECTED ERROR
                            <span className="mx-2 text-slate-700">/</span>
                            500
                        </p>
                    </div>

                    {/* Description */}
                    <p className="mx-auto mt-8 max-w-md text-sm leading-7 text-slate-400 md:mx-0 sm:text-base">
                        Something unexpected happened while loading this page.
                        It might just be a temporary issue.
                        Give it another try, and hopefully everything will be
                        back on track.
                    </p>

                    {/* Actions */}
                    <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row md:items-start">

                        <button
                            onClick={reset}
                            className="group inline-flex items-center gap-3 rounded-lg bg-emerald-400 px-6 py-3.5 font-mono text-xs font-semibold tracking-wide text-[#08110c] transition-all duration-300 hover:-translate-y-1 hover:bg-emerald-300 hover:shadow-[0_0_30px_rgba(52,211,153,0.2)]"
                        >
                            <FaRotateRight className="h-3.5 w-3.5 transition-transform duration-500 group-hover:rotate-180" />

                            Try again
                        </button>

                        <Link
                            href="/"
                            className="group inline-flex items-center gap-2 px-4 py-3.5 font-mono text-xs tracking-wide text-slate-400 transition-colors hover:text-emerald-400"
                        >
                            <FaArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-1" />

                            Back to homepage
                        </Link>
                    </div>

                    {/* Footer metadata */}
                    <div className="mt-14 flex items-center justify-center gap-3 font-mono text-[10px] uppercase tracking-widest text-slate-600 md:justify-start">
                        <span>KM</span>
                        <span className="h-px w-6 bg-slate-700" />
                        <span>Something went off-script</span>
                    </div>
                </section>

                {/* Technical error visualization */}
                <div className="relative mx-auto w-full max-w-md">

                    <div className="absolute inset-10 rounded-full bg-emerald-400/[0.08] blur-[80px]" />

                    <div className="relative flex aspect-square items-center justify-center">

                        {/* Outer ring */}
                        <div className="absolute h-[85%] w-[85%] rounded-full border border-white/[0.04]" />

                        {/* Middle ring */}
                        <div className="absolute h-[65%] w-[65%] rounded-full border border-emerald-400/10" />

                        {/* Inner ring */}
                        <div className="absolute h-[45%] w-[45%] rounded-full border border-white/[0.06]" />

                        {/* Center */}
                        <div className="relative flex h-32 w-32 items-center justify-center rounded-3xl border border-emerald-400/20 bg-[#101513]/90 shadow-[0_0_60px_rgba(52,211,153,0.08)] backdrop-blur-xl sm:h-40 sm:w-40">

                            <span className="font-(family-name:--font-geist-mono) text-5xl font-bold tracking-[-0.08em] text-emerald-400 sm:text-6xl">
                                500
                            </span>

                            <span className="absolute -right-2 -top-2 flex h-8 w-8 items-center justify-center rounded-full border border-amber-400/20 bg-[#101513]">
                                <FaTriangleExclamation className="h-3.5 w-3.5 text-amber-400" />
                            </span>
                        </div>

                        {/* Floating status labels */}
                        <div className="absolute left-0 top-10 rounded-lg border border-white/[0.08] bg-[#101513]/90 px-4 py-3 backdrop-blur-md">
                            <p className="font-mono text-[9px] uppercase tracking-widest text-slate-500">
                                Runtime status
                            </p>
                            <p className="mt-1 font-mono text-xs text-amber-400">
                                Unexpected exception
                            </p>
                        </div>

                        <div className="absolute bottom-10 right-0 rounded-lg border border-white/[0.08] bg-[#101513]/90 px-4 py-3 backdrop-blur-md">
                            <p className="font-mono text-[9px] uppercase tracking-widest text-slate-500">
                                Recovery
                            </p>
                            <p className="mt-1 flex items-center gap-2 font-mono text-xs text-emerald-400">
                                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
                                Awaiting retry
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </main>
    );
};

export default ErrorPage;
