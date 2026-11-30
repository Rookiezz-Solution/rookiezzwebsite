import { LegalPage, legalMetadata } from "@/components/legal-page";

export const metadata = legalMetadata("delivery-policy");

export default function Page() {
  return <LegalPage slug="delivery-policy" />;
}
