import { lookThrough } from "@/lib/server/nport";
import { respond } from "@/lib/server/respond";
import { parseSymbols } from "@/lib/server/symbols";

export const maxDuration = 60;

// Holdings of up to 10 funds, for the portfolio builder's look-through view.
export async function GET(req: Request) {
  const symbols = parseSymbols(req, 10);
  return respond(async () => Object.fromEntries(await Promise.all(symbols.map(async (s) => [s, await lookThrough(s)] as const))), 24 * 3600);
}
