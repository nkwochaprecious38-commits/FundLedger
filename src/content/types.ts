export type MockKind = "transactions" | "reconcile" | "receipts" | "bills" | "reimb" | "chat" | "report" | "mcp" | "comments" | "close" | "payroll" | "tax" | "cfo" | "team" | "ap";
export type Section =
  | { kind: "features"; eyebrow?: string; title: string; intro?: string; items: [string, string][]; cols?: 2 | 3 | 4 }
  | { kind: "split"; eyebrow?: string; title: string; text: string; points?: string[]; mock: MockKind; flip?: boolean; tone?: "light" | "mint" | "dark" }
  | { kind: "steps"; eyebrow?: string; title: string; steps: [string, string][] }
  | { kind: "stats"; items: [string, string][] }
  | { kind: "faq"; title?: string; items: [string, string][] }
  | { kind: "quote"; text: string; who: string };
export type PageContent = {
  slug: string; meta: string; eyebrow: string; h1: string; accent?: string; sub: string;
  cta?: [string, string]; heroMock?: MockKind; sections: Section[]; related?: [string, string][];
};
