
import Image from "next/image";
import { FaArrowUpRightFromSquare } from "react-icons/fa6";

type ProjectProps = {
    title?: string;
    description?: string;
    thumbnail?: string;
    href?: string;
};

const Project = ({
                     title,
                     description,
                     thumbnail,
                     href,
                 }: ProjectProps) => {
    return (
        <article className="group grid gap-5 border-b border-slate-800/80 pb-8 sm:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] sm:gap-8">
            {thumbnail && title && (
                <div className="relative aspect-[16/10] overflow-hidden rounded-lg bg-slate-900">
                    <Image
                        src={thumbnail}
                        alt={`${title} project preview`}
                        fill
                        sizes="(max-width: 640px) 100vw, 40vw"
                        className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                </div>
            )}

            <div className="flex flex-col justify-center gap-3">
                <div className="flex items-start justify-between gap-4">
                    {href ? (
                        <a
                            href={href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-2 font-[family-name:var(--font-geist-mono)] font-bold text-slate-100 transition-colors hover:text-emerald-400"
                        >
                            {title}
                            <FaArrowUpRightFromSquare className="shrink-0 text-xs opacity-60 transition-opacity group-hover:opacity-100" />
                        </a>
                    ) : (
                        <h4 className="font-[family-name:var(--font-geist-mono)] font-bold text-slate-100">
                            {title}
                        </h4>
                    )}
                </div>

                <p className="text-sm leading-7 text-slate-400">
                    {description}
                </p>

                {href && (
                    <a
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-1 flex w-fit items-center gap-2 text-sm font-semibold text-emerald-400 transition-all hover:gap-3"
                    >
                        Explore project
                        <FaArrowUpRightFromSquare className="text-xs" />
                    </a>
                )}
            </div>
        </article>
    );
};

export default Project;
