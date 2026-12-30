import { ReactElement } from "react";
import { line, oval, rng, shape, wave, Pt } from "./ink";

type Draw = (x: number, y: number, s: number) => ReactElement;

const at = (x: number, y: number, pts: Pt[]): Pt[] => pts.map(([a, b]) => [x + a, y + b]);

// Each drawing is roughly 36 units wide and centred on (x, y).
// Classes: "p" = paper fill + ink line, "k" = solid ink, "r" = red fill + ink line,
// "l" = ink line only, "t" = thin ink line.
export const TOPPINGS: Record<string, Draw> = {
  egg: (x, y, s) => (
    <g>
      <path className="p" d={oval(x, y, 19, 14, s, 0.7, -0.15)} />
      <path className="r" d={oval(x + 1, y, 9, 7, s + 1, 0.5)} />
      <path className="t" d={line(at(x, y, [[-3, -3], [0, -4], [3, -3]]), s)} />
    </g>
  ),
  yolk: (x, y, s) => (
    <g>
      <path className="r" d={oval(x, y - 3, 13, 11, s, 0.5)} />
      <path className="t" stroke="#fffdf8" d={line(at(x, y - 3, [[-7, -2], [-4, -6], [0, -7]]), s, 0.3)} />
    </g>
  ),
  chashu: (x, y, s) => (
    <g>
      <path className="p" d={oval(x, y, 21, 15, s, 1, 0.12)} />
      <path className="l" d={line(at(x, y, [[-13, 2], [-9, -7], [1, -10], [12, -5], [13, 3], [5, 8], [-4, 6], [-5, 0], [1, -3], [6, 0]]), s + 2, 0.7)} />
    </g>
  ),
  nori: (x, y, s) => (
    <g>
      <path className="k" d={`M${x - 14} ${y + 8}L${x - 11} ${y - 36}L${x + 15} ${y - 33}L${x + 14} ${y + 9}Z`} />
      <path className="t" stroke="#fffdf8" d={line(at(x, y, [[-4, -28], [-5, -14], [-6, 0]]), s)} />
      <path className="t" stroke="#fffdf8" d={line(at(x, y, [[6, -26], [5, -16], [5, -4]]), s + 1)} />
    </g>
  ),
  naruto: (x, y, s) => (
    <g>
      <path
        className="p"
        d={shape(
          Array.from({ length: 18 }, (_, i): Pt => {
            const a = (i / 18) * Math.PI * 2;
            const r = i % 2 ? 1 : 0.86;
            return [x + Math.cos(a) * 17 * r, y + Math.sin(a) * 13 * r];
          }),
          s,
          0.3
        )}
      />
      <path className="red" d={line(at(x, y, [[-8, 2], [-6, -5], [2, -7], [8, -1], [4, 5], [-2, 4], [-2, -1], [2, -1]]), s, 0.4)} />
    </g>
  ),
  menma: (x, y, s) => (
    <g>
      {[-9, 0, 9].map((o, i) => (
        <path key={i} className="p" d={shape(at(x + o, y + i * 2, [[-5, 8], [-6, -16], [0, -18], [5, -15], [5, 8], [0, 10]]), s + i, 0.8)} />
      ))}
    </g>
  ),
  scallion: (x, y, s) => {
    const r = rng(s);
    return (
      <g>
        {[0, 1, 2, 3, 4].map((i) => {
          const px = x + (r() - 0.5) * 34;
          const py = y + (r() - 0.5) * 14;
          return (
            <g key={i}>
              <path className="p thin" d={oval(px, py, 5, 4, s + i, 0.3)} />
              <path className="t" d={oval(px, py, 1.8, 1.4, s + i, 0.1)} />
            </g>
          );
        })}
      </g>
    );
  },
  seeds: (x, y, s) => {
    const r = rng(s + 9);
    return (
      <g>
        {[0, 1, 2, 3, 4, 5, 6].map((i) => {
          const px = x + (r() - 0.5) * 40;
          const py = y + (r() - 0.5) * 16;
          const a = r() * 3;
          return <path key={i} className="l" d={`M${px} ${py}l${Math.cos(a) * 2.5} ${Math.sin(a) * 1.6}`} />;
        })}
      </g>
    );
  },
  corn: (x, y, s) => (
    <g>
      {([[-10, 2], [-3, 5], [5, 3], [11, 0], [-6, -4], [1, -3], [7, -5], [0, -9]] as Pt[]).map(([a, b], i) => (
        <path key={i} className="p thin" d={oval(x + a, y + b, 4.6, 3.8, s + i, 0.5)} />
      ))}
    </g>
  ),
  butter: (x, y, s) => (
    <g>
      <path className="p" d={`M${x - 13} ${y - 3}L${x - 2} ${y - 10}L${x + 14} ${y - 5}L${x + 13} ${y + 5}L${x + 2} ${y + 11}L${x - 13} ${y + 6}Z`} />
      <path className="l" d={`M${x - 13} ${y - 3}L${x + 3} ${y + 2}L${x + 14} ${y - 5}M${x + 3} ${y + 2}L${x + 2} ${y + 11}`} />
    </g>
  ),
  sprouts: (x, y, s) => (
    <g>
      {[0, 1, 2, 3].map((i) => (
        <g key={i}>
          <path className="l" d={line(at(x, y, [[-14 + i * 8, 7 - i], [-10 + i * 7, -2 - i], [-4 + i * 5, -9 + i]]), s + i, 1.4)} />
          <path className="p thin" d={oval(x - 4 + i * 5, y - 10 + i, 4, 3, s + i, 0.3)} />
        </g>
      ))}
    </g>
  ),
  greens: (x, y, s) => (
    <g>
      <path className="p" d={shape(at(x, y, [[-4, 8], [-8, -6], [-20, -12], [-19, -25], [-6, -27], [0, -34], [9, -27], [20, -23], [18, -9], [7, -5], [5, 8]]), s, 1)} />
      <path className="l" d={line(at(x, y, [[0, 7], [0, -8], [1, -24]]), s)} />
      <path className="t" d={line(at(x, y, [[0, -8], [-7, -14], [-12, -18]]), s)} />
      <path className="t" d={line(at(x, y, [[1, -10], [8, -14], [12, -17]]), s)} />
    </g>
  ),
  cabbage: (x, y, s) => (
    <g>
      <path className="p" d={shape(at(x, y, [[-18, 6], [-20, -5], [-11, -12], [-5, -19], [4, -14], [14, -16], [19, -5], [16, 6], [3, 10]]), s, 1.2)} />
      <path className="t" d={line(at(x, y, [[-10, 5], [-7, -3], [-6, -12]]), s)} />
      <path className="t" d={line(at(x, y, [[-1, 7], [2, -3], [9, -9]]), s)} />
    </g>
  ),
  herbs: (x, y, s) => (
    <g>
      {[-0.7, 0, 0.7].map((a, i) => (
        <g key={i} transform={`rotate(${a * 57} ${x} ${y + 6})`}>
          <path className="p" d={shape(at(x, y, [[0, 6], [-7, -6], [-5, -18], [0, -26], [5, -18], [7, -6]]), s + i, 0.6)} />
          <path className="t" d={line(at(x, y, [[0, 4], [0, -8], [0, -19]]), s, 0.4)} />
        </g>
      ))}
    </g>
  ),
  chives: (x, y, s) => (
    <g>
      {[0, 1, 2, 3, 4].map((i) => (
        <path key={i} className="l thick" d={line(at(x, y, [[-15 + i * 6, 6 - i * 2], [-6 + i * 5, -1 + (i % 2) * 3], [2 + i * 4, -7 + i * 2]]), s + i, 1.2)} />
      ))}
    </g>
  ),
  mince: (x, y, s) => {
    const r = rng(s + 4);
    return (
      <g>
        {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
          <path key={i} className="p thin" d={oval(x + (r() - 0.5) * 30, y - 2 + (r() - 0.5) * 16, 5 + r() * 2, 4 + r() * 1.5, s + i, 1.1)} />
        ))}
      </g>
    );
  },
  chicken: (x, y, s) => (
    <g>
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <path className="p" d={oval(x - 9 + i * 9, y + i, 10, 14, s + i, 0.7, 0.3)} />
          <path className="t" d={line(at(x - 9 + i * 9, y + i, [[-2, -7], [1, 0], [-1, 7]]), s + i)} />
        </g>
      ))}
    </g>
  ),
  bacon: (x, y, s) => (
    <g>
      {[-7, 6].map((o, i) => (
        <g key={i}>
          <path className="p" d={shape(at(x, y + o, [[-18, -3], [-9, -7], [0, -3], [9, -7], [18, -3], [18, 4], [9, 0], [0, 4], [-9, 0], [-18, 4]]), s + i, 0.4)} />
          <path className="red" d={line(at(x, y + o, [[-16, 0], [-9, -3], [0, 0], [9, -3], [16, 0]]), s + i, 0.3)} />
        </g>
      ))}
    </g>
  ),
  cheese: (x, y, s) => (
    <g>
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <path key={i} className="l" d={line(at(x, y, [[-14 + i * 5, 5 - (i % 3) * 5], [-9 + i * 5, 1 - (i % 3) * 5], [-5 + i * 5, 3 - (i % 3) * 4]]), s + i, 0.8)} />
      ))}
    </g>
  ),
  mushroom: (x, y, s) => (
    <g>
      <path className="p" d={shape(at(x, y, [[-5, 0], [-4, 11], [4, 11], [5, 0]]), s, 0.5)} />
      <path className="p" d={shape(at(x, y, [[-18, 0], [-14, -11], [0, -16], [14, -11], [18, 0], [8, 3], [-8, 3]]), s, 0.7)} />
      <path className="t" d={line(at(x, y, [[-6, -8], [0, -6], [6, -9]]), s)} />
      <path className="t" d={line(at(x, y, [[-1, -12], [0, -7], [1, -3]]), s)} />
    </g>
  ),
  tofu: (x, y, s) => (
    <g>
      {([[-8, 2], [9, -1]] as Pt[]).map(([a, b], i) => (
        <g key={i}>
          <path className="p" d={`M${x + a - 9} ${y + b - 5}L${x + a} ${y + b - 10}L${x + a + 10} ${y + b - 6}L${x + a + 9} ${y + b + 5}L${x + a + 1} ${y + b + 10}L${x + a - 9} ${y + b + 5}Z`} />
          <path className="t" d={`M${x + a - 9} ${y + b - 5}L${x + a + 1} ${y + b}L${x + a + 10} ${y + b - 6}M${x + a + 1} ${y + b}L${x + a + 1} ${y + b + 10}`} />
        </g>
      ))}
    </g>
  ),
  shrimp: (x, y, s) => (
    <g>
      <path className="p" d={shape(at(x, y, [[-15, -2], [-10, -13], [3, -16], [15, -8], [16, 4], [8, 10], [5, 5], [7, -1], [1, -5], [-6, -2], [-10, 3]]), s, 0.6)} />
      <path className="r thin" d={shape(at(x, y, [[8, 9], [16, 10], [18, 17], [11, 16], [6, 19], [4, 12]]), s, 0.5)} />
      <path className="t" d={line(at(x, y, [[-3, -15], [-2, -10], [-4, -4]]), s, 0.4)} />
      <path className="t" d={line(at(x, y, [[7, -13], [5, -8], [3, -5]]), s, 0.4)} />
      <path className="t" d={line(at(x, y, [[-14, -5], [-20, -12], [-19, -20]]), s)} />
      <circle className="dot" cx={x - 9} cy={y - 7} r="1.6" />
    </g>
  ),
  clam: (x, y, s) => (
    <g>
      <path className="p" d={shape(at(x, y, [[0, 9], [-17, 0], [-15, -11], [0, -17], [15, -11], [17, 0]]), s, 0.6)} />
      {[-9, -3, 3, 9].map((o, i) => (
        <path key={i} className="t" d={line(at(x, y, [[o * 0.2, 6], [o * 0.8, -3], [o * 1.1, -12]]), s + i, 0.4)} />
      ))}
    </g>
  ),
  scallop: (x, y, s) => (
    <g>
      <path className="p" d={shape(at(x, y, [[-14, -4], [-13, 6], [0, 11], [13, 6], [14, -4]]), s, 0.5)} />
      <path className="p" d={oval(x, y - 4, 14, 8, s, 0.5)} />
      <path className="t" d={`M${x - 7} ${y - 7}l8 6M${x - 1} ${y - 9}l8 6M${x + 5} ${y - 8}l-8 7`} />
    </g>
  ),
  wakame: (x, y, s) => (
    <g>
      {[-10, 0, 10].map((o, i) => (
        <path key={i} className="k" d={shape(at(x + o, y, [[-6, 7], [-9, 0], [-4, -6], [-7, -12], [0, -17], [4, -11], [2, -5], [7, 1], [3, 8]]), s + i, 1.2)} />
      ))}
    </g>
  ),
  chili: (x, y, s) => (
    <g>
      <path className="r" d={shape(at(x, y, [[-16, 5], [-8, 4], [2, -1], [9, -9], [15, -8], [14, 0], [5, 7], [-6, 9]]), s, 0.4)} />
      <path className="l" d={line(at(x, y, [[12, -9], [15, -14], [20, -15]]), s, 0.4)} />
    </g>
  ),
  ginger: (x, y, s) => (
    <g>
      {[0, 1, 2, 3, 4].map((i) => (
        <path key={i} className="red thick" d={line(at(x, y, [[-11 + i * 4, 6 - (i % 2) * 3], [-6 + i * 4, -4 + (i % 3) * 2], [2 + i * 3, -6 + i]]), s + i, 1.3)} />
      ))}
    </g>
  ),
  lemon: (x, y, s) => (
    <g>
      <path className="p" d={oval(x, y, 15, 12, s, 0.6)} />
      <path className="t" d={oval(x, y, 11, 8.5, s + 1, 0.4)} />
      <path className="t" d={`M${x} ${y - 8}V${y + 8}M${x - 10} ${y - 3}L${x + 10} ${y + 3}M${x - 10} ${y + 4}L${x + 10} ${y - 4}`} />
    </g>
  ),
  oil: (x, y, s) => (
    <g>
      <path className="p" d={shape(at(x, y, [[-13, 18], [-14, -2], [-6, -10], [-5, -20], [5, -20], [6, -10], [14, -2], [13, 18], [0, 20]]), s, 0.5)} />
      <path className="r" d={shape(at(x, y, [[-11, 16], [-12, 3], [0, 5], [12, 2], [11, 16], [0, 17]]), s, 0.4)} />
      <path className="k" d={shape(at(x, y, [[-6, -20], [-6, -27], [6, -27], [6, -20]]), s, 0.3)} />
    </g>
  ),
  kombu: (x, y, s) => (
    <g>
      <path className="k" d={shape(at(x, y, [[-12, 20], [-16, 4], [-9, -8], [-14, -22], [-1, -26], [2, -12], [-3, 2], [2, 18]]), s, 1)} />
      <path className="p" d={shape(at(x + 12, y + 8, [[-4, 2], [-3, 12], [4, 12], [4, 2]]), s, 0.4)} />
      <path className="p" d={shape(at(x + 12, y + 8, [[-13, 2], [-9, -8], [0, -11], [9, -7], [13, 2], [0, 5]]), s, 0.6)} />
    </g>
  ),
  noodle: (x, y, s) => <path className="l" d={wave(x - 16, y, x + 16, y, 3, 4, s)} />,
};

export const Doodle = ({ kind, className, seed = 3 }: { kind: string; className?: string; seed?: number }) => (
  <svg className={`ink ${className || ""}`} viewBox="-30 -40 60 70" aria-hidden="true">
    {(TOPPINGS[kind] || TOPPINGS.noodle)(0, 0, seed)}
  </svg>
);
