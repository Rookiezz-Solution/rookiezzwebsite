import { FeedbackWall, wallReviews } from "@/components/feedback-wall";
import { GoogleReviews } from "@/components/google-reviews";
import { CardTunnel } from "@/components/card-tunnel";
import { EnquireStrip } from "@/components/enquire";
import { Closing } from "@/components/closing";
import { Hero } from "@/components/hero";
import { LatestWork } from "@/components/latest-work";
import { LaunchSteps } from "@/components/launch-steps";
import { OneRoof } from "@/components/one-roof";
import { ProblemSolver } from "@/components/problem-solver";
import { ProductRooms } from "@/components/product-rooms";
import { TeamNumbers } from "@/components/team-numbers";
import "@/components/home-glass.css";
import { WhyUs } from "@/components/why-us";

export default function Home() {
  return (
    <div className="home-glass">
      <Hero />
      <OneRoof />
      <TeamNumbers />
      <ProblemSolver />
      <LatestWork />
      <EnquireStrip
        title="Have a project like these?"
        body="Tell us what you need. We reply within one working day."
        message="Hi Rookiezz, I saw your work and I have a project in mind."
      />
      <ProductRooms />
      <CardTunnel />
      <WhyUs />
      <EnquireStrip
        title="Talk to the people who would build it."
        body="A short message is enough to get started."
        message="Hi Rookiezz, I'd like to talk to your team about a project."
      />
      <LaunchSteps />
      <FeedbackWall />
      <GoogleReviews limit={6} skip={wallReviews} />
      <Closing />
    </div>
  );
}
