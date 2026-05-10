"use client";

import { useState, type FormEvent } from "react";
import { Reveal } from "@/components/animations/Reveal";

export function Contact() {
  const [form, setForm] = useState({ name: "", typology: "", site: "", message: "" });

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const text = `New brief — ${form.name ? form.name : ""}${form.typology ? ` · ${form.typology}` : ""}${form.site ? ` · ${form.site}` : ""}: ${form.message || "Project enquiry."}`;
    window.location.href = `https://wa.me/919711199524?text=${encodeURIComponent(text)}`;
  };

  return (
    <section id="contact" className="container-x py-[clamp(80px,12vw,160px)]">
      <div className="max-page max-w-[1080px] mx-auto grid lg:grid-cols-[1fr_1.1fr] gap-16 items-start">
        <div>
          <Reveal><div className="eyebrow mb-4">06 / brief us</div></Reveal>
          <Reveal delay={0.08}>
            <h2 className="font-display font-light text-[clamp(34px,4.8vw,68px)] leading-[1.04] tracking-[-0.01em] uppercase text-ink">
              Tell us about <em className="not-italic font-light text-ochre-2">the site.</em>
            </h2>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="mt-6 mb-8 text-ink-2 text-[17px] max-w-[480px] font-light">
              Plot size, location, who's living/working there, your rough budget, your rough timeline. Three or four sentences are plenty. We come back within two business days with a fee proposal and a site-visit slot.
            </p>
          </Reveal>
        </div>

        <Reveal delay={0.18}>
          <form onSubmit={submit} className="grid grid-cols-1 sm:grid-cols-2 gap-6 border border-line p-10 bg-paper/50 backdrop-blur-sm rounded-sm">
            <div className="flex flex-col gap-2">
              <label htmlFor="name" className="font-mono text-[11px] tracking-[0.22em] uppercase text-ink-3">Name</label>
              <input id="name" type="text" autoComplete="name" required value={form.name} onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))} className="bg-transparent border-0 border-b border-line-2 py-2.5 text-ink text-[16px] outline-none focus:border-ochre transition-colors" />
            </div>
            <div className="flex flex-col gap-2">
              <label htmlFor="typology" className="font-mono text-[11px] tracking-[0.22em] uppercase text-ink-3">Typology</label>
              <input id="typology" type="text" placeholder="Residence · F&amp;B · Hotel·" required value={form.typology} onChange={(e) => setForm((f) => ({ ...f, typology: e.target.value }))} className="bg-transparent border-0 border-b border-line-2 py-2.5 text-ink text-[16px] outline-none focus:border-ochre transition-colors" />
            </div>
            <div className="sm:col-span-2 flex flex-col gap-2">
              <label htmlFor="site" className="font-mono text-[11px] tracking-[0.22em] uppercase text-ink-3">Site / location</label>
              <input id="site" type="text" placeholder="DLF Phase 4, 500 sqyd corner plot" required value={form.site} onChange={(e) => setForm((f) => ({ ...f, site: e.target.value }))} className="bg-transparent border-0 border-b border-line-2 py-2.5 text-ink text-[16px] outline-none focus:border-ochre transition-colors" />
            </div>
            <div className="sm:col-span-2 flex flex-col gap-2">
              <label htmlFor="message" className="font-mono text-[11px] tracking-[0.22em] uppercase text-ink-3">Brief</label>
              <textarea id="message" rows={4} placeholder="Three-storey home, four bedrooms, contemporary, occupancy by Diwali 2027…" value={form.message} onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))} className="bg-transparent border-0 border-b border-line-2 py-2.5 text-ink text-[16px] outline-none resize-y focus:border-ochre transition-colors" />
            </div>
            <button type="submit" className="sm:col-span-2 mt-3 inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-sm bg-ink !text-white font-mono text-[12px] tracking-[0.22em] uppercase hover:bg-ochre-2 hover:-translate-y-0.5 transition-all">
              Send via WhatsApp
            </button>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
