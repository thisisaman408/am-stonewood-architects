"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

const links = [
  { href: "#practice", label: "Practice" },
  { href: "#process", label: "Process" },
  { href: "#projects", label: "Projects" },
  { href: "#capabilities", label: "Capabilities" },
  { href: "#studio", label: "Studio" },
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={cn(
      "fixed inset-x-0 top-0 z-50 transition-[background,padding,backdrop-filter] duration-500",
      scrolled ? "bg-bg/85 py-2.5 backdrop-blur-md border-b border-line" : "py-3.5 bg-transparent"
    )}>
      <div className="max-page container-x flex items-center gap-8">
        <a href="#top" className="flex items-center gap-3.5 font-display">
          <span className="grid place-items-center w-11 h-11 rounded-sm border border-ink/40 text-ink font-display text-base font-medium">SA</span>
          <span className="flex flex-col leading-none">
            <span className="text-[18px] tracking-tight text-ink font-medium uppercase">Stonewood Architects</span>
            <small className="text-[10px] tracking-[0.24em] uppercase font-mono text-ink-3 mt-1.5">studio · gurugram · 2003</small>
          </span>
        </a>

        <nav className="ml-auto hidden lg:flex items-center gap-7 font-mono text-[11.5px] tracking-[0.22em] uppercase">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="text-ink-2 hover:text-ink relative pb-1 transition-colors after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-px after:w-0 after:bg-ochre after:transition-[width] after:duration-500 hover:after:w-full">{l.label}</a>
          ))}
        </nav>

        <a href="#contact" className="hidden md:inline-flex items-center px-5 py-2.5 rounded-sm bg-ink !text-white hover:bg-ochre-2 font-mono text-[11.5px] tracking-[0.22em] uppercase transition-colors">
          Start a project
        </a>

        <button aria-label="Toggle menu" aria-expanded={open} onClick={() => setOpen((v) => !v)} className="lg:hidden ml-auto w-10 h-10 grid place-items-center">
          <span className="flex flex-col gap-[5px]">
            <span className={cn("block w-5 h-px bg-ink transition-transform", open && "translate-y-[6px] rotate-45")} />
            <span className={cn("block w-5 h-px bg-ink transition-opacity", open && "opacity-0")} />
            <span className={cn("block w-5 h-px bg-ink transition-transform", open && "-translate-y-[6px] -rotate-45")} />
          </span>
        </button>
      </div>

      {open && (
        <div className="lg:hidden absolute inset-x-0 top-full bg-bg/95 backdrop-blur-xl border-b border-line">
          <nav className="container-x py-6 flex flex-col gap-5 font-mono text-[13px] tracking-[0.22em] uppercase">
            {links.map((l) => (
              <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="text-ink-2 hover:text-ink">{l.label}</a>
            ))}
            <a href="#contact" onClick={() => setOpen(false)} className="mt-2 inline-flex w-fit px-5 py-2.5 rounded-sm bg-ink !text-white">Start a project</a>
          </nav>
        </div>
      )}
    </header>
  );
}
