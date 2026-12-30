import { useState } from "react";
import { Version } from "../data/recipes";
import { formatAmount, parseIngredient, Units } from "../data/units";

type Props = { version: Version; serves: number; units: Units };

export const Ingredients = ({ version, serves, units }: Props) => {
  const [done, setDone] = useState<Record<string, boolean>>({});
  return (
    <div className="ingredients">
      {version.groups.map((g) => (
        <section key={g.name}>
          <h3>{g.name}</h3>
          <ul>
            {g.items.map((raw, i) => {
              const ing = parseIngredient(raw);
              const key = `${g.name}-${i}`;
              const amount = formatAmount(ing, serves / version.serves, units);
              return (
                <li key={key}>
                  <label className={done[key] ? "done" : ""}>
                    <input type="checkbox" checked={!!done[key]} onChange={() => setDone((d) => ({ ...d, [key]: !d[key] }))} />
                    <span>{amount && <b>{amount} </b>}{ing.name}{ing.note && <small>{ing.note}</small>}</span>
                  </label>
                </li>
              );
            })}
          </ul>
        </section>
      ))}
    </div>
  );
};

export const Segmented = <T extends string>({ label, value, options, onChange }: {
  label: string; value: T; options: [T, string][]; onChange: (v: T) => void;
}) => (
  <div className="segmented" role="group" aria-label={label}>
    {options.map(([v, text]) => (
      <button key={v} type="button" aria-pressed={v === value} onClick={() => onChange(v)}>{text}</button>
    ))}
  </div>
);

export const Servings = ({ value, onChange }: { value: number; onChange: (n: number) => void }) => (
  <div className="servings" role="group" aria-label="Bowls">
    <button type="button" aria-label="One bowl less" disabled={value <= 1} onClick={() => onChange(value - 1)}>−</button>
    <output>{value} {value === 1 ? "bowl" : "bowls"}</output>
    <button type="button" aria-label="One bowl more" disabled={value >= 12} onClick={() => onChange(value + 1)}>+</button>
  </div>
);
