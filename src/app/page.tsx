import { CaseStudies, Faq, Stats, WhyUs, container, section } from "@/components/blocks";
import { GoogleReviews } from "@/components/google-reviews";
import { CardTunnel } from "@/components/card-tunnel";
import { Hero } from "@/components/hero";
import { OneRoof } from "@/components/one-roof";
import { ProblemSolver } from "@/components/problem-solver";
import { LitStatement, PhotoStrip } from "@/components/motion-blocks";
import { stripPhotos, statement } from "@/content/site";
import "@/components/home-glass.css";
import { ClientStrip, ContactCta, FeatureBand, Process, Testimonials } from "@/components/sections";

export default function Home() {
  return (
    <div className="home-glass">
      <Hero />
      <OneRoof />
      <Stats />
      <ClientStrip />
      <section aria-label="About Rookiezz" className={`${section} pt-0`}>
        <div className={container}>
          <LitStatement
            text={statement}
            className="max-w-[24ch] font-display text-[clamp(32px,4.6vw,64px)] font-medium leading-[1.08] tracking-[-0.03em] sm:max-w-[30ch]"
          />
        </div>
        <div className="mt-[clamp(48px,6vw,96px)]">
          <PhotoStrip photos={stripPhotos} />
        </div>
      </section>
      <ProblemSolver />
      <CaseStudies limit={4} />
      <FeatureBand
        label="Our own products"
        title="Clinic and retail software, ready to run this week."
        body="Alongside client work, we build, run and support our own products. See them working, then start."
        link={{ label: "Explore products", href: "/products" }}
      />
      <CardTunnel />
      <WhyUs />
      <Process />
      <Testimonials />
      <GoogleReviews limit={6} />
      <Faq />
      <ContactCta />
    </div>
  );
}
