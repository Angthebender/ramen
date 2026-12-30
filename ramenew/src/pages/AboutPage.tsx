import { Doodle } from "../art/toppings";
import { useTitle } from "../components/Layout";
import { photos, recipes } from "../data/recipes";

export const AboutPage = () => {
  useTitle("About");
  return (
    <div className="prose">
      <h1>About Ramenew</h1>
      <p className="lead">Ramenew is a passion project, built to learn and to eat better ramen. It is not a commercial product and makes no money.</p>
      <div className="doodles" aria-hidden="true">{["egg", "naruto", "chili", "shrimp", "mushroom"].map((k) => <Doodle key={k} kind={k} />)}</div>
      <h2>How it works</h2>
      <p>The site is React and TypeScript. Every bowl is drawn by code from its real toppings, so the egg you see is an egg you will cook. The logo is my own handwriting.</p>
      <p>“Find by mood” runs on a small Python server. It turns your words into a vector with a sentence embedding model (all-MiniLM-L6-v2) and uses FAISS to find the ramen descriptions closest in meaning.</p>
      <h2>About the recipes</h2>
      <p>The amounts and methods were compared with published recipes, which are linked at the bottom of each page where they were used. Stoves, noodles and miso all differ, so taste as you go. Cook pork and chicken all the way through.</p>
      <h2>Photo credits</h2>
      <p>The photos come from Wikimedia Commons, under the licenses listed here. They were resized.</p>
      <ul className="credits">
        {recipes.filter((r) => photos[r.id]).map((r) => { const p = photos[r.id]; return (
          <li key={r.id}>{r.name}: <a href={p.page}>{p.author}</a>, {p.licenseUrl ? <a href={p.licenseUrl}>{p.license}</a> : p.license}</li>
        ); })}
      </ul>
      <h2>Contact</h2>
      <p>If something here belongs to you and you want it removed, write to me and I will take it down: <a href="mailto:sherpa.n471@gmail.com">sherpa.n471@gmail.com</a></p>
    </div>
  );
};
