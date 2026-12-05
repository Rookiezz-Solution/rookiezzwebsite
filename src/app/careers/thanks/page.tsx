import type { Metadata } from "next";
import { container, section } from "@/components/blocks";
import { Button } from "@/components/ui";

export const metadata: Metadata = {
  title: "Application received",
  description: "Thanks for applying to Rookiezz Solutions.",
  robots: { index: false },
};

/** FormSubmit sends applicants here after their application is emailed to HR. */
export default function Page() {
  return (
    <section className={`${section} pt-[clamp(108px,11vw,148px)]`}>
      <div className={container}>
        <div
          role="status"
          className="glass max-w-2xl rounded-3xl border border-brand/50 p-10"
        >
          <p className="font-display text-4xl font-semibold tracking-[-0.03em]">
            Thanks, your application is in.
          </p>
          <p className="mt-4 leading-relaxed text-muted">
            Our HR team has your details and CV. We read every application and
            reply within a week, usually by email or WhatsApp.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href="/work/">See our work</Button>
            <Button href="/" variant="ghost">
              Back to home
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
