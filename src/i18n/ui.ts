export const defaultLocale = "en";

export const locales = {
  en: { label: "English", ui: {
    docs: "Docs",
    home: "Home",
    homeTitle: "CutWire Docs",
    homeLede: "Documentation for the software CutWire Studios builds. Pick a product to get started.",
    products: "Products",
    readDocs: "Read the docs",
    onThisPage: "On this page",
    menu: "Menu",
    search: "Search",
    searchPlaceholder: "Search the docs",
    editPage: "Edit this page",
    previous: "Previous",
    next: "Next",
    notTranslated: "This page is not available in your language yet. Showing the English version.",
    language: "Language",
    switchToLight: "Switch to light mode",
    switchToDark: "Switch to dark mode",
    sectionIndex: "In this section",
    notFound: "Page not found",
    notFoundBody: "The page you were looking for does not exist.",
    backHome: "Back to docs home",
    footerTagline: "Live mixers and a free desktop video editor for people who create and go live.",
  } },
} as const;

export type Locale = keyof typeof locales;
export type UiKey = keyof (typeof locales)["en"]["ui"];

export const localeCodes = Object.keys(locales) as Locale[];

export function useTranslations(locale: string) {
  const ui = (locales[locale as Locale] ?? locales[defaultLocale]).ui as Record<string, string>;
  const fallback = locales[defaultLocale].ui as Record<string, string>;
  return (key: UiKey) => ui[key] ?? fallback[key];
}

export function localeFromPath(pathname: string): Locale {
  const first = pathname.split("/")[1];
  return (localeCodes as string[]).includes(first) && first !== defaultLocale
    ? (first as Locale)
    : defaultLocale;
}

export function localizedPath(path: string, locale: string) {
  const clean = "/" + path.replace(/^\/+|\/+$/g, "");
  const p = clean === "/" ? "" : clean;
  return locale === defaultLocale ? p || "/" : `/${locale}${p}`;
}
