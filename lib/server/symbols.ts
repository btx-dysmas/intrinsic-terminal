import { NotFound } from "./cache";

// Symbols arrive from the address bar and go into upstream URLs and cache keys, so only ticker characters pass.
const SYMBOL = /^[A-Z0-9^][A-Z0-9.\-=^]{0,11}$/;

export function parseSymbol(raw: string): string | null {
  let s = raw;
  try { s = decodeURIComponent(raw); } catch { return null; }
  s = s.trim().toUpperCase().replace(/^\$/, "");
  return SYMBOL.test(s) ? s : null;
}

/** Up to `max` distinct symbols from ?symbols=A,B,C, skipping anything that isn't a ticker. */
export function parseSymbols(req: Request, max: number): string[] {
  const list = (new URL(req.url).searchParams.get("symbols") ?? "").slice(0, 2000).split(",");
  return [...new Set(list.filter((s) => !s.trim().startsWith("$")).map(parseSymbol).filter((s): s is string => s != null))].slice(0, max);
}

export function tickerParam(raw: string): string {
  const s = parseSymbol(raw);
  if (!s) throw new NotFound("Not a valid ticker");
  return s;
}
