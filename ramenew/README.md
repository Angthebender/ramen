# Ramenew

Hand-drawn ramen recipes with real amounts, clear steps and weeknight shortcuts. React and TypeScript, no UI framework.

```
npm install
npm start          # http://localhost:3000
npm test
npm run build      # output in build/, ready for Cloudflare Pages
```

## Where things are

| Path | What |
| --- | --- |
| `src/data/recipes.json` | Every recipe. This is the only place to edit them. |
| `src/data/photos.json` | Photo files with author and license. Files live in `public/photos`. |
| `src/art/` | The drawings. `Bowl.tsx` draws each bowl from its recipe's `toppings` and `tone`. |
| `src/pages/CookPage.tsx` | Step-by-step cook mode with timers. |

## Editing recipes

Ingredients are written as `amount|name|note`, for example `"700 g|pork neck bones|cut up"`. Units: `g`, `ml`, `tbsp`, `tsp`, or a count like `slices`. Leave the amount empty for "to taste". The site scales and converts them. Do not put batch totals in step text, because steps do not scale. Per-bowl amounts are fine.

Step timers are in minutes. Recipe ids must match their position in the list.

After editing, rebuild the search data:

```
cd ../backend
python build_recipes.py && python embedding.py
```

## Mood search

"Find by mood" calls the Flask server in `../backend`, hosted on Hugging Face Spaces. Everything else works without it. Set `REACT_APP_API_URL` to use a different server.
