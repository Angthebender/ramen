import { Link, useNavigate } from "react-router-dom";
import { Bowl } from "../art/Bowl";
import { Slurper } from "../art/Scenes";
import { useTitle } from "../components/Layout";
import { Grid } from "../components/RecipeCard";
import { duration, fastest, ramenOfTheDay, Recipe, recipes } from "../data/recipes";

const pick = (test: (r: Recipe) => boolean, skip: number) => recipes.filter((r) => r.id !== skip && test(r)).slice(0, 4);

export const HomePage = () => {
  useTitle();
  const navigate = useNavigate();
  const daily = ramenOfTheDay();
  const shelves: [string, string, Recipe[]][] = [
    ["Dinner in half an hour", "/search?time=30", pick((r) => r.full.total <= 30, daily.id)],
    ["Worth a whole Sunday", "/search?level=hard", pick((r) => r.level === "hard", daily.id)],
    ["Bring the heat", "/search?spice=hot", pick((r) => r.spice >= 2, daily.id)],
  ];
  return (
    <>
      <section className="hero">
        <div>
          <h1>Ramen worth making a mess for.</h1>
          <p>{recipes.length} bowls from all over Japan, and a few from nowhere near it. Real amounts, clear steps, and a weeknight shortcut for most of the slow ones.</p>
          <div className="actions">
            <Link className="btn solid" to="/search">See all the ramen</Link>
            <button className="btn" type="button" onClick={() => navigate(`/results/${recipes[Math.floor(Math.random() * recipes.length)].id}`)}>Surprise me</button>
          </div>
        </div>
        <Slurper />
      </section>

      <section className="daily">
        <Link to={`/results/${daily.id}`}>
          <Bowl recipe={daily} steam />
          <div>
            <h2>Ramen of the day</h2>
            <h3>{daily.name}</h3>
            <p>{daily.description}</p>
            <p className="meta">{daily.region} · {daily.quick ? "from " : ""}{duration(fastest(daily))}</p>
          </div>
        </Link>
      </section>

      {shelves.map(([title, to, items]) => (
        <section className="shelf" key={title}>
          <div className="shelf-head"><h2>{title}</h2><Link to={to}>See more</Link></div>
          <Grid items={items} />
        </section>
      ))}
    </>
  );
};
