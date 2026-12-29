import type { Metadata } from "next";
import { ServicesList, ServicesOpening, ServicesSteps, ServicesTalk } from "@/components/services-story";

export const metadata: Metadata = {
  title: "Services",
  description: "AI solutions, websites, web and mobile apps, ERP and CRM, branding, SEO, Google and Meta ads, and video production from Rookiezz Solutions in Chennai.",
};

export default function ServicesPage() {
  return (
    <div className="sv">
      <div aria-hidden className="sv-back" />
      <ServicesOpening />
      <ServicesList />
      <ServicesSteps />
      <ServicesTalk />
    </div>
  );
}
