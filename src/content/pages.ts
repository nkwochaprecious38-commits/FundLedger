import type { PageContent } from "./types";
import { PRODUCT_PAGES } from "./pages-products";
import { AUDIENCE_PAGES } from "./pages-audience";
import { COMPANY_PAGES } from "./pages-company";
import { EXTRA_PAGES } from "./pages-extra";

export const ALL_PAGES: PageContent[] = [...PRODUCT_PAGES, ...AUDIENCE_PAGES, ...COMPANY_PAGES, ...EXTRA_PAGES];
export const PAGE_MAP = new Map(ALL_PAGES.map((p) => [p.slug, p]));
