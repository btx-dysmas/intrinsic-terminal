import { respond } from "@/lib/server/respond";
import { segments } from "@/lib/server/segments";
import { tickerParam } from "@/lib/server/symbols";

export const maxDuration = 60;

export async function GET(_req: Request, { params }: { params: Promise<{ ticker: string }> }) {
  const { ticker } = await params;
  return respond(() => segments(tickerParam(ticker)), 24 * 3600);
}
