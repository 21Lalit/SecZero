export type PermissionPreview = {
  slug: string;
  title: string;
  service: string;
  purpose: string;
  alternative: string;
  destination: string;
  sample: string;
};
export const permissions: PermissionPreview[] = [
  {
    slug: "camera",
    title: "Camera",
    service: "Scan a product label",
    purpose: "Preview a fictional QR scan or profile photograph.",
    alternative: "Look up a product",
    destination: "/shop",
    sample: "Test snapshot",
  },
  {
    slug: "microphone",
    title: "Microphone",
    service: "Voice product search",
    purpose:
      "Preview a short voice-search session. The fixed level indicator represents a sample, with recording off.",
    alternative: "Use text search",
    destination: "/shop",
    sample: "Test audio sample",
  },
  {
    slug: "location",
    title: "Location",
    service: "Nearby delivery estimate",
    purpose:
      "View a one-time coarse city estimate before choosing whether to share the sample.",
    alternative: "Select a demo city manually",
    destination: "/checkout",
    sample: "Coarse delivery zone",
  },
  {
    slug: "notifications",
    title: "Notifications",
    service: "Order status alerts",
    purpose:
      "Preview an opt-in dispatch notice. A site can send its own notices. Existing notifications are private.",
    alternative: "View order status",
    destination: "/account/orders",
    sample: "Order alert preference",
  },
  {
    slug: "clipboard",
    title: "Clipboard",
    service: "Copy or paste an order reference",
    purpose:
      "Copy uses a supplied reference. Reading is a separate, explicit paste-helper choice.",
    alternative: "Select the reference manually",
    destination: "/account/orders/SZ-1042",
    sample: "Sample reference",
  },
  {
    slug: "screen-sharing",
    title: "Screen sharing",
    service: "Support demonstration",
    purpose:
      "The browser asks you to choose the tab, window or screen. This preview offers a fictional tab only.",
    alternative: "Use a sample text description",
    destination: "/about",
    sample: "Support frame",
  },
];
export const inspectors: Record<string, string> = {
  cookies: "Cookie inspector",
  permissions: "Permission center",
  "server-exposure": "Server exposure",
  timeline: "Digital footprint timeline",
  checklist: "Privacy checklist",
};
