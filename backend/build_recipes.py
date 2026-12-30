"""Rebuild recipes.json from the website's recipe file.

The website (ramenew/src/data/recipes.json) is the one place to edit recipes.
This writes the simpler format the API serves. Run it, then embedding.py:

    python build_recipes.py && python embedding.py
"""
import json
from pathlib import Path

HERE = Path(__file__).parent
SOURCE = HERE.parent / "ramenew" / "src" / "data" / "recipes.json"


def duration(minutes):
    hours, rest = divmod(minutes, 60)
    return " ".join(p for p in (f"{hours} h" if hours else "", f"{rest} min" if rest else "") if p)


def ingredient(raw):
    amount, name, *note = raw.split("|")
    text = f"{amount} {name}".strip()
    return f"{text} ({note[0]})" if note and note[0] else text


BROTH = {"shoyu": "soy sauce broth", "shio": "light salt broth", "miso": "miso broth", "pork": "rich pork bone broth",
         "chicken": "creamy chicken broth", "other": "", "dry": "no soup, brothless noodles"}
HEAT = ["mild", "a little spicy", "spicy and hot", "very spicy, burning hot"]


def tags(recipe):
    """Extra words that only the description search sees."""
    fastest = min(v["total"] for v in (recipe["full"], recipe["quick"]) if v)
    words = [BROTH[recipe["broth"]], HEAT[recipe["spice"]]]
    if recipe["vegetarian"]:
        words.append("vegetarian, no meat")
    if fastest <= 20:
        words.append("quick and easy")
    return ". ".join(w for w in words if w)


def flatten(recipe, photos):
    full = recipe["full"]
    photo = photos.get(str(recipe["id"]))
    return {
        "id": recipe["id"],
        "image": f"/photos/{photo['file']}" if photo else None,
        "name": recipe["name"],
        "description": recipe["description"],
        "tags": tags(recipe),
        "ingredients": [ingredient(i) for g in full["groups"] for i in g["items"]],
        "instructions": [f"{n}. {s['text']}" for n, s in enumerate(full["steps"], 1)],
        "prep_time": f"{duration(full['active'])} hands-on",
        "cook_time": duration(full["total"] - full["active"]) or "0 min",
        "total_time": duration(full["total"]),
    }


if __name__ == "__main__":
    recipes = json.loads(SOURCE.read_text(encoding="utf-8"))["recipes"]
    photos = json.loads((SOURCE.parent / "photos.json").read_text(encoding="utf-8"))
    out = [flatten(r, photos) for r in recipes]
    # main.py looks recipes up by position, so ids must be 0, 1, 2, ...
    assert [r["id"] for r in out] == list(range(len(out))), "recipe ids must match their position"
    (HERE / "recipes.json").write_text(json.dumps(out, ensure_ascii=False, indent=2), encoding="utf-8")
    print(f"wrote {len(out)} recipes")
