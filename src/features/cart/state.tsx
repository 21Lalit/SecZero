"use client";
import { createContext, useContext, useState, type ReactNode } from "react";
import { productById } from "../catalogue/data";
export type CartLine = { id: string; quantity: number };
export type Receipt = { lines: CartLine[]; city: string };
type Basket = {
  lines: CartLine[];
  count: number;
  setQuantity: (id: string, n: number) => void;
  clear: () => void;
  receipt: Receipt | null;
  confirm: (city: string) => void;
};
const Context = createContext<Basket | null>(null);
// The bag lives only within the root layout. Refresh discards every preview record.
export function CartProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([]);
  const [receipt, setReceipt] = useState<Receipt | null>(null);
  function setQuantity(id: string, n: number) {
    const p = productById(id);
    if (!p || !Number.isSafeInteger(n) || n < 0) return;
    const quantity = Math.min(n, p.stock);
    setLines((prev) =>
      [
        ...prev.filter((l) => l.id !== id),
        ...(quantity ? [{ id, quantity }] : []),
      ].sort((a, b) => a.id.localeCompare(b.id)),
    );
  }
  function confirm(city: string) {
    if (lines.length) {
      setReceipt({ lines: lines.map((l) => ({ ...l })), city });
      setLines([]);
    }
  }
  return (
    <Context.Provider
      value={{
        lines,
        count: lines.reduce((sum, l) => sum + l.quantity, 0),
        setQuantity,
        clear: () => setLines([]),
        receipt,
        confirm,
      }}
    >
      {children}
    </Context.Provider>
  );
}
export function useCart() {
  const cart = useContext(Context);
  if (!cart) throw new Error("Missing bag provider");
  return cart;
}
