import data from "./recipes.json";
import photoData from "./photos.json";

export type Broth = "shoyu" | "shio" | "miso" | "pork" | "chicken" | "other" | "dry";
export type Level = "easy" | "medium" | "hard";
export interface Step { text: string; timer?: number } // timer is in minutes
export interface Group { name: string; items: string[] } // items are "amount|name|note"
export interface Version { serves: number; active: number; total: number; groups: Group[]; steps: Step[] }
export interface Recipe {
  id: number; name: string; jp: string; region: string; description: string;
  broth: Broth; spice: number; level: Level; vegetarian: boolean;
  toppings: string[]; tone: string; tip: string;
  full: Version; quick: Version | null; sources: string[];
}
export interface Basic extends Version { slug: string; name: string; blurb: string; art: string }
export interface Photo { file: string; author: string; license: string; licenseUrl: string; page: string }

const typed = data as unknown as { recipes: Recipe[]; basics: Basic[] };
export const recipes = typed.recipes;
export const basics = typed.basics;
export const photos = photoData as Record<string, Photo>;

export const BROTHS: Record<Broth, string> = {
  shoyu: "Soy sauce", shio: "Salt", miso: "Miso", pork: "Pork bone", chicken: "Chicken", other: "Curry and sesame", dry: "No soup",
};
export const LEVELS: Record<Level, string> = { easy: "Easy", medium: "Some work", hard: "A project" };
export const SPICE = ["Not spicy", "A little heat", "Spicy", "Very spicy"];

export const findRecipe = (id?: string) => recipes.find((r) => String(r.id) === id);
export const fastest = (r: Recipe) => Math.min(r.full.total, r.quick ? r.quick.total : Infinity);

export const duration = (min: number) => {
  if (min < 60) return `${min} min`;
  const h = Math.floor(min / 60);
  const m = Math.round(min % 60);
  return m ? `${h} h ${m} min` : `${h} h`;
};

// Same bowl for everyone, all day, with no storage needed.
export const ramenOfTheDay = (now = new Date()) => {
  const day = Math.floor(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) / 86400000);
  return recipes[(day * 11) % recipes.length];
};

export interface Filters { q?: string; broth?: string; spice?: string; time?: string; level?: string; veg?: boolean }

const haystack = (r: Recipe) =>
  [r.name, r.jp, r.region, r.description, BROTHS[r.broth], r.toppings.join(" "),
    ...r.full.groups.map((g) => g.items.join(" "))].join(" ").toLowerCase();
const HAY = recipes.map(haystack);

export const filterRecipes = (f: Filters) => {
  const words = (f.q || "").toLowerCase().split(/\s+/).filter(Boolean);
  return recipes.filter(
    (r, i) =>
      words.every((w) => HAY[i].includes(w)) &&
      (!f.broth || r.broth === f.broth) &&
      (!f.spice || (f.spice === "none" ? r.spice === 0 : f.spice === "mild" ? r.spice === 1 : r.spice >= 2)) &&
      (!f.time || fastest(r) <= Number(f.time)) &&
      (!f.level || r.level === f.level) &&
      (!f.veg || r.vegetarian)
  );
};
