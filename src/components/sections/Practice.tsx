"use client";

import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { Reveal } from "@/components/animations/Reveal";

// Real architecture photography from Pexels (verified IDs)
const images = [
  { src: "https://images.pexels.com/photos/323780/pexels-photo-323780.jpeg", pos: "top-0 left-0 w-[68%] h-[58%]", z: "z-20", alt: "Modern residence façade" },
  { src: "https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg", pos: "bottom-0 right-0 w-[58%] h-[52%]", z: "z-10", alt: "Architectural interior" },
  { src: "https://images.pexels.com/photos/271743/pexels-photo-271743.jpeg", pos: "bottom-[20%] left-[28%] w-[36%] h-[28%]", z: "z-30", alt: "Detail" },
];

export function Practice() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y1 = useTransform(scrollYProgress, [0, 1], [40, -40]);
  const y2 = useTransform(scrollYProgress, [0, 1], [-30, 50]);
  const y3 = useTransform(scrollYProgress, [0, 1], [-12, 28]);
  const ys = [y1, y2, y3];

  return (
    <section id="practice" ref={ref} className="container-x py-[clamp(80px,12vw,160px)]">
      <div className="max-page grid gap-20 lg:grid-cols-[1fr_1.05fr] items-start">
        <div>
          <Reveal><div className="eyebrow mb-4">01 / practice</div></Reveal>
          <Reveal delay={0.08}>
            <h2 className="font-display font-light text-[clamp(34px,4.8vw,68px)] leading-[1.04] tracking-[-0.01em] uppercase text-ink">
              One drawing board. <em className="not-italic font-light text-ochre-2">One conversation.</em>
            </h2>
          </Reveal>
          <Reveal delay={0.18}>
            <p className="text-[clamp(19px,1.5vw,23px)] mt-9 leading-snug text-ink-2 mb-7 font-light">
              Stonewood is a small studio. By design. We take six to eight projects on the books at a time so that the principal architect — Sandeep Kamboj — can be on every site, every week, until handover.
            </p>
          </Reveal>
          <Reveal delay={0.24}>
            <p className="text-ink-2 mb-4 max-w-[480px] font-light">
              We started in 2003 designing residences in DLF and Sushant Lok. The work has since extended to farmhouses on the Gurgaon-Sohna belt, small restaurants in Cyber Hub and South Delhi, and a handful of boutique hotels in the hills.
            </p>
          </Reveal>
          <Reveal delay={0.3}>
            <p className="text-ink-2 max-w-[480px] font-light">
              We don&rsquo;t sub-contract design, we don&rsquo;t operate as a consultancy that drops drawings and leaves. Architecture, interiors, HUDA approvals, structural coordination, MEP, finishing — same studio, same accountability.
            </p>
          </Reveal>
          <Reveal delay={0.36}>
            <a href="#process" className="inline-flex items-center gap-2.5 mt-5 font-mono text-[12px] tracking-[0.22em] uppercase text-ink border-b border-line-2 pb-1 hover:text-ochre-2 hover:border-ochre transition-colors group">
              How a Stonewood project runs <span className="transition-transform group-hover:translate-x-1.5">→</span>
            </a>
          </Reveal>
        </div>

        <figure className="relative aspect-[4/5]">
          {images.map((img, i) => (
            <motion.div key={img.src} className={`absolute rounded-sm overflow-hidden ${img.pos} ${img.z}`} style={{ y: ys[i], boxShadow: "0 30px 80px rgba(26, 24, 20, 0.16), 0 0 0 1px rgba(26, 24, 20, 0.08)" }}>
              <img src={img.src} alt={img.alt} loading="lazy" className="absolute inset-0 w-full h-full object-cover" style={{ filter: "contrast(1.04) saturate(0.85) brightness(1.0)" }} />
            </motion.div>
          ))}
          <figcaption className="absolute -bottom-9 left-0 font-mono text-[11px] tracking-[0.18em] uppercase text-ink-3">Site visit · DLF Phase 4 residence · 2024</figcaption>
        </figure>
      </div>
    </section>
  );
}
