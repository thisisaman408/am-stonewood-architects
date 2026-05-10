"use client";

import { Reveal } from "@/components/animations/Reveal";

const caps = [
  { num: "01", title: "Architecture", body: "Concept · schematic · construction drawings · structural coordination · façade engineering · sustainable strategy. Residential, hospitality, commercial." },
  { num: "02", title: "Interiors", body: "Spatial planning · joinery · finishes · hardware · lighting · soft furnishings. Often the second phase after handover, but we do interior-only briefs too." },
  { num: "03", title: "Turnkey build", body: "Drawings to handover under one studio. Single point of accountability. We pre-qualify three contractors and tender each phase competitively." },
  { num: "04", title: "Approvals", body: "HUDA, DTCP, environmental, fire NOC, occupancy. We file, follow up and clear the file. Most clients never need to set foot in a government office." },
];

export function Capabilities() {
  return (
    <section id="capabilities" className="container-x py-[clamp(80px,12vw,160px)]">
      <div className="max-page">
        <div className="mb-16">
          <Reveal><div className="eyebrow mb-4">04 / capabilities</div></Reveal>
          <Reveal delay={0.08}>
            <h2 className="font-display font-light text-[clamp(34px,4.8vw,68px)] leading-[1.04] tracking-[-0.01em] uppercase text-ink">
              Four services. <em className="not-italic font-light text-ochre-2">Same accountability.</em>
            </h2>
          </Reveal>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {caps.map((c, i) => (
            <Reveal key={c.num} variant={i % 2 === 0 ? "slideRight" : "slideLeft"}>
              <div className="border border-line p-12 hover:border-ink hover:-translate-y-1 transition-all duration-500 bg-paper/50 backdrop-blur-sm">
                <div className="font-mono text-[12px] tracking-[0.32em] text-ochre-2 mb-6">{c.num}</div>
                <h3 className="font-display font-medium text-[30px] text-ink uppercase tracking-tight mb-4">{c.title}</h3>
                <p className="text-ink-2 text-[15.5px] leading-relaxed font-light">{c.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
