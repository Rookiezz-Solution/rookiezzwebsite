import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ServiceDetail } from "@/components/detail-pages";
import { serviceList } from "@/content/pages";

export const dynamicParams = false;
export const generateStaticParams = () => serviceList.map((s) => ({ slug: s.slug }));

export async function generateMetadata({ params }: PageProps<"/services/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const s = serviceList.find((x) => x.slug === slug);
  return s ? { title: s.title, description: s.intro } : {};
}

export default async function Page({ params }: PageProps<"/services/[slug]">) {
  const { slug } = await params;
  const s = serviceList.find((x) => x.slug === slug);
  if (!s) notFound();
  return <ServiceDetail service={s} />;
}
