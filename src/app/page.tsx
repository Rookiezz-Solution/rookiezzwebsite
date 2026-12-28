import { GoogleReviews } from "@/components/google-reviews";
import { CardTunnel } from "@/components/card-tunnel";
import { Hero } from "@/components/hero";
import { LatestWork } from "@/components/latest-work";
import { LaunchSteps } from "@/components/launch-steps";
import { OneRoof } from "@/components/one-roof";
import { ProblemSolver } from "@/components/problem-solver";
import { ProductStage } from "@/components/product-stage";
import { TeamNumbers } from "@/components/team-numbers";
import "@/components/home-glass.css";
import { ContactCta, Testimonials } from "@/components/sections";
import { WhyUs } from "@/components/why-us";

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
      <LaunchSteps />
      <Testimonials />
      <GoogleReviews limit={6} />
      <ContactCta />
    </div>
  );
}
