import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Recipe } from "../data/recipes";
import { Units } from "../data/units";

const stored = (): Units => {
  try { return localStorage.getItem("units") === "us" ? "us" : "metric"; } catch { return "metric"; }
};

export const useUnits = (): [Units, (u: Units) => void] => {
  const [units, set] = useState<Units>(stored);
  return [units, (u) => { set(u); try { localStorage.setItem("units", u); } catch { /* private mode */ } }];
};

// Version and servings live in the URL so cook mode, refresh and shared links all agree.
export const useCookSettings = (recipe?: Recipe) => {
  const [params, setParams] = useSearchParams();
  const quick = !!recipe?.quick && params.get("v") === "quick";
  const version = recipe && (quick && recipe.quick ? recipe.quick : recipe.full);
  const asked = Number(params.get("bowls"));
  const serves = asked >= 1 && asked <= 12 ? Math.round(asked) : version?.serves || 2;
  const update = (changes: Record<string, string | null>) => {
    const next = new URLSearchParams(params);
    Object.keys(changes).forEach((k) => { const v = changes[k]; if (v === null) next.delete(k); else next.set(k, v); });
    setParams(next, { replace: true });
  };
  return { params, quick, version, serves, update };
};
