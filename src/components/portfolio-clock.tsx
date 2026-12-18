
"use client";

import { useEffect, useState } from "react";

export default function PortfolioClock() {
    const [now, setNow] = useState<Date | null>(null);

    useEffect(() => {
        const updateTime = () => setNow(new Date());

        updateTime();

        const interval = setInterval(updateTime, 1000);

        return () => clearInterval(interval);
    }, []);

    const year = now
        ? new Intl.DateTimeFormat("en", {
            year: "numeric",
            timeZone: "Africa/Kampala",
        }).format(now)
        : "----";

    const time = now
        ? new Intl.DateTimeFormat("en-GB", {
            hour: "2-digit",
            minute: "2-digit",
            second: "2-digit",
            hour12: false,
            timeZone: "Africa/Kampala",
        }).format(now)
        : "--:--:--";

    return (
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2">

            {/* LIVE STATUS */}
            <div className="flex items-center gap-2">
                <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                </span>

                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-emerald-400">
                    Portfolio
                </span>
            </div>

            {/* SEPARATOR */}
            <span className="h-3 w-px bg-slate-700" />

            {/* YEAR */}
            <span className="font-mono text-[10px] tracking-wider text-slate-400">
                {year}
            </span>

            {/* SEPARATOR */}
            <span className="h-3 w-px bg-slate-700" />

            {/* LIVE CLOCK */}
            <time
                className="font-mono text-[10px] tabular-nums tracking-wider text-slate-300"
                dateTime={now?.toISOString()}
            >
                {time}
            </time>

            <span className="font-mono text-[9px] tracking-wider text-slate-600">
                EAT
            </span>

        </div>
    );
}
