import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { Bento } from "@/components/sections/bento";
import { Cta } from "@/components/sections/cta";
import { Faq } from "@/components/sections/faq";
import { Hero } from "@/components/sections/hero";

/**
 * The landing page is a composition of sections and nothing else — ordering and
 * adding sections happens here, never inside a section.
 */
export default function Home() {
  return (
    <>
      <SiteHeader />
      <main className="flex-1">
        <Hero />
        <Bento />
        <Faq />
        <Cta />
      </main>
      <SiteFooter />
    </>
  );
}
