import { Nav } from "@/components/layout/Nav";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { Practice } from "@/components/sections/Practice";
import { Process } from "@/components/sections/Process";
import { Projects } from "@/components/sections/Projects";
import { Capabilities } from "@/components/sections/Capabilities";
import { Studio } from "@/components/sections/Studio";
import { Contact } from "@/components/sections/Contact";
import { AxonometricBackground } from "@/components/three/AxonometricBackground";

export default function Home() {
  return (
    <>
      <AxonometricBackground />
      <Nav />
      <main className="relative z-[2]">
        <Hero />
        <Practice />
        <Process />
        <Projects />
        <Capabilities />
        <Studio />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
