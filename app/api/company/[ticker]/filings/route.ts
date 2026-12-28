import { respond } from "@/lib/server/respond";
import { filings } from "@/lib/server/sec";
import { tickerParam } from "@/lib/server/symbols";

export async function GET(_req: Request, { params }: { params: Promise<{ ticker: string }> }) {
  const { ticker } = await params;
  return respond(() => filings(tickerParam(ticker)));
}
