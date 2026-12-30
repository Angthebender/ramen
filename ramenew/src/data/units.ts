export type Units = "metric" | "us";
export interface Ingredient { qty: number | null; unit: string; name: string; note: string }

export const parseIngredient = (raw: string): Ingredient => {
  const [amount, name, note = ""] = raw.split("|");
  const m = amount.match(/^([\d.]+)(?: (.+))?$/);
  return { qty: m ? Number(m[1]) : null, unit: (m && m[2]) || "", name, note };
};

const FRACTIONS: [number, string][] = [[0, ""], [0.25, "¼"], [1 / 3, "⅓"], [0.5, "½"], [2 / 3, "⅔"], [0.75, "¾"], [1, ""]];

export const fraction = (v: number) => {
  let whole = Math.floor(v);
  const rest = v - whole;
  const best = FRACTIONS.reduce((a, b) => (Math.abs(b[0] - rest) < Math.abs(a[0] - rest) ? b : a));
  if (best[0] === 1) whole += 1;
  if (!whole && !best[1]) return "¼"; // never round a real amount down to nothing
  return `${whole || ""}${best[1]}`;
};

const spoons = (tsp: number) => {
  if (tsp < 0.2) return "a pinch of";
  if (tsp < 2.9) return `${fraction(tsp)} tsp`;
  return `${fraction(tsp / 3)} tbsp`;
};
const cups = (ml: number) => (ml < 59 ? spoons(ml / 5) : `${fraction(ml / 240)} ${ml > 250 ? "cups" : "cup"}`);
const ounces = (g: number) => {
  const oz = g / 28.35;
  if (oz >= 16) return `${fraction(oz / 16)} lb`;
  return oz < 2 ? `${Math.max(0.1, Math.round(oz * 10) / 10)} oz` : `${fraction(Math.round(oz * 2) / 2)} oz`;
};
const tidy = (v: number) => (v >= 100 ? Math.round(v / 5) * 5 : v >= 10 ? Math.round(v) : Math.round(v * 2) / 2 || 0.5);

export const formatAmount = (ing: Ingredient, scale: number, units: Units) => {
  if (ing.qty === null) return "";
  const v = ing.qty * scale;
  switch (ing.unit) {
    case "tsp": return spoons(v);
    case "tbsp": return spoons(v * 3);
    case "ml":
      if (units === "us") return cups(v);
      return v >= 1000 ? `${Math.round(v / 50) / 20} L` : `${tidy(v)} ml`;
    case "g":
      // US cooks measure miso by the spoon, and it is dense: about 17 g per tablespoon.
      if (units === "us") return /miso/.test(ing.name) ? spoons((v / 17) * 3) : ounces(v);
      return v >= 1000 ? `${Math.round(v / 50) / 20} kg` : `${tidy(v)} g`;
    case "": return fraction(v);
    case "pinch": return v > 1.5 ? `${Math.ceil(v)} pinches of` : "a pinch of";
    default: {
      const n = Math.max(1, Math.ceil(v - 0.01));
      return `${n} ${n === 1 ? ing.unit.replace(/s$/, "") : ing.unit.replace(/s?$/, "s")}`;
    }
  }
};
