import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { container } from "@/components/blocks";
import { ProductPanel, ProductSections } from "@/components/product-pages";
import { ContactCta } from "@/components/sections";
import { products } from "@/content/products";

export const dynamicParams = false;
export const generateStaticParams = () => products.map((p) => ({ slug: p.slug }));

export async function generateMetadata(props: PageProps<"/products/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  const p = products.find((x) => x.slug === slug);
  if (!p) return {};
  return { title: p.name, description: `${p.title} ${p.sub}` };
}

export default async function ProductPage(props: PageProps<"/products/[slug]">) {
  const { slug } = await props.params;
  const p = products.find((x) => x.slug === slug);
  if (!p) notFound();
  return (
    <>
      <section className="pt-[clamp(96px,9vw,128px)]">
        <div className={container}>
          <ProductPanel product={p} level="h1" />
        </div>
      </section>
      <ProductSections product={p} />
      <ContactCta />
    </>
  );
}
