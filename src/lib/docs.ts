import { getCollection, type CollectionEntry } from "astro:content";
import { defaultLocale, localeCodes, localizedPath } from "../i18n/ui";

type Entry = CollectionEntry<"docs">;

type CategoryMeta = {
  label: string;
  position?: number;
  link?: { type: "doc"; id: string } | { type: "generated-index"; title?: string; description?: string };
};

const categoryFiles = import.meta.glob<CategoryMeta>("/src/content/docs/**/_category_.json", {
  eager: true,
  import: "default",
});

export type Doc = {
  kind: "doc";
  title: string;
  description?: string;
  position: number;
  href: string;
  key: string;
  entry: Entry;
  fallback: boolean;
  editPath: string;
};

export type Category = {
  kind: "category";
  label: string;
  position: number;
  description?: string;
  href?: string;
  indexKey?: string;
  key: string;
  children: Node[];
};

export type Node = Doc | Category;

export type Page =
  | { type: "doc"; slug: string; locale: string; product: string; doc: Doc; tree: Node[] }
  | { type: "index"; slug: string; locale: string; product: string; category: Category; tree: Node[] };

// "en/drift/clip-tools/audio" -> { locale: "en", parts: ["drift", "clip-tools", "audio"] }
function split(id: string) {
  const [locale, ...parts] = id.split("/");
  return { locale, parts };
}

function categoryMeta(locale: string, dir: string): CategoryMeta | undefined {
  const get = (l: string) => categoryFiles[`/src/content/docs/${l}/${dir}/_category_.json`];
  return get(locale) ?? get(defaultLocale);
}

function docSlug(parts: string[]) {
  const last = parts.length === 2 && parts[1] === "intro";
  return last ? parts[0] : parts.join("/");
}

let cache: Entry[] | undefined;
async function all() {
  return (cache ??= await getCollection("docs"));
}

function build(locale: string, entries: Entry[], product: string): Node[] {
  const byKey = new Map<string, Entry>();
  for (const e of entries) {
    const { locale: l, parts } = split(e.id);
    if (parts[0] !== product) continue;
    const key = parts.join("/");
    if (l === defaultLocale || l === locale) {
      if (!byKey.has(key) || l === locale) byKey.set(key, e);
    }
  }

  const root: Category = { kind: "category", label: product, position: 0, key: product, children: [] };
  const cats = new Map<string, Category>([[product, root]]);

  const ensure = (dirParts: string[]): Category => {
    const dir = dirParts.join("/");
    let c = cats.get(dir);
    if (c) return c;
    const parent = ensure(dirParts.slice(0, -1));
    const meta = categoryMeta(locale, dir);
    c = {
      kind: "category",
      label: meta?.label ?? dirParts.at(-1)!,
      position: meta?.position ?? 999,
      description: meta?.link?.type === "generated-index" ? meta.link.description : undefined,
      key: dir,
      children: [],
    };
    if (meta?.link?.type === "doc") c.indexKey = `${product}/${meta.link.id}`;
    else c.href = localizedPath(dir, locale);
    cats.set(dir, c);
    parent.children.push(c);
    return c;
  };

  for (const [key, e] of byKey) {
    const parts = key.split("/");
    const parent = ensure(parts.slice(0, -1));
    parent.children.push({
      kind: "doc",
      title: e.data.title,
      description: e.data.description,
      position: e.data.sidebar_position,
      href: localizedPath(docSlug(parts), locale),
      key,
      entry: e,
      fallback: split(e.id).locale !== locale,
      editPath: `src/content/docs/${e.id}.md`,
    });
  }

  const docByKey = new Map<string, Doc>();
  const walk = (nodes: Node[]) => nodes.forEach((n) => (n.kind === "doc" ? docByKey.set(n.key, n) : walk(n.children)));
  walk(root.children);
  for (const c of cats.values()) {
    if (c.indexKey) c.href = docByKey.get(c.indexKey)?.href;
  }

  const sort = (nodes: Node[]) => {
    nodes.sort((a, b) => a.position - b.position || (a.kind === "doc" && b.kind === "doc" ? a.title.localeCompare(b.title) : 0));
    nodes.forEach((n) => n.kind === "category" && sort(n.children));
  };
  sort(root.children);
  return root.children;
}

export function flatten(tree: Node[]): Doc[] {
  const seen = new Set<string>();
  const out: Doc[] = [];
  const walk = (nodes: Node[]) => {
    for (const n of nodes) {
      if (n.kind === "doc") {
        if (!seen.has(n.key)) (seen.add(n.key), out.push(n));
      } else walk(n.children);
    }
  };
  walk(tree);
  return out;
}

export async function getTree(locale: string, product: string) {
  return build(locale, await all(), product);
}

export async function getPages(locale: string): Promise<Page[]> {
  const entries = await all();
  const products = [...new Set(entries.map((e) => split(e.id).parts[0]))];
  const pages: Page[] = [];
  for (const product of products) {
    const tree = build(locale, entries, product);
    const walk = (nodes: Node[]) => {
      for (const n of nodes) {
        if (n.kind === "doc") {
          pages.push({ type: "doc", slug: n.href.replace(new RegExp(`^/${locale}(?=/)`), "").replace(/^\//, ""), locale, product, doc: n, tree });
        } else {
          if (!n.indexKey && n.href) {
            pages.push({ type: "index", slug: n.href.replace(new RegExp(`^/${locale}(?=/)`), "").replace(/^\//, ""), locale, product, category: n, tree });
          }
          walk(n.children);
        }
      }
    };
    walk(tree);
  }
  return pages;
}

export const nonDefaultLocales = localeCodes.filter((l) => l !== defaultLocale);

export async function getLocalesForSlug(slug: string) {
  const out: string[] = [];
  for (const l of localeCodes) {
    const pages = await getPages(l);
    if (pages.some((p) => p.slug === slug)) out.push(l);
  }
  return out;
}
