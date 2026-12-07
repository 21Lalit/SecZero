import Image from "next/image";
import { LinkButton, Section } from "@/components/ui/primitives";
import { products, categories } from "@/features/catalogue/data";
import { Directory } from "@/components/layout/feature-page";
import { ProductCard } from "@/components/ecommerce/product-card";

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="hero-copy stack">
          <p className="eyebrow">Halo One &nbsp; / &nbsp; Wireless audio</p>
          <h1>A quieter kind of sound.</h1>
          <p className="lead">
            Meet Halo One. Over-ear headphones in a soft indigo finish, made for
            everyday listening.
          </p>
          <div className="actions">
            <LinkButton href="/shop">Shop the collection</LinkButton>
            <LinkButton href="/security-center" variant="secondary">
              Security Center
            </LinkButton>
          </div>
        </div>
        <div className="hero-stage">
          <Image
            src="/images/halo.svg"
            width={640}
            height={540}
            priority
            unoptimized
            alt="Halo One headphones with a satin lilac headband and indigo ear cups"
          />
          <span>Halo One · Indigo mist</span>
        </div>
      </section>
      <Section id="collection" aria-labelledby="edit-title">
        <p className="eyebrow">Featured products</p>
        <h2 id="edit-title">The everyday edit</h2>
        <p className="sub">
          Three pieces for your wrist, desk and daily carry. Illustrative prices
          in INR.
        </p>
        <div className="product-grid">
          {products.slice(1, 4).map((p) => (
            <ProductCard key={p.name} product={p} />
          ))}
        </div>
      </Section>
      <Section>
        <p className="eyebrow">Collections</p>
        <h2>Find your everyday essentials.</h2>
        <Directory
          label="Shop collections"
          items={categories.map((c) => ({
            title: c.label,
            href: "/shop/category/" + c.slug,
            detail: c.description,
          }))}
        />
      </Section>
      <Section>
        <p className="eyebrow">New arrivals</p>
        <h2>Small additions to your setup.</h2>
        <div className="product-grid">
          {products
            .slice(-3)
            .reverse()
            .map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
        </div>
      </Section>
      <Section>
        <div className="banner stack">
          <p className="eyebrow">Security Center</p>
          <h2>Behind an order.</h2>
          <p>Follow a purchase from sign-in to the ownership check.</p>
          <LinkButton href="/security-center/tour">Preview the tour</LinkButton>
        </div>
        <Directory
          label="Explore SecZero"
          items={[
            {
              href: "/privacy-lab",
              title: "Privacy & Exposure Lab",
              detail:
                "Explore what a permission can reveal using fictional samples.",
            },
            {
              href: "/about",
              title: "Meet the project",
              detail: "The storefront and the people behind its design.",
            },
          ]}
        />
      </Section>
    </>
  );
}
