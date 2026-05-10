import { Reveal } from "@/components/animations/Reveal";
import { SITE } from "@/lib/utils";

export function Studio() {
  return (
    <section id="studio" className="container-x py-[clamp(80px,12vw,160px)]">
      <div className="max-page grid gap-20 lg:grid-cols-[1.2fr_1fr] items-start">
        <div>
          <Reveal><div className="eyebrow mb-4">05 / the studio</div></Reveal>
          <Reveal delay={0.08}>
            <h2 className="font-display font-light text-[clamp(34px,4.8vw,68px)] leading-[1.04] tracking-[-0.01em] uppercase text-ink">
              Visit the office. <em className="not-italic font-light text-ochre-2">Walk the table.</em>
            </h2>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="mt-6 text-ink-2 max-w-[520px] font-light">
              We work out of a 2,400 sqft studio in Sector 46 with a long pin-up wall, a heavy timber drawing-table and a small library. Briefs are easier in the studio than over coffee at a hotel — easier to spread paper out.
            </p>
          </Reveal>
          <Reveal delay={0.24}>
            <ul className="mt-9 grid gap-5 list-none">
              {[
                ["Studio", SITE.studioAddress],
                ["Satellite", SITE.satelliteAddress],
                ["Direct line", <a key="p" href={`tel:${SITE.phoneHref}`} className="hover:text-ochre-2">{SITE.phone}</a>],
                ["WhatsApp", <a key="w" href={SITE.whatsapp} target="_blank" rel="noopener" className="hover:text-ochre-2">{SITE.phone}</a>],
                ["Studio email", <a key="e" href={`mailto:${SITE.email}`} className="hover:text-ochre-2">{SITE.email}</a>],
              ].map(([k, v], i) => (
                <li key={i} className="grid grid-cols-1 sm:grid-cols-[140px_1fr] gap-4 border-t border-line pt-4 text-[15.5px] text-ink-2">
                  <strong className="font-mono text-[11px] tracking-[0.24em] uppercase text-ink-3 font-normal">{k}</strong>
                  <span className="font-light">{v}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <Reveal variant="scaleIn">
          <aside className="border border-line-2 p-12 rounded-sm relative bg-paper/60 backdrop-blur-sm">
            <div className="font-mono text-[10.5px] tracking-[0.28em] uppercase text-ochre-2 mb-3">Principal architect</div>
            <h3 className="font-display font-medium text-[34px] text-ink uppercase tracking-tight mb-2">{SITE.founder}</h3>
            <p className="text-ink-3 text-[14px] mb-6 font-mono tracking-[0.06em]">B.Arch · 22 yrs · COA / HUDA / DTCP</p>
            <p className="text-ink-2 text-[16px] leading-relaxed font-light italic">
              &ldquo;A drawing is a hypothesis. A site is the test. Most of what I learn, I learn standing in the half-built building, with the contractor and a coffee, asking the wall what it wants.&rdquo;
            </p>
          </aside>
        </Reveal>
      </div>
    </section>
  );
}
