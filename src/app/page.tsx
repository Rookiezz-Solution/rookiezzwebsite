import { Faq, WhyUs } from "@/components/blocks";
import { GoogleReviews } from "@/components/google-reviews";
import { CardTunnel } from "@/components/card-tunnel";
import { Hero } from "@/components/hero";
import { LatestWork } from "@/components/latest-work";
import { OneRoof } from "@/components/one-roof";
import { ProblemSolver } from "@/components/problem-solver";
import { ProductStage } from "@/components/product-stage";
import { TeamNumbers } from "@/components/team-numbers";
import "@/components/home-glass.css";
import { ContactCta, Process, Testimonials } from "@/components/sections";

export default function Home() {
  return (
    <div className="home-glass">
      <Hero />
      <OneRoof />
      <TeamNumbers />
      <ProblemSolver />
      <LatestWork />
      <ProductStage />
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
