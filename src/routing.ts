export type Page = "home" | "cgu_cgv" | "confidentialite" | "deleteaccount";

export const PAGE_PATHS: Record<Page, string> = {
  home: "/",
  cgu_cgv: "/cgu-cgv",
  confidentialite: "/politique-de-confidentialite",
  deleteaccount: "/deleteaccount",
};

export function normalizePath(pathname: string): string {
  if (!pathname) return "/";
  const withoutTrailing = pathname.replace(/\/+$/, "");
  return withoutTrailing === "" ? "/" : withoutTrailing;
}

export function pageFromPath(pathname: string): Page {
  const path = normalizePath(pathname);
  if (path === "/deleteaccount") return "deleteaccount";
  if (path === "/cgu-cgv") return "cgu_cgv";
  if (path === "/politique-de-confidentialite") return "confidentialite";
  return "home";
}

export function pathForPage(page: Page, hash = ""): string {
  const base = PAGE_PATHS[page];
  if (!hash) return base;
  const normalizedHash = hash.startsWith("#") ? hash : `#${hash}`;
  return `${base}${normalizedHash}`;
}
