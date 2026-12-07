"use client";
import { useState } from "react";
import Link from "next/link";
import { Art } from "@/components/ecommerce/art";
import { Button, Input } from "@/components/ui/primitives";
import { useCart } from "../cart/state";
import { money, stockLabel, type Product } from "./data";
import { Facts } from "@/components/layout/feature-page";
export function ProductDetails({ p }: { p: Product }) {
  const [detail, setDetail] = useState(false),
    [qty, setQty] = useState("1"),
    [msg, setMsg] = useState("");
  const cart = useCart(),
    inBag = cart.lines.find((l) => l.id === p.id)?.quantity || 0,
    available = p.stock - inBag;
  const n = Number(qty),
    valid = Number.isInteger(n) && n > 0 && n <= available;
  return (
    <div className="panels">
      <div className="stack">
        <div className="detail-stage">
          <Art
            image={detail && p.id === "halo-one" ? "halo-detail" : p.image}
            alt={p.alt + (detail ? ", finish detail" : "")}
            detail={detail && p.id !== "halo-one"}
          />
        </div>
        <div className="actions">
          {["Full view", "Finish detail"].map((name, i) => (
            <Button
              key={name}
              variant="secondary"
              aria-pressed={detail === Boolean(i)}
              onClick={() => setDetail(Boolean(i))}
            >
              {name}
            </Button>
          ))}
        </div>
      </div>
      <div className="stack">
        <h2>{money(p.pricePaise)}</h2>
        <p>
          {stockLabel(p.stock)} · {p.stock} illustrative units
        </p>
        <Facts
          items={[
            ["Finish", p.finish],
            ["Specification", p.specifications[0]],
            ["Design", p.specifications[1]],
          ]}
        />
        <Input
          label="Quantity"
          id="add-quantity"
          type="number"
          min={1}
          max={available}
          value={qty}
          disabled={!available}
          onChange={(e) => setQty(e.target.value)}
          error={
            available > 0 && !valid
              ? "Choose a whole number up to " + available
              : undefined
          }
        />
        <Button
          disabled={!valid}
          onClick={() => {
            cart.setQuantity(p.id, inBag + n);
            setMsg(n + " added to the preview bag.");
          }}
        >
          Add to bag
        </Button>
        {!available && (
          <p>
            {p.stock
              ? "All available units are in your bag."
              : "This finish is sold out."}
          </p>
        )}
        <p role="status">{msg}</p>
        <Link href="/cart">View bag</Link>
        <Link href="/security-center/controls/checkout">
          How checkout totals will be checked
        </Link>
      </div>
    </div>
  );
}
