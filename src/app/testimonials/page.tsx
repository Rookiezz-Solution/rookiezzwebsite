import type { Metadata } from "next";
import { PageHeader } from "@/components/blocks";
import { GoogleReviews } from "@/components/google-reviews";
import { ContactCta, Testimonials } from "@/components/sections";

export const metadata: Metadata = {
  title: "Testimonials",
  description: "What clients across Tamil Nadu say about working with Rookiezz Solutions, in their own words.",
};

export default function Page() {
  return (
    <>
      <PageHeader
        label="Testimonials"
        title="In our clients' own words."
        intro="NGOs, jewellers, seafood shops and movers, on what changed after working with us. Kept as they wrote them."
      />
      <Testimonials limit={100} />
      <GoogleReviews />
      <ContactCta />
    </>
  );
}
