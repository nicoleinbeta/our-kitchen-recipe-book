# Our Test Kitchen: interactive recipe book

A simple static recipe book using only HTML, CSS and vanilla JavaScript. It works offline and can also be hosted without a framework, API key or database.

The website is branded **Our Test Kitchen**. Its GitHub Pages URL remains unchanged to preserve existing links and browser-stored recipe ratings and meal plans. The repository name is unchanged.

## Open it

1. Clone or download this GitHub repository.
2. Open `index.html` in a browser on your Mac or PC. Keep `index.html`, `styles.css`, `planner.css`, `app.js`, `planner.js` and `recipes.js` together in the same folder.
3. Search recipes, filter by favourites, open a recipe and switch between 2, 4 and 6 servings.

**Important:** This is a static website. It does not sync between devices or with your ChatGPT Library automatically. If you later host the folder as a site, recipes remain bundled in `recipes.js`. Individual rating changes save only in the current browser's `localStorage`, where supported. Use **Export data** to make a backup before switching browsers or devices.

## Publish on GitHub Pages

The files are already ready for branch-based publishing: `index.html`, `styles.css`, `app.js` and `recipes.js` are all at the root of `main`. No build step or GitHub Actions workflow is required.

To enable GitHub Pages from an authenticated browser:

1. Open `https://github.com/nicoleinbeta/our-kitchen-recipe-book/settings/pages`.
2. Under **Build and deployment**, select **Deploy from a branch** as the source.
3. Choose branch **main** and folder **/(root)**, then **Save**.
4. Once GitHub reports the deployment as successful, the expected URL is `https://nicoleinbeta.github.io/our-kitchen-recipe-book/`.

**Eligibility and privacy:** GitHub Pages on a **private repository** requires a GitHub Pro or qualifying paid plan; on GitHub Free, the repository must be made public to enable Pages. The published Pages website is **publicly accessible even when the repository is private**. Do not include personal secrets in the deployed files.

Changes to the committed recipe source on `main` will publish automatically after Pages has been enabled. Rating overrides remain local to each device/browser, not in GitHub.

## Dietary search and filters (14 December 2026)

Recipes now carry an explicit `diets` list, with searchable labels **Vegan**, **Vegetarian** and **Keto-friendly**, a dedicated dietary dropdown and compact recipe-card/detail labels. Vegan items appear under the vegetarian filter too. This is based on their documented base ingredients, not a nutritional certification. Vegetarian and vegan labels can depend on the product selected (especially stock and prepared ingredients). The spicy parsnip and sweet potato soup is vegan/vegetarian with **vegetable stock only**, not the chicken-stock alternative; the recipe detail explains this. Keto-friendly is deliberately conservative and does not guarantee a particular daily carbohydrate limit. Check product labels and sides; modifications are not classified as part of the original recipe.

The Korean-style **beef** rice bowl R34 now records the **one cup of dry jasmine rice actually measured** instead of an unverified 165g. Follow the rice packet's own cup-to-water directions. The shopping list represents this as a cup, not an invented gram conversion; nutrition cannot be precise until the specific measuring-cup size is known.

## Search and filtering

Use the **Main protein** and **Cuisine region** dropdowns to filter recipes. Options are provided in the HTML and refreshed from the data when JavaScript starts. The dropdowns can be combined with meal type, favourites and keyword search. Keyword search also matches specific cuisine names and ingredients. Use **Reset filters** to return to the full collection.

Recipe cards and detail pages intentionally omit conversational feedback, revision notes and source filenames. Ratings and practical ingredient/accompaniment guidance remain.


## Meal planner and shopping list

The **Plan & shop** section is a local, offline-capable first iteration. Pick a complete recipe, choose a day (or Flexible) and select 2, 4 or 6 portions. Add as many meals as required. You can also select **Add to meal plan** from a complete recipe page.

The **Shopping list** merges recognisable ingredients across selected recipes, scales quantities and groups items by food category. Check off ingredients you already have, then use **Copy list** to copy only unchecked items to your clipboard (or download a text file if copying is unavailable).

