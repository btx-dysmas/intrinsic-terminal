import { cacheHeaders, NotFound } from "./cache";

/** Run a data loader and turn the result (or failure) into a cached JSON response. */
export async function respond(load: () => Promise<unknown>, fresh?: number) {
  try {
    return Response.json(await load(), { headers: cacheHeaders(fresh) });
  } catch (e: any) {
    const missing = e instanceof NotFound;
    if (!missing) console.error(e); // the reason stays in the server log
    const status = missing ? 404 : 502;
    const detail = missing ? e.message.replace(/^https?:\/\/\S+$/, "Not found on SEC EDGAR") : "A data source did not respond. Try again in a minute.";
    return Response.json({ detail }, { status });
  }
}
