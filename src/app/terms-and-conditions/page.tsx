import { LegalPage, legalMetadata } from "@/components/legal-page";

export const metadata = legalMetadata("terms-and-conditions");

export default function Page() {
  return <LegalPage slug="terms-and-conditions" />;
}
