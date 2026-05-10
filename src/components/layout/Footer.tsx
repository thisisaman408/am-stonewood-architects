import { SITE } from "@/lib/utils";

export function Footer() {
  return (
    <footer className="border-t border-line mt-12 pt-20 pb-8 container-x">
      <div className="max-page grid gap-16 md:grid-cols-[1fr_1.5fr] items-start">
        <div className="flex items-start gap-3.5">
          <span className="grid place-items-center w-11 h-11 rounded-sm border border-ink/40 text-ink font-display text-base font-medium">SA</span>
          <div>
            <strong className="block font-display text-[20px] tracking-tight text-ink uppercase">{SITE.name}</strong>
            <small className="text-ink-3 text-[13px] block mt-1">{SITE.tagline}</small>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
          <div>
            <h5 className="font-mono text-[11px] tracking-[0.22em] uppercase text-ink-3 mb-3.5">Studio</h5>
            <p className="text-ink-2 text-[14.5px] leading-7">
              2778, Sector 46<br />
              Gurugram 122001<br />
              Haryana · India
            </p>
          </div>
          <div>
            <h5 className="font-mono text-[11px] tracking-[0.22em] uppercase text-ink-3 mb-3.5">Reach us</h5>
            <p className="text-ink-2 text-[14.5px] leading-7">
              <a href={`tel:${SITE.phoneHref}`} className="hover:text-ochre-2">{SITE.phone}</a><br />
              <a href={SITE.whatsapp} className="hover:text-ochre-2" target="_blank" rel="noopener">WhatsApp</a><br />
              <a href={`mailto:${SITE.email}`} className="hover:text-ochre-2">{SITE.email}</a>
            </p>
          </div>
          <div>
            <h5 className="font-mono text-[11px] tracking-[0.22em] uppercase text-ink-3 mb-3.5">Practice</h5>
            <p className="text-ink-2 text-[14.5px] leading-7">
              Council of Architecture · COA<br />
              HUDA · DTCP registered<br />
              Member · IIID Delhi chapter
            </p>
          </div>
        </div>
      </div>
      <div className="max-page mt-12 pt-6 border-t border-line flex flex-wrap gap-3 justify-between font-mono text-[11px] tracking-[0.18em] uppercase text-ink-3">
        <span>© Stonewood Architects · Gurugram · est. 2003</span>
        <span>Site by AM Web Studio</span>
      </div>
    </footer>
  );
}
