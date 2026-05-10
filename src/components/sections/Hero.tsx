"use client";

import { motion } from "motion/react";
import { Counter } from "@/components/animations/Counter";

export function Hero() {
  return (
    <section id="top" className="relative min-h-[100svh] flex items-center container-x pt-32 pb-20 overflow-hidden">
      <div className="max-page relative z-10 w-full max-w-[1240px]">
        <motion.div
          className="eyebrow mb-9"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="pulse-dot" />
          Architecture &amp; interiors · Gurugram · since 2003
        </motion.div>

        <h1 className="font-display font-light text-ink leading-[0.94] tracking-[-0.025em] text-[clamp(48px,9.5vw,150px)]">
          {[
            ["Form follows"],
            ["the ", "site, "],
            ["the ", "client, "],
            ["the ", "season."],
          ].map((line, li) => (
            <span key={li} className="block overflow-hidden">
              <motion.span
                className="inline-block uppercase"
                initial={{ y: "110%" }}
                animate={{ y: "0%" }}
                transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1], delay: 0.18 + li * 0.1 }}
              >
                {line.map((seg, si) =>
                  si === 1 ? <em key={si} className="not-italic font-light text-ochre-2">{seg}</em> : <span key={si}>{seg}</span>
                )}
              </motion.span>
            </span>
          ))}
        </h1>

        <motion.p
          className="mt-9 max-w-[600px] text-ink-2 text-[19px] leading-relaxed"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.7 }}
        >
          A small Gurugram studio led by Sandeep Kamboj — twenty-two years of practice across residences, farmhouses, restaurants and small commercial buildings. We work concept to handover, on a single drawing-board.
        </motion.p>

        <motion.div
          className="mt-10 flex gap-3.5 flex-wrap"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.85 }}
        >
          <a href="#projects" className="inline-flex items-center gap-2.5 px-6 py-4 rounded-sm bg-ink !text-white font-mono text-[12px] tracking-[0.22em] uppercase hover:bg-ochre-2 hover:-translate-y-0.5 transition-all">
            See the projects
            <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
              <path d="M5 12h14M13 5l7 7-7 7" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
          <a href="#contact" className="inline-flex items-center gap-2.5 px-6 py-4 rounded-sm border border-line-2 text-ink hover:border-ink hover:bg-bg-2 font-mono text-[12px] tracking-[0.22em] uppercase transition-colors">
            Brief us
          </a>
        </motion.div>

        <motion.div
          className="mt-20 grid grid-cols-2 sm:grid-cols-4 gap-8 max-w-[840px] border-t border-line pt-8"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 1.0 }}
        >
          {[
            { n: 22, l: "years in practice" },
            { n: 86, l: "completed projects" },
            { n: 14, l: "ongoing sites" },
            { n: 7, l: "in-house team" },
          ].map((m) => (
            <div key={m.l} className="flex flex-col gap-1.5">
              <Counter to={m.n} className="font-display text-[clamp(34px,3.4vw,52px)] font-light text-ink tracking-[-0.02em]" />
              <span className="font-mono text-[11px] tracking-[0.22em] uppercase text-ink-3">{m.l}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
