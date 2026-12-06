import type { Metadata } from "next";
import { Capabilities } from "./_components/capabilities";
import { CtaBand } from "./_components/cta-band";
import { Hero } from "./_components/hero";
import { Stats } from "./_components/stats";
import { Tools } from "./_components/tools";
import { Vision } from "./_components/vision";
import { Work } from "./_components/work";
import { site } from "./_data/site";

export const metadata: Metadata = {
  title: { absolute: `${site.owner} | ${site.role} | ${site.brand}` },
  description: site.description,
};

export default function Home() {
  return (
    <>
      <Hero />
      <Stats />
      <Tools />
      <Capabilities />
      <Work />
      <Vision />
      <CtaBand note={site.availability} />
    </>
  );
}
