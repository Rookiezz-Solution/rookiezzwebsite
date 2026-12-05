import { LegalPage, legalMetadata } from "@/components/legal-page";

export const metadata = legalMetadata("cancellation-refund-policy");

export default function Page() {
  return <LegalPage slug="cancellation-refund-policy" />;
}
