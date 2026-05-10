"use client";

import Image from "next/image";
import { Reveal } from "@/components/animations/Reveal";

interface Project { name: string; tag: string; year: string; brief: string; img: string; loc: string; }

// Real architecture photography from Pexels (verified IDs)
const projects: Project[] = [
  { name: "Verde House", tag: "Residence", year: "2024", brief: "A 6,400 sqft contemporary villa in DLF Phase 5 with a louvered south façade, sunken courtyard and a triple-height entry void.", img: "https://images.pexels.com/photos/323780/pexels-photo-323780.jpeg", loc: "DLF Phase 5, Gurugram" },
  { name: "Aravalli Farmhouse", tag: "Farmhouse", year: "2023", brief: "12,000 sqft weekend home set into the natural slope of Sohna Road. Stone and timber palette, central reflective pool.", img: "https://images.pexels.com/photos/271743/pexels-photo-271743.jpeg", loc: "Sohna, Gurugram" },
  { name: "Steel House", tag: "Residence", year: "2023", brief: "A four-storey home on a 250 sqyd plot with a CorTen steel-clad north skin and a glass-block southern courtyard.", img: "https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg", loc: "Sushant Lok II, Gurugram" },
  { name: "The Kitchen", tag: "Restaurant", year: "2022", brief: "Open-fire restaurant in Cyber Hub. 3,200 sqft. Exposed-brick wood-fired hearth, custom brass fixtures by Moradabad partners.", img: "https://images.pexels.com/photos/2467285/pexels-photo-2467285.jpeg", loc: "Cyber Hub, Gurugram" },
  { name: "Sirmaur Lodge", tag: "Hospitality", year: "2024", brief: "8-key boutique stay in Himachal — slate-tile pitched roof, full-height glazing facing the deodar forest, in-floor radiant heat.", img: "https://images.pexels.com/photos/2079246/pexels-photo-2079246.jpeg", loc: "Sirmaur, Himachal Pradesh" },
  { name: "Atelier Studio", tag: "Commercial", year: "2024", brief: "Design-firm office on the 12th floor of a Cyber City tower. Pin-up walls, custom-fabricated drawing tables, corner library.", img: "https://images.pexels.com/photos/4112236/pexels-photo-4112236.jpeg", loc: "Cyber City, Gurugram" },
];

function ProjectCard({ p, i }: { p: Project; i: number }) {
  return (
    <Reveal delay={(i % 3) * 0.07}>
      <article className="group flex flex-col cursor-pointer">
        <div className="relative aspect-[4/3] overflow-hidden rounded-sm mb-5 bg-bg-2">
          <Image src={p.img} alt={p.name} fill sizes="(max-width: 768px) 100vw, (max-width: 1100px) 50vw, 33vw" className="object-cover transition-transform duration-700 group-hover:scale-[1.04]" style={{ filter: "contrast(1.05) saturate(0.85)" }} />
          <div className="absolute top-4 left-4 px-3 py-1 rounded-sm bg-bg/95 text-[10px] font-mono uppercase tracking-[0.2em] text-ochre-2">{p.tag} · {p.year}</div>
        </div>
        <h3 className="font-display font-medium text-[26px] uppercase text-ink mb-1 tracking-tight">{p.name}</h3>
        <div className="font-mono text-[11px] tracking-[0.22em] uppercase text-ink-3 mb-4">{p.loc}</div>
        <p className="text-ink-2 text-[15px] leading-relaxed font-light">{p.brief}</p>
      </article>
    </Reveal>
  );
}

export function Projects() {
  return (
    <section id="projects" className="container-x py-[clamp(80px,12vw,160px)]">
      <div className="max-page">
        <div className="mb-16 max-w-[980px]">
          <Reveal><div className="eyebrow mb-4">03 / selected projects</div></Reveal>
          <Reveal delay={0.08}>
            <h2 className="font-display font-light text-[clamp(34px,4.8vw,68px)] leading-[1.04] tracking-[-0.01em] uppercase text-ink">
              Six recent <em className="not-italic font-light text-ochre-2">briefs.</em>
            </h2>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="mt-6 text-ink-2 text-[17px] max-w-[640px] font-light">A selection from the last two years across residential, hospitality and commercial briefs. Full portfolio (PDF, 28 projects, 240 pages) on request.</p>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-14">
          {projects.map((p, i) => <ProjectCard key={p.name} p={p} i={i} />)}
        </div>

        <Reveal delay={0.2}>
          <div className="mt-16 flex flex-wrap gap-3">
            <a href="https://wa.me/919711199524?text=Hi%20Stonewood%20%E2%80%94%20please%20send%20the%20studio%20portfolio%20PDF.%20Thanks." target="_blank" rel="noopener" className="inline-flex items-center gap-2.5 px-6 py-4 rounded-sm bg-ink !text-white font-mono text-[12px] tracking-[0.22em] uppercase hover:bg-ochre-2 hover:-translate-y-0.5 transition-all">
              Get the portfolio PDF on WhatsApp
            </a>
            <a href="#contact" className="inline-flex items-center gap-2.5 px-6 py-4 rounded-sm border border-line-2 text-ink hover:border-ink hover:bg-bg-2 font-mono text-[12px] tracking-[0.22em] uppercase transition-colors">
              Or brief us
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
