import { Recipe, recipes } from "./recipes";

const API = process.env.REACT_APP_API_URL || "https://angthebender-ramenew.hf.space";

// "Describe what you want" search. The server compares meaning, not words, and
// returns the closest bowls. It sleeps when unused, so allow time for it to wake.
export const describeSearch = async (desc: string, signal: AbortSignal): Promise<Recipe[]> => {
  const res = await fetch(`${API}/api/ramen/search_desc?desc=${encodeURIComponent(desc)}`, { signal });
  if (!res.ok) throw new Error(`Search returned ${res.status}`);
  const hits: { id: number }[] = await res.json();
  return hits.map((h) => recipes.find((r) => r.id === h.id)).filter((r): r is Recipe => !!r);
};