The **Smart recipe matches** panel uses simple ingredient overlap, ratings and protein variety to suggest other dishes that share fresh ingredients. It is not an AI integration.

**Limitations:** Only 11 savoury recipes currently have complete ingredient amounts. The seven older summary-only favourites are not automatically plannable. Ingredient matching and quantity scaling are heuristics, not a verified shopping database. Ranges and unquantified items are shown as approximations; optional accompaniments are not automatically included; standard supermarket pack sizes and Ocado baskets are not yet integrated. Planning and tick-boxes are saved in the current browser's localStorage, so they do **not sync between Tom's phone and yours**. The app has no backend or API key.

## Newly tested recipe

- **Three-Meat Smoky Chipotle Chilli** (R24): rated 4/5, four servings, 55 minutes. Uses beef mince, rump/sirloin and smoked bacon lardons, with kidney beans, mushrooms, chipotle and dark chocolate. Available in both Beef and Pork filters, and in the meal planner. Cheddar and sour cream are optional, separately calculated toppings. The estimated 415 kcal per serving is for the base chilli only, and varies with cuts, lardons, oil and brands.

## New ratings and draft stuffing

- **Jack Daniel's caramel apple pie** (D01): **4/5**. Original filling unchanged apart from naming the whisky used. Optional untested whisky cream is listed separately and excluded from nutrition.
- **Chai-spiced apple pie** (D02): **4.5/5**.
- **Cumberland, chipolata & beef stuffing** (S01): unrated, estimated six-serving bread-forward reconstruction, with 200g coarse dried breadcrumbs, 100g Cumberland sausage, 100g chipolata and 50g beef mince. Includes a full method, scalable ingredients and meal planner/shopping list support. The indicative nutrition is about 250 kcal per serving (excluding optional oil). The original recipe had no quantities, so adjust and confirm after cooking.

## Coriander rice

- **Coriander Rice** (S02): **5/5**, from the user-supplied photograph of *Gourmet*, April 1997. Yield is about 3 cups cooked, recorded as six half-cup side servings. Uses rinsed jasmine rice, sliced garlic, fresh coriander and olive oil. The photo was uploaded twice with identical file contents, so only one recipe was added. Metric conversions (185g dry rice and 475ml water) and nutrition are approximate. Includes meal-planner and shopping-list support.

## Grilled flank steak

- **Flank Steak with Honey, Soy & Ginger Marinade** (R25): rated **5/5**, transcribed from the user-supplied photograph. Original quantities: 3 tbsp honey, ¾ US cup salad oil, 2 tbsp red wine vinegar, 1 tsp garlic powder, ¼ US cup soy sauce, 1½ tsp ground ginger, onion powder or green onion to taste, and one flank steak. Source uses overnight marination and charcoal grilling around 5 minutes per side; handwritten gas grill note gives 500°F and around 3 minutes per side. Food safety adjustments: overnight refrigeration rather than leaving raw steak at room temperature for hours; baste only with clean reserved or thoroughly boiled used marinade. Estimated 650–800g steak and four servings were not specified in the original. No calorie/macronutrient figures are shown because much of the marinade is discarded and meat weight is unknown. Active cooking time excludes overnight marination.

## Curated recipes with original attribution

Ten source-linked recipes were added on 29 November 2026, credited to Dishoom, Sarah's Vegan Kitchen, Purple Carrot, The Tofoo Co, Kitchen Sanctuary, The Simple Veganista, Jim Lahey/Mark Bittman, Epicurious/Bon Appétit, Love and Lemons and Sophisticated Gourmet. Source links appear in recipe details and copied recipes. Entries are unrated; liked links are not automatically five-star tested dishes. Steps are paraphrased. Purple Carrot's public listing omits quantities, so its tacos remain a draft without shopping. Dishoom's dressing components came from POT GANG's Dishoom-attributed recipe. The old Mark Bittman URL was inaccessible; the official Bittman Project version was used. Baking entries have fixed yields and are not dinner-planner recipes. External nutrition totals are left uncalculated.

## Soup rotation trial (3 December 2026)

