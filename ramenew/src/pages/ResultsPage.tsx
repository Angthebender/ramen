import { Link, useParams } from "react-router-dom";
import { Bowl } from "../art/Bowl";
import { Icon, SleepyPot } from "../art/Scenes";
import { Ingredients, Segmented, Servings } from "../components/Ingredients";
import { useTitle } from "../components/Layout";
import { Chilis } from "../components/RecipeCard";
import { useCookSettings, useUnits } from "../components/useCookSettings";
import { BROTHS, duration, findRecipe, LEVELS, photos } from "../data/recipes";

const host = (url: string) => url.replace(/^https?:\/\/(www\.)?/, "").split("/")[0];

export const NotFound = () => {
  useTitle("Not found");
  return (
    <div className="notice tall"><SleepyPot /><h1>No ramen here.</h1><p>That page does not exist, or it was eaten.</p><Link className="btn solid" to="/search">See all the ramen</Link></div>
  );
};

const ResultsPage = () => {
  const { id } = useParams<{ id: string }>();
  const recipe = findRecipe(id);
  const { quick, version, serves, update } = useCookSettings(recipe);
  const [units, setUnits] = useUnits();
  useTitle(recipe?.name);
  if (!recipe || !version) return <NotFound />;
  const photo = photos[recipe.id];
  const query = `?${quick ? "v=quick&" : ""}bowls=${serves}`;

  return (
    <article className="recipe">
      <header>
        <Bowl recipe={recipe} steam />
        <div>
          <h1>{recipe.name}</h1>
          <p className="jp" lang="ja">{recipe.jp}</p>
          <p className="lead">{recipe.description}</p>
          <dl>
            <div><dt>From</dt><dd>{recipe.region}</dd></div>
            <div><dt>Broth</dt><dd>{BROTHS[recipe.broth]}</dd></div>
            <div><dt>Effort</dt><dd>{quick ? "Easy" : LEVELS[recipe.level]}</dd></div>
            <div><dt>Heat</dt><dd>{recipe.spice ? <Chilis n={recipe.spice} /> : "None"}</dd></div>
            <div><dt>Total</dt><dd>{duration(version.total)}</dd></div>
            <div><dt>Hands-on</dt><dd>{duration(version.active)}</dd></div>
          </dl>
          <Link className="btn solid" to={`/results/${recipe.id}/cook${query}`}>Start cooking</Link>
        </div>
      </header>

      {recipe.quick && (
        <div className="versions">
          <Segmented label="Version" value={quick ? "quick" : "full"} onChange={(v) => update({ v: v === "quick" ? v : null, bowls: null })}
            options={[["full", `The real one, ${duration(recipe.full.total)}`], ["quick", `Weeknight, ${duration(recipe.quick.total)}`]]} />
        </div>
      )}

      <div className="columns">
        <section aria-labelledby="ing">
          <h2 id="ing">Ingredients</h2>
          <div className="controls">
            <Servings value={serves} onChange={(n) => update({ bowls: String(n) })} />
            <Segmented label="Units" value={units} onChange={setUnits} options={[["metric", "Grams"], ["us", "Cups and oz"]]} />
          </div>
          <Ingredients key={quick ? "q" : "f"} version={version} serves={serves} units={units} />
          <p className="small">Chashu, ramen eggs and oils are explained in <Link to="/basics">Basics</Link>.</p>
        </section>
        <section aria-labelledby="how">
          <h2 id="how">How to make it</h2>
          <ol className="steps">
            {version.steps.map((s, i) => (
              <li key={i}><p>{s.text}</p>{s.timer && <span className="time"><Icon kind="clock" />{s.timer < 1 ? `${Math.round(s.timer * 60)} sec` : duration(s.timer)}</span>}</li>
            ))}
          </ol>
          {recipe.tip && <aside className="tip"><h3>Good to know</h3><p>{recipe.tip}</p></aside>}
        </section>
      </div>

      {photo && (
        <figure className="photo">
          <img src={`${process.env.PUBLIC_URL}/photos/${photo.file}`} alt={`A real bowl of ${recipe.name}`} loading="lazy" />
          <figcaption>What it can look like. Photo by <a href={photo.page}>{photo.author}</a>, {photo.licenseUrl ? <a href={photo.licenseUrl}>{photo.license}</a> : photo.license}, resized.</figcaption>
        </figure>
      )}
      {recipe.sources.length > 0 && (
        <p className="small">Amounts and methods checked against {recipe.sources.map((u, i) => (
          <span key={u}>{i > 0 && (i === recipe.sources.length - 1 ? " and " : ", ")}<a href={u}>{host(u)}</a></span>
        ))}.</p>
      )}
    </article>
  );
};

export default ResultsPage;
