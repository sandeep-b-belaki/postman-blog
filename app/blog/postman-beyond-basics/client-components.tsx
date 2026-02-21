"use client";

import { useEffect, useState } from "react";
import { useTheme, ThemeProvider as NextThemesProvider } from "next-themes";
import { Moon, Sun, ArrowUp, Link as LinkIcon, Menu, X, Share2 } from "lucide-react";
import { motion, useScroll, useSpring } from "framer-motion";

export function BlogThemeProvider({ children }: { children: React.ReactNode }) {
    return (
        <NextThemesProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
            {children}
        </NextThemesProvider>
    );
}

export function ThemeToggle() {
    const [mounted, setMounted] = useState(false);
    const { theme, setTheme } = useTheme();

    useEffect(() => setMounted(true), []);

    if (!mounted) return <div className="w-10 h-10" />;

    return (
        <button
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            className="p-2.5 rounded-full bg-white/50 hover:bg-white dark:bg-white/5 dark:hover:bg-white/10 backdrop-blur-md border border-neutral-200/50 dark:border-white/10 transition-all text-neutral-700 dark:text-neutral-300 shadow-lg shadow-neutral-200/20 dark:shadow-none"
            aria-label="Toggle dark mode"
        >
            {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
        </button>
    );
}

export function ProgressBar() {
    const { scrollYProgress } = useScroll();
    const scaleX = useSpring(scrollYProgress, {
        stiffness: 100,
        damping: 30,
        restDelta: 0.001
    });

    return (
        <motion.div
            className="fixed top-0 left-0 right-0 h-[4px] origin-[0%] bg-gradient-to-r from-cyan-400 via-blue-500 to-indigo-500 z-50 shadow-[0_0_20px_rgba(34,211,238,0.6)]"
            style={{ scaleX }}
        />
    );
}

export function TableOfContents({ sections }: { sections: { id: string; title: string }[] }) {
    const [activeId, setActiveId] = useState("");

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        setActiveId(entry.target.id);
                    }
                });
            },
            { rootMargin: "-100px 0px -60% 0px" }
        );
        sections.forEach((s) => {
            const el = document.getElementById(s.id);
            if (el) observer.observe(el);
        });
        return () => observer.disconnect();
    }, [sections]);

    return (
        <nav className="sticky top-28 p-7 rounded-3xl bg-white/60 dark:bg-white/[0.03] backdrop-blur-2xl border border-white/40 dark:border-white/10 shadow-2xl shadow-blue-900/5 dark:shadow-none">
            <h3 className="font-bold mb-5 text-[11px] tracking-[0.2em] uppercase text-neutral-500 dark:text-neutral-400">On this page</h3>
            <ul className="space-y-4 text-[14px]">
                {sections.map((section) => (
                    <li key={section.id}>
                        <a
                            href={`#${section.id}`}
                            className={`transition-all duration-300 block border-l-2 pl-4 py-0.5 ${activeId === section.id ? "text-cyan-600 border-cyan-500 dark:text-cyan-400 dark:border-cyan-400 font-semibold" : "text-neutral-500 border-transparent hover:border-neutral-300 dark:hover:border-neutral-700 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-neutral-200"}`}
                        >
                            {section.title}
                        </a>
                    </li>
                ))}
            </ul>
        </nav>
    );
}

export function MobileTOC({ sections }: { sections: { id: string; title: string }[] }) {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <div className="xl:hidden mb-12 w-full animate-in fade-in slide-in-from-bottom-4 duration-700 delay-300 fill-mode-both">
            <button onClick={() => setIsOpen(!isOpen)} className="flex w-full items-center justify-between p-5 rounded-2xl bg-white/60 dark:bg-white/[0.03] backdrop-blur-xl border border-white/40 dark:border-white/10 font-medium shadow-xl shadow-blue-900/5 dark:shadow-none transition-all hover:bg-white/80 dark:hover:bg-white/[0.05]">
                <span className="text-xs uppercase tracking-widest text-neutral-600 dark:text-neutral-300 font-bold">Table of Contents</span>
                {isOpen ? <X size={18} className="text-neutral-500" /> : <Menu size={18} className="text-neutral-500" />}
            </button>
            {isOpen && (
                <motion.ul
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-3 p-6 space-y-4 text-sm bg-white/80 dark:bg-neutral-900/80 backdrop-blur-2xl rounded-2xl border border-white/40 dark:border-white/10 shadow-2xl"
                >
                    {sections.map((section) => (
                        <li key={section.id}>
                            <a onClick={() => setIsOpen(false)} href={`#${section.id}`} className="text-neutral-600 hover:text-cyan-600 dark:text-neutral-400 dark:hover:text-cyan-400 font-medium block transition-colors">
                                {section.title}
                            </a>
                        </li>
                    ))}
                </motion.ul>
            )}
        </div>
    );
}

export function CopyHeadingButton({ id, children }: { id: string, children?: React.ReactNode }) {
    const [copied, setCopied] = useState(false);
    return (
        <span className="group relative pr-8 inline-block w-full">
            {children}
            <button
                onClick={() => {
                    const url = new URL(window.location.href);
                    url.hash = id;
                    navigator.clipboard.writeText(url.toString());
                    setCopied(true);
                    setTimeout(() => setCopied(false), 2000);
                }}
                className="absolute right-0 top-1/2 -translate-y-1/2 p-2 text-neutral-400 hover:text-cyan-600 dark:hover:text-cyan-400 opacity-0 group-hover:opacity-100 transition-all duration-300 bg-white dark:bg-neutral-800 shadow-sm border border-neutral-200 dark:border-neutral-700 rounded-lg hover:scale-105"
                aria-label="Copy link to section"
            >
                {copied ? <span className="text-[10px] text-green-500 font-bold uppercase tracking-wider whitespace-nowrap px-1">Copied</span> : <LinkIcon size={14} />}
            </button>
        </span>
    );
}

export function BackToTop() {
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        const handleScroll = () => setVisible(window.scrollY > 600);
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    if (!visible) return null;

    return (
        <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="fixed bottom-8 right-8 p-3.5 rounded-full bg-cyan-500 dark:bg-cyan-500 text-white shadow-[0_0_20px_rgba(6,182,212,0.4)] hover:shadow-[0_0_25px_rgba(6,182,212,0.6)] hover:scale-110 active:scale-95 transition-all z-40 border border-cyan-400 dark:border-cyan-400"
            aria-label="Back to top"
        >
            <ArrowUp size={20} />
        </motion.button>
    );
}

export function ShareArticleButton() {
    const [shared, setShared] = useState(false);
    return (
        <button
            onClick={async () => {
                const url = window.location.href;
                if (navigator.share) {
                    try {
                        await navigator.share({
                            title: document.title,
                            url: url,
                        });
                    } catch (err) { }
                } else {
                    navigator.clipboard.writeText(url);
                    setShared(true);
                    setTimeout(() => setShared(false), 2000);
                }
            }}
            className="flex items-center justify-center gap-2 bg-white/50 hover:bg-white dark:bg-white/5 dark:hover:bg-white/10 backdrop-blur-md border border-neutral-200/50 dark:border-white/10 font-medium py-2 px-5 rounded-full transition-all text-sm text-neutral-700 dark:text-neutral-200 shadow-sm"
        >
            <Share2 size={16} />
            {shared ? "Link Copied!" : "Share Article"}
        </button>
    );
}
