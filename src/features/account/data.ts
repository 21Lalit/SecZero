import { products, totals } from "@/features/catalogue/data";
export type AddressPreview = { label: string; city: string };
export const sampleAddress: AddressPreview = {
  label: "Studio 04",
  city: "Demo City",
};
export type OrderPreview = {
  id: string;
  date: string;
  status: string;
  lines: { id: string; quantity: number; pricePaise: number }[];
};
export const sampleOrder: OrderPreview = {
  id: "SZ-1042",
  date: "2026-10-14",
  status: "Dispatch preview",
  lines: [
    { id: products[0].id, quantity: 1, pricePaise: products[0].pricePaise },
  ],
};
export const orderTotal = totals(sampleOrder.lines).total;
export const fixtureDate = (iso: string) =>
  new Intl.DateTimeFormat("en-IN", {
    dateStyle: "medium",
    timeZone: "UTC",
  }).format(new Date(iso));
