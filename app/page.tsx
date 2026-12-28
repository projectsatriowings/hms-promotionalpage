import { Suspense } from "react";
import Hero from "@/components/Hero";
import Screens from "@/components/Screens";
import DemoForm from "@/components/DemoForm";
import { Faq, homeFaqs } from "@/components/Faq";
import { SectionHead, Reveal } from "@/components/ui";
import { About, Journey, Modules, Roles, Safeguards } from "@/components/HomeSections";

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Roles />
      <Journey />
      <Modules />
      <Screens />
      <Safeguards />
      <section id="faq" className="mesh bg-canvas py-10 lg:py-12">
        <div className="mx-auto max-w-4xl px-5">
          <SectionHead eyebrow="FAQ" title="Questions hospitals ask us" sub="Straight answers about modules, multi-branch isolation, privacy and getting started." />
          <Reveal><Faq items={homeFaqs} /></Reveal>
        </div>
      </section>
      <Suspense fallback={null}><DemoForm /></Suspense>
    </>
  );
}
