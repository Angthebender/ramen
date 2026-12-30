import { act, fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import App from "./App";
import { basics, filterRecipes, photos, ramenOfTheDay, recipes } from "./data/recipes";
import { formatAmount, fraction, parseIngredient } from "./data/units";

const open = (path: string) => {
  window.history.pushState({}, "", path);
  return render(<App />);
};

// Newer browsers return a promise from scrollTo, so the tests do too.
beforeAll(() => { (window as any).scrollTo = () => Promise.resolve(); });
afterEach(() => { jest.useRealTimers(); localStorage.clear(); });

describe("recipe data", () => {
  test("ids match their position, because the search server answers with ids", () => {
    expect(recipes.map((r) => r.id)).toEqual(recipes.map((_, i) => i));
  });
  test("every version is complete and free of leftover citation markers", () => {
    [...recipes.flatMap((r) => (r.quick ? [r.full, r.quick] : [r.full])), ...basics].forEach((v) => {
      expect(v.steps.length).toBeGreaterThan(2);
      expect(v.active).toBeLessThanOrEqual(v.total);
      v.groups.forEach((g) => g.items.forEach((i) => expect(parseIngredient(i).name).toBeTruthy()));
    });
    expect(JSON.stringify(recipes)).not.toMatch(/contentReference|oaicite|turn0search/);
  });
  test("vegetarian bowls list no meat or fish", () => {
    recipes.filter((r) => r.vegetarian).forEach((r) => {
      const items = r.full.groups.flatMap((g) => g.items.map((i) => i.split("|")[1])).join(" ");
      expect(items).not.toMatch(/pork|chicken|bonito|niboshi|lard|shrimp|oyster|fish/i);
    });
  });
  test("photos all carry an author and license", () => {
    Object.values(photos).forEach((p) => { expect(p.author).toBeTruthy(); expect(p.license).toBeTruthy(); });
  });
  test("ramen of the day is stable during a day and changes the next", () => {
    expect(ramenOfTheDay(new Date(2026, 11, 30, 1))).toBe(ramenOfTheDay(new Date(2026, 11, 30, 23)));
    expect(ramenOfTheDay(new Date(2026, 11, 30))).not.toBe(ramenOfTheDay(new Date(2026, 11, 31)));
  });
  test("filters combine", () => {
    const quickMiso = filterRecipes({ broth: "miso", time: "30" });
    expect(quickMiso.length).toBeGreaterThan(0);
    quickMiso.forEach((r) => expect(r.broth).toBe("miso"));
    expect(filterRecipes({ q: "TSUKEMEN" }).map((r) => r.name)).toContain("Tsukemen");
    expect(filterRecipes({ q: "zzz" })).toHaveLength(0);
  });
});

describe("amounts", () => {
  const f = (raw: string, scale = 1, us = false) => formatAmount(parseIngredient(raw), scale, us ? "us" : "metric");
  test("scale and convert", () => {
    expect(f("3000 ml|water")).toBe("3 L");
    expect(f("700 g|pork", 0.5)).toBe("350 g");
    expect(f("120 ml|soy sauce", 1, true)).toBe("½ cup");
    expect(f("30 ml|sake", 1, true)).toBe("2 tbsp");
    expect(f("907 g|pork", 1, true)).toBe("2 lb");
    expect(f("51 g|red miso", 1, true)).toBe("3 tbsp");
    expect(f("1 tsp|salt", 3)).toBe("1 tbsp");
    expect(f("1 tbsp|lard", 0.25)).toBe("¾ tsp");
    expect(f("4 slices|chashu", 0.25)).toBe("1 slice");
    expect(f("1|egg", 1.5)).toBe("1½");
    expect(f("|nori")).toBe("");
  });
  test("fractions round up to whole numbers and never vanish", () => {
    expect(fraction(1.98)).toBe("2");
    expect(fraction(0.01)).toBe("¼");
  });
});

describe("pages", () => {
  test("home links to the ramen of the day", () => {
    open("/");
    expect(screen.getByText("Ramen of the day").closest("a")).toHaveAttribute("href", `/results/${ramenOfTheDay().id}`);
  });
  test("recipe switches version, bowls and units", () => {
    open("/results/3");
    expect(screen.getByText("pork trotters", { exact: false })).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "One bowl less" }));
    expect(screen.getByText("3 bowls")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /Weeknight/ }));
    expect(screen.queryByText("pork trotters", { exact: false })).not.toBeInTheDocument();
    expect(screen.getByText("2 bowls")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Cups and oz" }));
    expect(screen.getByText("2 cups")).toBeInTheDocument();
  });
  test("moves between pages without crashing", () => {
    open("/results/9?v=quick&bowls=3");
    fireEvent.click(screen.getByRole("link", { name: "Start cooking" }));
    expect(screen.getByText(/3 bowls\. Tick/)).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Leave cook mode" }));
    fireEvent.click(screen.getByRole("link", { name: "All ramen" }));
    expect(screen.getByText("30 bowls")).toBeInTheDocument();
  });
  test("unknown recipes and pages say so", () => {
    open("/results/999");
    expect(screen.getByText("No ramen here.")).toBeInTheDocument();
  });
  test("cook mode walks the steps and rings the timer", () => {
    jest.useFakeTimers();
    open("/results/17/cook");
    fireEvent.click(screen.getByRole("button", { name: "Start" }));
    expect(screen.getByText("Step 1 of 5")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Next" }));
    fireEvent.click(screen.getByRole("button", { name: "Start 5:00" }));
    act(() => { jest.advanceTimersByTime(60000); });
    expect(screen.getByRole("timer")).toHaveTextContent("4:00");
    fireEvent.click(screen.getByRole("button", { name: "Pause" }));
    act(() => { jest.advanceTimersByTime(60000); });
    expect(screen.getByRole("timer")).toHaveTextContent("4:00");
    fireEvent.click(screen.getByRole("button", { name: "Resume" }));
    fireEvent.click(screen.getByRole("button", { name: "Next" }));
    expect(screen.getByText(/Step 2: 4:00/)).toBeInTheDocument();
    act(() => { jest.advanceTimersByTime(241000); });
    expect(screen.getByText(/Step 2: time is up/)).toBeInTheDocument();
  });
});

describe("mood search", () => {
  const realFetch = global.fetch;
  afterEach(() => { global.fetch = realFetch; });
  const ask = () => {
    open("/search");
    fireEvent.change(screen.getByRole("searchbox"), { target: { value: "cozy and creamy" } });
    fireEvent.click(screen.getByRole("button", { name: "Find by mood" }));
  };
  test("shows the server's picks in order", async () => {
    global.fetch = jest.fn().mockResolvedValue({ ok: true, json: async () => [{ id: 22 }, { id: 3 }] }) as any;
    ask();
    const section = (await screen.findByText(/Closest to/)).closest("section") as HTMLElement;
    expect(within(section).getAllByRole("heading", { level: 3 }).map((h) => h.textContent)).toEqual(["Tonyu Ramen", "Tonkotsu Ramen"]);
  });
  test("explains when the server is down", async () => {
    global.fetch = jest.fn().mockRejectedValue(new Error("down")) as any;
    ask();
    await waitFor(() => expect(screen.getByText(/did not answer/)).toBeInTheDocument());
  });
});
