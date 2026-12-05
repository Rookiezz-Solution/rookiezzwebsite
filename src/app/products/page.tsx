import type { Metadata } from "next";
import { PageHeader, container, section } from "@/components/blocks";
import { ProductPanel } from "@/components/product-pages";
import { ContactCta } from "@/components/sections";
import { products, productsPage } from "@/content/products";

export const metadata: Metadata = {
  title: "Products",
  description:
    "Ready-to-use software from Rookiezz Solutions: Clinic Management for Indian clinics and a Retail ERP for shops, both built, run and supported by our team.",
};

export default function ProductsPage() {
  return (
    <>
      <PageHeader label={productsPage.label} title={productsPage.title} intro={productsPage.intro} />
      <section aria-label="Our products" className={`${section} pt-0`}>
        <div className={`${container} grid gap-6`}>
          {products.map((p) => (
            <ProductPanel key={p.slug} product={p} level="h2" detailsLink />
          ))}
        </div>
      </section>
      <ContactCta />
    </>
  );
}
