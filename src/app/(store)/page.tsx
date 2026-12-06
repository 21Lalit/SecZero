import Image from "next/image";
import { LinkButton, Section } from "@/components/ui/primitives";
import { collection, ProductCard } from "@/components/ecommerce/product-card";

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
            <LinkButton href="#collection">Explore the edit</LinkButton>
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
          Three pieces from the illustrative collection. Shopping arrives in a
          later phase.
        </p>
        <div className="product-grid">
          {collection.map((p) => (
            <ProductCard key={p.name} product={p} />
          ))}
        </div>
      </Section>
    </>
  );
}
