import { Link } from "react-router-dom";
import { Bowl } from "../art/Bowl";
import { Icon } from "../art/Scenes";
import { duration, fastest, Recipe, SPICE } from "../data/recipes";

export const Chilis = ({ n }: { n: number }) =>
  n ? (
    <span className="chilis" role="img" aria-label={SPICE[n]}>
      {Array.from({ length: n }, (_, i) => <Icon key={i} kind="chili" />)}
    </span>
  ) : null;

export const RecipeCard = ({ recipe }: { recipe: Recipe }) => (
  <Link to={`/results/${recipe.id}`} className="card">
    <Bowl recipe={recipe} />
    <h3>{recipe.name}</h3>
    <p className="jp" lang="ja">{recipe.jp}</p>
    <p className="meta">
      <span><Icon kind="clock" />{recipe.quick ? "from " : ""}{duration(fastest(recipe))}</span>
      <Chilis n={recipe.spice} />
      {recipe.vegetarian && <span><Icon kind="leaf" />No meat</span>}
    </p>
  </Link>
);

export const Grid = ({ items }: { items: Recipe[] }) => (
  <ul className="grid">{items.map((r) => <li key={r.id}><RecipeCard recipe={r} /></li>)}</ul>
);
