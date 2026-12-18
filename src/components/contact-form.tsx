
'use client';

import { useActionState } from 'react';
import { enquiry } from '@/app/actions';
import {
    IoCheckmarkCircleOutline,
    IoAlertCircleOutline,
} from 'react-icons/io5';
import { RxArrowRight } from 'react-icons/rx';

const ContactForm = () => {
    const [data, action, isPending] = useActionState(enquiry, null);

    return (
        <section
            id="contact"
            className="relative grid gap-8 py-8 sm:py-12"
        >
            {/* Section heading */}
            <div className="grid gap-3">
                <span className="text-emerald-500 text-xs font-semibold tracking-[0.25em] uppercase">
                    Get in touch
                </span>

                <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-100">
                    Let's work <span className="text-emerald-500">together.</span>
                </h2>

                <p className="text-sm sm:text-base leading-relaxed text-slate-400 max-w-lg">
                    Have a project in mind, an interesting opportunity,
                    or simply want to connect? I'd love to hear from you.
                </p>
            </div>

            {/* Success notification */}
            {data?.success && (
                <div
                    role="status"
                    aria-live="polite"
                    className="flex items-start gap-4 border border-emerald-500/30 bg-emerald-500/[0.07] p-5 rounded-lg"
                >
                    <IoCheckmarkCircleOutline className="text-emerald-400 text-2xl shrink-0 mt-0.5" />

                    <div className="grid gap-1">
                        <h3 className="text-emerald-400 font-semibold">
                            Message sent successfully!
                        </h3>

                        <p className="text-sm text-slate-400 leading-relaxed">
                            {data.message}
                        </p>
                    </div>
                </div>
            )}

            {/* Contact form */}
            {!data?.success && (
                <form action={action} className="grid gap-6">

                    {/* Name and Email */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">

                        <div className="grid gap-2">
                            <label
                                htmlFor="name"
                                className="text-sm font-medium text-slate-300"
                            >
                                Your name
                            </label>

                            <input
                                id="name"
                                type="text"
                                name="name"
                                required
                                autoComplete="name"
                                placeholder="John Doe"
                                className="w-full bg-slate-900/40 border border-slate-700/80 rounded-lg px-4 py-3 text-sm text-slate-100 placeholder:text-slate-600 outline-none transition-all duration-200 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500/30 hover:border-slate-600"
                            />
                        </div>

                        <div className="grid gap-2">
                            <label
                                htmlFor="email"
                                className="text-sm font-medium text-slate-300"
                            >
                                Email address
                            </label>

                            <input
                                id="email"
                                type="email"
                                name="email"
                                required
                                autoComplete="email"
                                placeholder="john@example.com"
                                className="w-full bg-slate-900/40 border border-slate-700/80 rounded-lg px-4 py-3 text-sm text-slate-100 placeholder:text-slate-600 outline-none transition-all duration-200 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500/30 hover:border-slate-600"
                            />
                        </div>

                    </div>

                    {/* Message */}
                    <div className="grid gap-2">
                        <label
                            htmlFor="message"
                            className="text-sm font-medium text-slate-300"
                        >
                            Your message
                        </label>

                        <textarea
                            id="message"
                            name="message"
                            required
                            rows={6}
                            placeholder="Tell me a little about what you have in mind..."
                            className="w-full bg-slate-900/40 border border-slate-700/80 rounded-lg px-4 py-3 text-sm text-slate-100 placeholder:text-slate-600 outline-none resize-none transition-all duration-200 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500/30 hover:border-slate-600"
                        />
                    </div>

                    {/* Error notification */}
                    {data && !data.success && (
                        <div
                            role="alert"
                            aria-live="assertive"
                            className="flex items-start gap-3 border border-rose-500/30 bg-rose-500/[0.07] p-4 rounded-lg"
                        >
                            <IoAlertCircleOutline className="text-rose-400 text-xl shrink-0 mt-0.5" />

                            <div className="grid gap-1">
                                <span className="text-sm font-semibold text-rose-400">
                                    Unable to send your message
                                </span>

                                <p className="text-sm text-slate-400 leading-relaxed">
                                    {data.message}
                                </p>
                            </div>
                        </div>
                    )}

                    {/* Submit button */}
                    <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                        <button
                            type="submit"
                            disabled={isPending}
                            className="group inline-flex items-center justify-center gap-3 w-full sm:w-fit min-w-[180px] px-6 py-3 rounded-lg bg-emerald-600 text-white text-sm font-semibold transition-all duration-200 hover:bg-emerald-500 hover:shadow-lg hover:shadow-emerald-500/10 disabled:opacity-60 disabled:cursor-not-allowed"
                        >
                            {isPending ? (
                                <>
                                    <span className="h-4 w-4 rounded-full border-2 border-white/30 border-t-white animate-spin" />
                                    Sending message...
                                </>
                            ) : (
                                <>
                                    Send message
                                    <RxArrowRight className="text-lg transition-transform duration-200 group-hover:translate-x-1" />
                                </>
                            )}
                        </button>

                        <span className="text-xs text-slate-500">
                            I'll get back to you as soon as I can.
                        </span>
                    </div>

                </form>
            )}

            {/* Success follow-up */}
            {data?.success && (
                <button
                    type="button"
                    onClick={() => window.location.reload()}
                    className="text-sm text-slate-400 hover:text-emerald-400 transition-colors w-fit"
                >
                    Send another message →
                </button>
            )}

        </section>
    );
};

export default ContactForm;
