import { FormEvent, useEffect, useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Icon, SleepyPot } from "../art/Scenes";
import { useTitle } from "../components/Layout";
import { Grid } from "../components/RecipeCard";
import { BROTHS, filterRecipes, LEVELS, Recipe } from "../data/recipes";
import { describeSearch } from "../data/search";

const CHOICES: { key: string; label: string; options: [string, string][] }[] = [
  { key: "broth", label: "Broth", options: Object.entries(BROTHS) },
  { key: "spice", label: "Heat", options: [["none", "Not spicy"], ["mild", "A little"], ["hot", "Spicy"]] },
  { key: "time", label: "Time", options: [["20", "20 min or less"], ["30", "30 min or less"], ["60", "1 hour or less"]] },
  { key: "level", label: "Effort", options: Object.entries(LEVELS) },
];

type Ask = { state: "idle" | "loading" | "error" } | { state: "done"; text: string; hits: Recipe[] };

export const SearchPage = () => {
  useTitle("All ramen");
  const [params, setParams] = useSearchParams();
  const [ask, setAsk] = useState<Ask>({ state: "idle" });
  const [slow, setSlow] = useState(false);
  const request = useRef<AbortController | null>(null);
  const get = (k: string) => params.get(k) || "";
  const q = get("q");
  const set = (k: string, v: string) => {
    const next = new URLSearchParams(params);
    if (v) next.set(k, v); else next.delete(k);
    setParams(next, { replace: true });
  };
  const items = filterRecipes({ q, broth: get("broth"), spice: get("spice"), time: get("time"), level: get("level"), veg: !!get("veg") });
  const filtered = CHOICES.some((c) => get(c.key)) || !!get("veg") || !!q;

  useEffect(() => () => request.current?.abort(), []);

  const reset = () => { request.current?.abort(); setAsk({ state: "idle" }); };

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (!q.trim()) return;
    request.current?.abort();
    const ctrl = new AbortController();
    request.current = ctrl;
    let timedOut = false;
    setAsk({ state: "loading" });
    setSlow(false);
    const slowTimer = setTimeout(() => setSlow(true), 4000);
    const limit = setTimeout(() => { timedOut = true; ctrl.abort(); }, 120000);
    try {
      const hits = await describeSearch(q.trim(), ctrl.signal);
      if (request.current === ctrl) setAsk({ state: "done", text: q.trim(), hits });
    } catch {
      if (request.current === ctrl && (timedOut || !ctrl.signal.aborted)) setAsk({ state: "error" });
    } finally {
      clearTimeout(slowTimer);
      clearTimeout(limit);
    }
  };

  return (
    <>
      <h1>All the ramen</h1>
      <form className="searchbar" role="search" onSubmit={submit}>
        <label htmlFor="q">Type a name or ingredient, or describe what you feel like eating.</label>
        <div>
          <Icon kind="search" />
          <input id="q" type="search" value={q} placeholder="rich pork broth" autoComplete="off" onChange={(e) => { reset(); set("q", e.target.value); }} />
          <button className="btn solid" type="submit" disabled={!q.trim() || ask.state === "loading"}>Find by mood</button>
        </div>
      </form>

      <div className="filters">
        {CHOICES.map((c) => (
          <label key={c.key}>
            <span>{c.label}</span>
            <select value={get(c.key)} onChange={(e) => set(c.key, e.target.value)}>
              <option value="">Any</option>
              {c.options.map(([v, t]) => <option key={v} value={v}>{t}</option>)}
            </select>
          </label>
        ))}
        <label className="check">
          <input type="checkbox" checked={!!get("veg")} onChange={(e) => set("veg", e.target.checked ? "1" : "")} />
          <span>No meat or fish</span>
        </label>
      </div>

      <div aria-live="polite">
        {ask.state === "loading" && (
          <div className="notice"><SleepyPot /><p>{slow ? "The search kitchen was asleep. Waking it can take a minute or two. You can keep browsing below." : "Tasting every broth…"}</p></div>
        )}
        {ask.state === "error" && (
          <div className="notice"><SleepyPot /><p>Mood search did not answer. Try again in a minute, or use the filters. They always work.</p></div>
        )}
        {ask.state === "done" && (
          <section className="shelf"><div className="shelf-head"><h2>Closest to “{ask.text}”</h2><button className="link" type="button" onClick={reset}>Clear</button></div><Grid items={ask.hits} /></section>
        )}
      </div>

      <div className="shelf-head">
        <h2 aria-live="polite">{items.length} {items.length === 1 ? "bowl" : "bowls"}{q ? ` matching “${q}”` : ""}</h2>
        {filtered && <button className="link" type="button" onClick={() => { reset(); setParams({}, { replace: true }); }}>Clear all</button>}
      </div>
      {items.length ? <Grid items={items} /> : (
        <div className="notice"><SleepyPot /><p>{q ? "No exact match. Press “Find by mood” and we will look for the closest bowls." : "Nothing fits all of those filters. Try loosening one."}</p></div>
      )}
    </>
  );
};
