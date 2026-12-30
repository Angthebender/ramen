import { Doodle } from "../art/toppings";
import { Icon } from "../art/Scenes";
import { Ingredients, Segmented } from "../components/Ingredients";
import { useTitle } from "../components/Layout";
import { useUnits } from "../components/useCookSettings";
import { basics, duration } from "../data/recipes";

export const BasicsPage = () => {
  useTitle("Basics");
  const [units, setUnits] = useUnits();
  return (
    <>
      <h1>Basics</h1>
      <p className="lead">Five things that turn good ramen into great ramen. Make them ahead and most bowls come together fast.</p>
      <div className="controls"><Segmented label="Units" value={units} onChange={setUnits} options={[["metric", "Grams"], ["us", "Cups and oz"]]} /></div>
      {basics.map((b) => (
        <details className="basic" key={b.slug} id={b.slug}>
          <summary>
            <Doodle kind={b.art} />
            <span><b>{b.name}</b>{b.blurb}<small>{duration(b.active)} of work, {duration(b.total)} in total</small></span>
          </summary>
          <div className="columns">
            <Ingredients version={b} serves={b.serves} units={units} />
            <ol className="steps">
              {b.steps.map((s, i) => <li key={i}><p>{s.text}</p>{s.timer && <span className="time"><Icon kind="clock" />{duration(s.timer)}</span>}</li>)}
            </ol>
          </div>
        </details>
      ))}
    </>
  );
};
