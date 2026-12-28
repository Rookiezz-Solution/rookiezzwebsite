import { Faq, WhyUs } from "@/components/blocks";
import { GoogleReviews } from "@/components/google-reviews";
import { CardTunnel } from "@/components/card-tunnel";
import { Hero } from "@/components/hero";
import { LatestWork } from "@/components/latest-work";
import { OneRoof } from "@/components/one-roof";
import { ProblemSolver } from "@/components/problem-solver";
import { TeamNumbers } from "@/components/team-numbers";
import "@/components/home-glass.css";
import { ContactCta, FeatureBand, Process, Testimonials } from "@/components/sections";

export default function Home() {
  return (
    <div className="home-glass">
      <Hero />
      <OneRoof />
      <TeamNumbers />
      <ProblemSolver />
      <LatestWork />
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
