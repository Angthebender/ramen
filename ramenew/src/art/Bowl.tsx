import { memo, ReactElement } from "react";
import { line, oval, rng, wave } from "./ink";
import { TOPPINGS } from "./toppings";
import type { Recipe } from "../data/recipes";

const TALL = ["nori", "greens", "menma", "herbs"];
const LOOSE = ["scallion", "seeds"];
const BACK: [number, number][] = [[168, 66], [74, 65], [122, 58]];
const FRONT: [number, number][] = [[80, 84], [162, 86], [121, 95], [121, 68], [58, 74]];

// Draw a topping bigger than its natural size, keeping it centred on its spot.
const place = (t: string, x: number, y: number, s: number, k: number) => (
  <g key={t} transform={`translate(${x} ${y}) scale(${k})`}>{TOPPINGS[t](0, 0, s)}</g>
);

const soup = (tone: string, s: number): ReactElement[] => {
  const r = rng(s + 77);
  const out: ReactElement[] = [];
  const spot = (): [number, number] => {
    const a = r() * Math.PI * 2;
    const d = 0.45 + r() * 0.48;
    return [120 + Math.cos(a) * 84 * d, 80 + Math.sin(a) * 25 * d];
  };
  if (tone === "clear") for (let i = 0; i < 6; i++) { const [x, y] = spot(); out.push(<path key={i} className="t" d={wave(x - 7, y, x + 7, y, 1, 1.5, s + i)} />); }
  if (tone === "cloudy") for (let i = 0; i < 34; i++) { const [x, y] = spot(); out.push(<circle key={i} className="dot" cx={x} cy={y} r="1.1" />); }
  if (tone === "creamy") for (let i = 0; i < 12; i++) { const [x, y] = spot(); out.push(<path key={i} className="t" d={oval(x, y, 2 + r() * 3, 1.6 + r() * 2, s + i, 0.2)} />); }
  if (tone === "wave") for (let i = 0; i < 7; i++) { const [x, y] = spot(); out.push(<path key={i} className="red" d={wave(x - 9, y, x + 9, y, 2, 2, s + i)} />); }
  return out;
};

const pattern = (s: number): ReactElement[] => {
  const kind = s % 5;
  const out: ReactElement[] = [];
  if (kind === 0) out.push(<path key="a" className="red thick" d={line([[34, 113], [70, 134], [120, 141], [170, 134], [206, 113]], s, 1)} />);
  if (kind === 1) [58, 89, 120, 151, 182].forEach((x, i) => out.push(<circle key={i} className="reddot" cx={x} cy={i === 0 || i === 4 ? 127 : i === 2 ? 141 : 137} r="5" />));
  if (kind === 2) out.push(<path key="a" className="l" d={wave(38, 122, 118, 146, 3, 5, s)} />, <path key="b" className="l" d={wave(122, 146, 202, 122, 3, 5, s + 1)} />);
  if (kind === 3) [0, 1, 2, 3, 4, 5, 6].forEach((i) => { const x = 54 + i * 22; const y = 128 + 14 * (1 - Math.pow((i - 3) / 3, 2)); out.push(<path key={i} className="l" d={line([[x - 4, y - 8], [x, y], [x + 4, y + 8]], s + i, 0.8)} />); });
  if (kind === 4) out.push(<path key="a" className="red" d={line([[108, 138], [110, 126], [122, 122], [133, 130], [130, 143], [118, 146], [114, 137], [121, 132], [125, 137]], s, 0.6)} />);
  return out;
};

const Noodles = ({ s, mound }: { s: number; mound: boolean }) => (
  <g>
    {mound && <path className="p" d={line([[48, 86], [62, 60], [92, 44], [120, 39], [150, 44], [180, 61], [192, 86]], s, 1.5)} />}
    {(mound ? [0, 1, 2, 3, 4] : [0, 1, 2, 3]).map((i) => (
      <path key={i} className="l" d={mound ? wave(66 + i * 3, 82 - i * 8, 174 - i * 3, 83 - i * 8, 5, 3.5, s + i) : wave(62 + (i % 2) * 8, 72 + i * 7, 178 - (i % 2) * 10, 72 + i * 7, 5, 3, s + i)} />
    ))}
  </g>
);

type Props = { recipe: Pick<Recipe, "id" | "name" | "toppings" | "tone">; className?: string; steam?: boolean };

export const Bowl = memo(({ recipe, className, steam }: Props) => {
  const s = recipe.id * 13 + 5;
  const mound = recipe.tone === "dry" || recipe.tone === "dip";
  const tall = recipe.toppings.filter((t) => TALL.includes(t));
  const loose = recipe.toppings.filter((t) => LOOSE.includes(t));
  const flat = recipe.toppings.filter((t) => !TALL.includes(t) && !LOOSE.includes(t));
  const lift = mound ? -14 : 0;
  const back = tall.map((t, i) => place(t, BACK[i % 3][0], BACK[i % 3][1] + 6, s + i, 1.3));
  const front = flat
    .map((t, i) => ({ t, i, p: FRONT[i % FRONT.length] }))
    .sort((a, b) => a.p[1] - b.p[1])
    .map(({ t, i, p }) => place(t, p[0], p[1] + lift, s + i * 3, flat.length > 3 ? 1.2 : 1.4));
  const wavesteam = steam && (
    <g className="steam">
      {[88, 120, 152].map((x, i) => (
        <path key={x} className="l" style={{ animationDelay: `${i * 0.5}s` }} d={wave(x, 22, x + 3, -8, 2, 4, s + i)} />
      ))}
    </g>
  );

  return (
    <svg className={`ink ${className || ""}`} viewBox="8 -12 224 206" role="img" aria-label={`Drawing of ${recipe.name}`}>
      {wavesteam}
      <path className="p" d={oval(120, 78, 98, 35, s, 0.9)} />
      <path className={recipe.tone === "red" ? "r thin" : recipe.tone === "dark" ? "shade thin" : "p thin"} d={oval(120, 80, 88, 28, s + 1, 0.8)} />
      {!mound && soup(recipe.tone, s)}
      {mound ? <Noodles s={s} mound /> : <Noodles s={s} mound={false} />}
      {back}
      {front}
      {loose.map((t, i) => place(t, i ? 122 : flat.length > 3 ? 190 : 121, (i ? 100 : flat.length > 3 ? 76 : 72) + lift, s + i, i ? 1 : 1.15))}
      <path
        className="p"
        d="M22 79C24 97 66 113.500 120 113.500C174 113.500 216 97 218 79C218 118 190 160 152 175C130 179 110 179 88 175C50 160 22 118 22 79Z"
      />
      {pattern(s)}
      <path className="p" d={line([[90, 175], [92, 186], [120, 188], [148, 186], [150, 175]], s, 0.6)} />
      {recipe.tone === "dip" && (
        <g transform="translate(142 108) scale(.4)">
          <path className="p heavy" d={oval(120, 78, 98, 35, s + 5, 1)} />
          <path className="shade heavy" d={oval(120, 80, 84, 26, s + 6, 1)} />
          <path className="p heavy" d="M22 79C24 97 66 113 120 113C174 113 216 97 218 79C218 130 190 175 152 188L88 188C50 175 22 130 22 79Z" />
        </g>
      )}
    </svg>
  );
});
Bowl.displayName = "Bowl";
