export type Product = {
  id: "prism" | "drift";
  name: string;
  tagline: string;
  blurb: string;
  cta: { label: string; href: string };
};

export const PRODUCTS: Product[] = [
  {
    id: "prism",
    name: "CutWire Prism",
    tagline: "Trigger. Mix. Create. Live.",
    blurb: "A live media console for triggering clips, mixing sources, and running shows.",
    cta: { label: "cutwire.org/prism", href: "https://cutwire.org/prism" },
  },
  {
    id: "drift",
    name: "CutWire Drift",
    tagline: "Create polished videos fast — free, open, and yours.",
    blurb: "A desktop video editor for trimming clips, effects, captions, and export — with no subscription or watermark.",
    cta: { label: "GitHub", href: "https://github.com/CutWire-Studios/Drift" },
  },
];

export const DEFAULT_CTA = { label: "cutwire.org", href: "https://cutwire.org" };
export const EDIT_URL = "https://github.com/CutWire-Studios/CutWire-Docs/tree/main/";
