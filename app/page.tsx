import { Suspense } from "react";
import Hero from "@/components/Hero";
import Screens from "@/components/Screens";
import DemoForm from "@/components/DemoForm";
import { Faq, homeFaqs } from "@/components/Faq";
import { SectionHead, Reveal } from "@/components/ui";
import { About, Journey, Modules, Roles, Benefits, HowItWorks } from "@/components/HomeSections";

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Journey />
      <Modules />
      <Screens />
      <Roles />
      <Benefits />
      <HowItWorks />
      <section id="faq" className="mesh py-24">
        <div className="mx-auto max-w-4xl px-5">
          <SectionHead eyebrow="FAQ" title="Questions hospitals ask us" sub="Straight answers about modules, multi-branch isolation, privacy and getting started." />
          <Reveal><Faq items={homeFaqs} /></Reveal>
        </div>
      </section>
      <Suspense fallback={null}><DemoForm /></Suspense>
    </>
  );
}