- **Creamy Chicken, Mushroom & Spinach Soup (Herb-Enhanced)** (R32): separate four-serving, 40-minute soup variation. The simpler rice-free soup tested on 3 December was rated approximately **3–3.5/5**, recorded as **3.5/5** for this entry. New herb and umami changes are **not yet tested**. Thyme and sage are added with the garlic and deeply browned mushrooms, the bay leaf with the stock, with nutmeg and lemon to finish. Tom's optional umami enhancement is 1–2 tsp white miso and, if desired, 5–10g dried porcini. The `rotationCandidate` flag puts this entry into **Regular rotation** until rated again, without upgrading the score. The separate original chicken, mushroom & wild rice soup (R04), rated **5/5**, remains untouched.

## New weeknight dishes (14 December 2026)

- **Turkey & Feta Meatballs with Lemony Orzo, Spinach & Toasted Pine Nuts (R33):** Four portions. Tried and enjoyed, with toasted pine nuts added as an improvement. The 20g pine-nut quantity is suggested, not a recorded quantity. Numeric rating pending.
- **Korean-Style Steak & Mushroom Rice Bowls (Soy-Glaze V2) (R34):** Four portions, as actually obtained when the original planned three-serving quantity of 450–525g steak, 300g mushrooms and 165g dry rice was cooked. V1 was liked but needed more soy, less ginger and a thicker glaze. V2 adds a soy-and-white-pepper marinade, separately browns mushrooms, and reduces a honey-soy glaze thickened with cornflour. **V2 is untested and unrated.** Both recipes support the meal planner and consolidated shopping list.

## Soup and saved ideas (14 December 2026)

- **Italian-Style Sausage, Cabbage & Cannellini Bean Soup (R35):** Four generous portions. Cooked and liked on 14 December 2026. Worcestershire sauce was added and is included in the ingredient list. **Unrated** because no numeric score was given. Full method and planner/shopping support included.
- **Choucroute garnie:** Saved as a future idea, not a tested recipe. Alsatian sauerkraut with sausages, smoked pork, white wine and juniper, served with potatoes.
- **Fake cassoulet:** Saved as a future idea, based on R35 rather than a traditional cassoulet. Reduce stock to around 350ml, make the beans prominent, optionally add smoked lardons and oven-finish to brown the top.

The two future ideas appear in their own section of the website, separate from the cooked and rated recipes.

## Sally's Baking additions (19 December 2026)

Two new original-source-linked recipes from **Sally McKenney at Sally's Baking**. Both are stored as standalone recipes, are **unrated**, and contain condensed/paraphrased methods with ingredient quantities preserved from the published recipe. The complete originals are linked inside their recipe details.

