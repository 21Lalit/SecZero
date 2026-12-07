"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { FeaturePage, Facts } from "@/components/layout/feature-page";
import { Art } from "@/components/ecommerce/art";
import { Button, Select, Input, LinkButton } from "@/components/ui/primitives";
import { Dialog } from "@/components/ui/dialog";
import { useCart, type CartLine } from "./state";
import { money, productById, totals } from "../catalogue/data";
import { sampleAddress } from "../account/data";
function Summary({ lines }: { lines: CartLine[] }) {
  const amount = totals(
    lines.map((l) => ({ ...l, pricePaise: productById(l.id)!.pricePaise })),
  );
  return (
    <aside className="card stack">
      <h2>Estimated total</h2>
      <Facts
        items={[
          ["Subtotal", money(amount.subtotal)],
          ["Illustrative tax · 5%", money(amount.tax)],
          ["Mock delivery", money(amount.delivery)],
          ["Total", money(amount.total)],
        ]}
      />
      <p>
        Delivery is ₹99 for subtotals below ₹5,000. All amounts are local
        estimates.
      </p>
    </aside>
  );
}
export function CartPage() {
  const cart = useCart();
  return (
    <FeaturePage
      eyebrow="Demo store"
      title="Your bag."
      intro="Quantities and estimates apply to this preview session."
    >
      {cart.count ? (
        <>
          <div className="panels">
            <div className="stack">
              {cart.lines.map(({ id, quantity }) => {
                const p = productById(id)!;
                return (
                  <article className="bag-line" key={id}>
                    <Art image={p.image} alt={p.alt} />
                    <div>
                      <h2>
                        <Link href={"/products/" + id}>{p.name}</Link>
                      </h2>
                      <p>{money(p.pricePaise)} each</p>
                      <div className="actions">
                        <Button
                          variant="secondary"
                          aria-label={"Decrease " + p.name}
                          disabled={quantity <= 1}
                          onClick={() => cart.setQuantity(id, quantity - 1)}
                        >
                          −
                        </Button>
                        <span>{quantity}</span>
                        <Button
                          variant="secondary"
                          aria-label={"Increase " + p.name}
                          disabled={quantity >= p.stock}
                          onClick={() => cart.setQuantity(id, quantity + 1)}
                        >
                          +
                        </Button>
                      </div>
                      <Dialog
                        title={"Remove " + p.name + "?"}
                        trigger={"Remove " + p.name}
                        confirm={{
                          label: "Remove item",
                          run: () => cart.setQuantity(id, 0),
                        }}
                      >
                        This removes the item from this bag.
                      </Dialog>
                    </div>
                  </article>
                );
              })}
            </div>
            <Summary lines={cart.lines} />
          </div>
          <p role="status">{cart.count} items in your preview bag.</p>
          <div className="actions">
            <LinkButton href="/preview/checkout">Preview checkout</LinkButton>
            <Link href="/shop">Continue shopping</Link>
          </div>
        </>
      ) : (
        <>
          <h2>Your bag is empty</h2>
          <LinkButton href="/shop">Browse products</LinkButton>
        </>
      )}
    </FeaturePage>
  );
}
export function Checkout({ confirmation = false }: { confirmation?: boolean }) {
  const cart = useCart(),
    router = useRouter();
  const [mode, setMode] = useState("sample"),
    [label, setLabel] = useState(""),
    [city, setCity] = useState(""),
    [attempt, setAttempt] = useState(false);
  const chosenCity = mode === "sample" ? sampleAddress.city : city.trim();
  return (
    <FeaturePage
      eyebrow="Synthetic checkout preview"
      title={confirmation ? "Order confirmation preview" : "Review your order."}
      parent={["/cart", "Bag"]}
      intro="This rehearsal creates no order and charges no payment."
    >
      {confirmation ? (
        cart.receipt ? (
          <>
            <h2>Sample reference · DEMO-LOCAL</h2>
            <p>Mock destination · {cart.receipt.city}</p>
            <Summary lines={cart.receipt.lines} />
            <Link href="/preview/account/orders">
              Browse sample order history
            </Link>
          </>
        ) : (
          <>
            <h2>No checkout to review</h2>
            <Link href="/cart">Return to bag</Link>
          </>
        )
      ) : cart.count ? (
        <>
          <div className="panels">
            <form
              className="card stack"
              noValidate
              onSubmit={(e) => {
                e.preventDefault();
                setAttempt(true);
                if (mode !== "sample" && (!label.trim() || !chosenCity)) return;
                cart.confirm(chosenCity);
                router.push("/preview/checkout/confirmation");
              }}
            >
              <h2>Sample delivery</h2>
              <Select
                id="address"
                label="Address option"
                value={mode}
                onChange={(e) => setMode(e.target.value)}
              >
                <option value="sample">
                  {sampleAddress.label} · {sampleAddress.city}
                </option>
                <option value="custom">Create fictional address label</option>
              </Select>
              {mode === "custom" && (
                <>
                  <p>Use fictional labels only. Keep real addresses private.</p>
                  <Input
                    id="label"
                    label="Fictional location label"
                    maxLength={45}
                    value={label}
                    onChange={(e) => setLabel(e.target.value)}
                    error={
                      attempt && !label.trim()
                        ? "Enter a fictional label."
                        : undefined
                    }
                  />
                  <Input
                    id="city"
                    label="Fictional city"
                    maxLength={48}
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    error={
                      attempt && !city.trim()
                        ? "Enter a fictional city."
                        : undefined
                    }
                  />
                </>
              )}
              <p>Payment method · demonstration only</p>
              <Button type="submit">Preview order confirmation</Button>
              <Link href="/cart">Cancel checkout</Link>
            </form>
            <Summary lines={cart.lines} />
          </div>
          <nav>
            <Link href="/privacy-lab/location">
              Preview delivery location permission
            </Link>
            <Link href="/security-center/controls/checkout">
              Planned server total checks
            </Link>
          </nav>
        </>
      ) : (
        <>
          <h2>Your bag is empty</h2>
          <Link href="/shop">Choose a product first</Link>
        </>
      )}
    </FeaturePage>
  );
}
