import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CaseStudyDetailPage } from "@/components/detail-pages";
import { caseStudyDetails } from "@/content/pages";
import { caseStudies } from "@/content/site";

export const dynamicParams = false;
export const generateStaticParams = () => caseStudyDetails.map((c) => ({ slug: c.slug }));

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const c = caseStudyDetails.find((x) => x.slug === slug);
  if (!c) return {};
  const card = caseStudies.find((x) => x.client === c.client);
  return { title: `${c.client} case study`, description: card?.body };
}

export default async function Page({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  if (!caseStudyDetails.some((c) => c.slug === slug)) notFound();
  return <CaseStudyDetailPage slug={slug} />;
}
