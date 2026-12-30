import { useCallback, useEffect, useRef, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { Bowl } from "../art/Bowl";
import { Icon } from "../art/Scenes";
import { Ingredients } from "../components/Ingredients";
import { useTitle } from "../components/Layout";
import { useCookSettings, useUnits } from "../components/useCookSettings";
import { findRecipe } from "../data/recipes";
import { NotFound } from "./ResultsPage";

interface Timer { step: number; endsAt: number; pausedLeft: number | null; rang: boolean }

export const clock = (ms: number) => {
  const s = Math.max(0, Math.ceil(ms / 1000));
  const [h, m, sec] = [Math.floor(s / 3600), Math.floor((s % 3600) / 60), s % 60];
  const pad = (n: number) => (n < 10 ? `0${n}` : String(n));
  return h ? `${h}:${pad(m)}:${pad(sec)}` : `${m}:${pad(sec)}`;
};

const useWakeLock = () => {
  useEffect(() => {
    let lock: { release: () => Promise<void> } | null = null;
    let gone = false;
    const ask = async () => {
      try {
        if (document.visibilityState !== "visible") return;
        const got = await (navigator as any).wakeLock?.request("screen");
        if (gone) got?.release(); else lock = got;
      } catch { /* not supported or low battery, cooking still works */ }
    };
    ask();
    document.addEventListener("visibilitychange", ask);
    return () => { gone = true; document.removeEventListener("visibilitychange", ask); lock?.release().catch(() => {}); };
  }, []);
};

export const CookPage = () => {
  const { id } = useParams<{ id: string }>();
  const recipe = findRecipe(id);
  const { params, quick, version, serves, update } = useCookSettings(recipe);
  const [units] = useUnits();
  const navigate = useNavigate();
  const [timers, setTimers] = useState<Timer[]>([]);
  const [now, setNow] = useState(Date.now());
  const [showList, setShowList] = useState(false);
  const audio = useRef<AudioContext | null>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  useTitle(recipe && `Cooking ${recipe.name}`);
  useWakeLock();

  const total = version?.steps.length || 0;
  // 0 = get everything out, 1..total = steps, total + 1 = finished
  const step = Math.min(Math.max(0, Math.floor(Number(params.get("step"))) || 0), total + 1);
  const go = useCallback((n: number) => { setShowList(false); update({ step: String(n) }); }, [update]);

  const running = timers.some((t) => t.pausedLeft === null && !t.rang);
  useEffect(() => {
    if (!running) return;
    const t = setInterval(() => setNow(Date.now()), 250);
    return () => clearInterval(t);
  }, [running]);

  const beep = useCallback(() => {
    navigator.vibrate?.([300, 150, 300, 150, 300]);
    const ctx = audio.current;
    if (!ctx) return;
    [0, 0.35, 0.7, 1.4, 1.75, 2.1].forEach((at) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.frequency.value = 880;
      gain.gain.setValueAtTime(0.25, ctx.currentTime + at);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + at + 0.28);
      osc.connect(gain).connect(ctx.destination);
      osc.start(ctx.currentTime + at);
      osc.stop(ctx.currentTime + at + 0.3);
    });
  }, []);

  useEffect(() => {
    if (timers.some((t) => t.pausedLeft === null && !t.rang && t.endsAt <= now)) {
      beep();
      setTimers((ts) => ts.map((t) => (t.pausedLeft === null && t.endsAt <= now ? { ...t, rang: true } : t)));
    }
  }, [now, timers, beep]);

  useEffect(() => { heading.current?.focus({ preventScroll: true }); window.scrollTo(0, 0); }, [step]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement).tagName === "INPUT") return;
      if (e.key === "ArrowRight" && step <= total) go(step + 1);
      if (e.key === "ArrowLeft" && step > 0) go(step - 1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [step, total, go]);

  if (!recipe || !version) return <main><NotFound /></main>;

  const start = (s: number, minutes: number) => {
    // Browsers only allow sound after a tap, so set it up here.
    const Ctx = window.AudioContext || (window as any).webkitAudioContext;
    if (Ctx && !audio.current) audio.current = new Ctx();
    audio.current?.resume?.();
    const t = Date.now();
    setNow(t);
    setTimers((ts) => [...ts.filter((x) => x.step !== s), { step: s, endsAt: t + minutes * 60000, pausedLeft: null, rang: false }]);
  };
  const toggle = (s: number) => {
    const t = Date.now();
    setNow(t);
    setTimers((ts) => ts.map((x) => x.step !== s ? x : x.pausedLeft === null ? { ...x, pausedLeft: x.endsAt - t } : { ...x, endsAt: t + x.pausedLeft, pausedLeft: null }));
  };
  const remove = (s: number) => setTimers((ts) => ts.filter((x) => x.step !== s));
  const left = (t: Timer) => (t.pausedLeft === null ? t.endsAt - now : t.pausedLeft);

  const current = version.steps[step - 1];
  const mine = timers.find((t) => t.step === step);
  const others = timers.filter((t) => t.step !== step);
  const back = `/results/${recipe.id}?${quick ? "v=quick&" : ""}bowls=${serves}`;
  const leave = () => {
    if (!timers.some((t) => !t.rang) || window.confirm("A timer is still running. Leave and stop it?")) navigate(back);
  };

  return (
    <div className="cook">
      <header>
        <button className="round" type="button" aria-label="Leave cook mode" onClick={leave}><Icon kind="close" /></button>
        <p>{recipe.name}</p>
        {step > 0 && step <= total ? (
          <button className="round" type="button" aria-label="Show ingredients" aria-expanded={showList} onClick={() => setShowList(!showList)}><Icon kind="list" /></button>
        ) : <span className="round ghost" />}
      </header>
      <div className="progress" role="progressbar" aria-label="Recipe progress" aria-valuemin={0} aria-valuemax={total} aria-valuenow={Math.min(step, total)}>
        <span style={{ width: `${(Math.min(step, total) / total) * 100}%` }} />
      </div>

      {others.length > 0 && (
        <ul className="timers">
          {others.map((t) => (
            <li key={t.step} className={t.rang ? "rang" : ""}>
              <button type="button" onClick={() => (t.rang ? remove(t.step) : go(t.step))}>
                <Icon kind={t.rang ? "check" : "clock"} />Step {t.step}: {t.rang ? "time is up" : clock(left(t))}{t.pausedLeft !== null && " paused"}
              </button>
            </li>
          ))}
        </ul>
      )}

      <main>
        {step === 0 && (
          <>
            <h1 ref={heading} tabIndex={-1}>Get everything out</h1>
            <p>{serves} {serves === 1 ? "bowl" : "bowls"}. Tick things off as you find them.</p>
            {recipe.tip && <aside className="tip"><h2>Before you start</h2><p>{recipe.tip}</p></aside>}
            <Ingredients version={version} serves={serves} units={units} />
          </>
        )}
        {current && (
          <>
            <h1 ref={heading} tabIndex={-1}>Step {step} of {total}</h1>
            {showList ? <Ingredients version={version} serves={serves} units={units} /> : (
              <>
                <p className="now">{current.text}</p>
                {current.timer && !mine && (
                  <button className="btn timer" type="button" onClick={() => start(step, current.timer as number)}><Icon kind="clock" />Start {clock(current.timer * 60000)}</button>
                )}
                {mine && (
                  <div className={`running ${mine.rang ? "rang" : ""}`}>
                    <strong role="timer">{mine.rang ? "Time is up" : clock(left(mine))}</strong>
                    <div>
                      {!mine.rang && <button className="btn" type="button" onClick={() => toggle(step)}>{mine.pausedLeft === null ? "Pause" : "Resume"}</button>}
                      <button className="btn" type="button" onClick={() => remove(step)}>{mine.rang ? "Done" : "Reset"}</button>
                    </div>
                  </div>
                )}
              </>
            )}
          </>
        )}
        {step === total + 1 && (
          <div className="finished">
            <Bowl recipe={recipe} steam />
            <h1 ref={heading} tabIndex={-1}>Slurp it while it is hot.</h1>
            <p>That was {recipe.name}. Nice work.</p>
            <Link className="btn solid" to={back}>Back to the recipe</Link>
          </div>
        )}
      </main>

      <footer>
        <button className="btn" type="button" disabled={step === 0} onClick={() => go(step - 1)}><Icon kind="left" />Back</button>
        {step <= total && <button className="btn solid" type="button" onClick={() => go(step + 1)}>{step === 0 ? "Start" : step === total ? "Finish" : "Next"}<Icon kind="right" /></button>}
      </footer>
    </div>
  );
};
