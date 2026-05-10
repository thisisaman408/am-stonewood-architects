"use client";

import { Reveal } from "@/components/animations/Reveal";

const steps = [
  { num: "01", title: "Brief", body: "Two-hour conversation in the studio. Site walk if it's local. We end the meeting with a one-page Stonewood brief — what we heard, what we'd test, what we'd push back on." },
  { num: "02", title: "Concept", body: "Two to three concept directions in 4 weeks — sketches, massing models, mood boards. Presented in person on physical boards, not over email. We expect you to disagree with at least one." },
  { num: "03", title: "Drawings", body: "Working drawings, structural coordination, MEP layouts, façade details — typically 10–14 weeks. Every change tracked. You sign every drawing set before we move." },
  { num: "04", title: "Approval", body: "HUDA / DTCP submission, fire NOC, environmental clearance where needed. We carry the file ourselves — we know the offices, we know the back-rooms." },
  { num: "05", title: "Build", body: "Weekly site visits by the principal, daily by the project architect. We work with three trusted contractors and pick the right one for the brief. Bills audited line by line." },
  { num: "06", title: "Handover", body: "Snag list, fix list, defects-liability for one year. We come back two years on, free, to see how the building is wearing — that's how we learn." },
];

export function Process() {
  return (
    <section id="process" className="container-x py-[clamp(80px,12vw,160px)]">
      <div className="max-page">
        <Reveal><div className="eyebrow mb-4">02 / process</div></Reveal>
        <Reveal delay={0.08}>
          <h2 className="font-display font-light text-[clamp(34px,4.8vw,68px)] leading-[1.04] tracking-[-0.01em] uppercase text-ink mb-16">
            Brief to handover. <em className="not-italic font-light text-ochre-2">Twelve to twenty-six months.</em>
          </h2>
        </Reveal>

        <ol className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-line border-y border-line list-none">
          {steps.map((s, i) => (
            <Reveal key={s.title} delay={(i % 3) * 0.06}>
              <li className="bg-bg p-12 h-full transition-colors duration-500 hover:bg-bg-2">
                <div className="font-mono text-[12px] tracking-[0.32em] uppercase text-ochre-2 mb-5">{s.num}</div>
                <h3 className="font-display font-medium text-[28px] text-ink mb-4 uppercase tracking-tight">{s.title}</h3>
                <p className="text-ink-2 text-[15px] leading-relaxed font-light">{s.body}</p>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