- **Soft Pretzel Bites (B05)**: five dozen (~60) bites, quick yeast dough, 120g bicarbonate of soda in a 2.1-litre boiling bath, short 10–15-second dips and around 15 minutes baking. Vegetarian. Fixed-yield baking recipe, not included in the dinner meal planner. [Source](https://sallysbakingaddiction.com/soft-pretzel-bites/#tasty-recipes-74980).
- **Spicy Nacho Cheese Sauce (S03)**: about two US cups (~480ml), with butter, flour, whole milk, freshly grated cheddar, hot sauce and cayenne. Fixed-yield dipping sauce, separate from the pretzel recipe and not in the dinner planner. Vegetarian only when a vegetarian-rennet cheddar is used. [Source](https://sallysbakingaddiction.com/spicy-nacho-cheese-sauce/#tasty-recipes-75460).

## What is included

- 29 main dishes and soups, two rated Thanksgiving apple pies, four side dishes (including a sauce) and five baking recipes.
- The five dishes rated exactly 1 or 2 are excluded from the shipped dataset, not merely hidden with CSS.
- The 2.5-rated chipotle beef bowls remain included with their lower rating. Change this rule if you want to exclude anything below 3.
- 17 recipes with ingredient quantities, including two pies, the estimated stuffing and coriander rice. The flank steak marinade has amounts, but no verified nutrition because most is discarded.
- Seven earlier recipes are summary-only because complete original ingredient amounts/instructions could not be verified. They are clearly marked and have no invented nutrition facts.
- Serving-size controls for complete savoury recipes (2, 4 or 6); full-sized pies are kept at their original eight-slice tin yield.
- Per-serving estimated calories, protein, carbohydrates, fat and fibre where quantities were available.
- Optional accompaniments update all five per-serving nutrition boxes immediately. The nutritional summary beneath the tick boxes also shows the combined meal and extras.
- Editable joint ratings. Rating a recipe 1 or 2 removes it from the visible collection in that browser.
- Print/copy recipes and export the current recipe data and rating overrides as JSON.

## Nutrition completion audit (20 December 2026)

**42 recipes audited.** Sixteen already had calorie, protein, carbohydrate, fat and fibre data, and eighteen further quantified recipes now have indicative values: **34 of 42** show all five nutrition fields. These estimates include the two-serving **French Dijon Chicken with Mushrooms (R37)** at approximately **475 kcal per portion**.

The other eight cannot responsibly be calculated yet because precise ingredient quantities are missing. Seven are older summary-only entries (R01 through R07); the Purple Carrot taco entry (R28) remains a quantity-incomplete draft. Their nutrition panels explicitly remain unavailable.

New figures use approximate generic composition of raw ingredients, broadly consistent with standard UK food-composition conventions (carbohydrates exclude fibre). They are NOT calculated from verified product packaging and should not be treated as precise. Each updated recipe displays the exact significant assumptions, including quantities inferred for pack sizes, rice cup size, discarded marinade, sauces and serving yield. Optional toppings are generally excluded.

**Special cases:** R25's oil marinade depends strongly on how much is discarded; R34 models one dry rice cup as 185g, which is unconfirmed; R26 includes only 45g dressing used, rather than the full separately mixed dressing; B01 reports **per slice (one-twelfth loaf)**, B05 reports **per single bite**, and S03 reports **per eighth of sauce batch**. The existing 16 nutrition entries were checked for populated numerical fields but were not re-derived or overwritten.

## Nutrition accuracy

Numbers are **rough estimates**, generated from illustrative average ingredient values rather than Ocado-specific labels. They reflect typical raw ingredient weights, assumed edible portions and the recipe's average distribution. They are not nutrition advice, diagnostic or treatment guidance. Recipe quantities are scaled for shopping/cooking; the estimated nutrition **per serving** stays the same when the batch is scaled proportionally. If more/less oil, sauces or feta are used, the actual totals change. The 2% Greek yoghurt assumption may be different from your selected brand. Spices, citrus and garnishes are often omitted from the nutrition calculation where negligible, so figures will not precisely match meal-tracking apps.

The generated `recipes.js` contains the edit-friendly data array. Use a text editor to add recipes or refine values. The original recipe method and ingredients are retained where available; some recipe notes explicitly propose variations not yet tested.

## Cooking mode and return-to-recipe (20 December 2026)

- In a recipe panel, **Keep screen awake** uses the browser's Screen Wake Lock API. The control reports whether the wake lock was actually granted. It remembers the user's preference on that browser and tries to reacquire the lock when the tab becomes visible. The lock is released when the recipe closes. Safari on iPhone supports this API, but the device or OS can refuse or revoke it, including in Low Power Mode. It does not override a manually locked phone.
- The last-opened recipe now saves its ingredient ticks, selected serving size, selected extras, and recipe-panel scroll position in browser local storage. If the browser reloads while a recipe is open, the site automatically opens that recipe again. After closing it, a **Resume recipe** shortcut remains above the filters. The URL also includes a shareable `#recipe=<ID>` fragment while a recipe is open, which loads directly into that recipe on refresh or when shared.
- Recipe data, ratings, and the meal planner are unchanged. These reading and wake preferences are local to the browser and do not sync across devices. Clearing site data or using private browsing can remove them.

## Future enhancements

Once the first version proves useful, consider adding a meal calendar, ingredient consolidation, shared sign-in for Tom, and verified nutrition data. Those would require more than a local static file to sync reliably across devices.