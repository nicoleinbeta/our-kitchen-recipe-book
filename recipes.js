const RECIPE_DATA = [
  {
    "id": "R01",
    "title": "Chicken & egg fried rice",
    "rating": 5,
    "cuisine": "Chinese-inspired",
    "type": "Main",
    "baseServings": 2,
    "minutes": 25,
    "emoji": "🍳",
    "extras": [
      "avocado",
      "vegetables"
    ],
    "ingredients": [],
    "steps": [],
    "outline": "Chicken thighs, egg, rice, garlic, spring onions, soy and sesame.",
    "nutrition": null,
    "protein": "Chicken",
    "region": "East & Southeast Asia",
    "diets": []
  },
  {
    "id": "R02",
    "title": "Rigatoni meatballs with tomato, basil & burrata",
    "rating": 4,
    "cuisine": "Italian",
    "type": "Main",
    "baseServings": 2,
    "minutes": 45,
    "emoji": "🍝",
    "extras": [
      "vegetables"
    ],
    "ingredients": [],
    "steps": [],
    "outline": "Rigatoni, meatballs, tomato, basil and burrata.",
    "nutrition": null,
    "protein": "Beef",
    "region": "Mediterranean & Southern Europe",
    "diets": []
  },
  {
    "id": "R03",
    "title": "Creamy potato, leek, bacon & apple soup",
    "rating": 4,
    "cuisine": "British-inspired",
    "type": "Soup",
    "baseServings": 4,
    "minutes": 40,
    "emoji": "🥣",
    "extras": [
      "vegetables"
    ],
    "ingredients": [],
    "steps": [],
    "outline": "Potatoes, leeks, bacon lardons, Granny Smith apple, cream and chives.",
    "nutrition": null,
    "protein": "Pork",
    "region": "Northern Europe",
    "tags": [
      "bacon"
    ],
    "diets": []
  },
  {
    "id": "R04",
    "title": "Creamy chicken, mushroom & wild rice soup",
    "rating": 5,
    "cuisine": "American-inspired",
    "type": "Soup",
    "baseServings": 4,
    "minutes": 45,
    "emoji": "🍲",
    "extras": [
      "butter",
      "vegetables"
    ],
    "ingredients": [],
    "steps": [],
    "outline": "Chicken thighs, mushrooms, wild rice, cream and stock.",
    "nutrition": null,
    "protein": "Chicken",
    "region": "North America",
    "diets": []
  },
  {
    "id": "R32",
    "title": "Creamy Chicken, Mushroom & Spinach Soup (Herb-Enhanced)",
    "rating": 3.5,
    "rotationCandidate": true,
    "cuisine": "British-inspired",
    "type": "Soup",
    "baseServings": 4,
    "minutes": 40,
    "emoji": "🍲",
    "protein": "Chicken",
    "region": "Northern Europe",
    "tags": [
      "soup",
      "keto-compatible",
      "low-carb",
      "chicken thighs",
      "mushroom",
      "spinach",
      "thyme",
      "sage",
      "bay leaf",
      "umami",
      "retest"
    ],
    "extras": [],
    "ingredients": [
      "400–500g boneless, skinless chicken thighs",
      "250g chestnut mushrooms, sliced",
      "120–150g baby spinach",
      "1 large onion, finely diced",
      "3 garlic cloves, minced",
      "750–1000ml chicken stock (start with 750ml)",
      "150–200ml double cream (start with 150ml)",
      "1 tbsp olive oil, if needed",
      "1 tsp dried thyme (or 3–4 fresh sprigs)",
      "½ tsp dried sage (or 2 fresh leaves, finely chopped)",
      "1 bay leaf",
      "1–2 tsp fresh lemon juice, to finish",
      "Optional: 1–2 tsp white miso paste, for more umami",
      "Optional: 5–10g dried porcini mushrooms, for a more intense mushroom flavour",
      "Optional: a tiny pinch of ground nutmeg",
      "Salt and freshly ground black pepper, to taste"
    ],
    "steps": [
      "Soften the onion: Heat a little oil in a large saucepan over medium heat. Cook the finely diced onion for 4–5 minutes until softened.",
      "Brown the mushrooms thoroughly: Add the sliced chestnut mushrooms. Cook for 6–8 minutes until their moisture evaporates and they develop golden-brown edges, giving the soup a deeper savoury base.",
      "Bloom the herbs: Add the garlic, thyme and sage to the browned mushrooms and onions. Cook gently for 45–60 seconds, stirring, until fragrant, without burning the garlic.",
      "Optional porcini boost: Soak dried porcini in a little hot stock for 10 minutes. Finely chop the softened mushrooms and add them to the pan; add their soaking liquid to the stock, leaving any grit behind.",
      "Poach the chicken: Add about 750ml chicken stock and the bay leaf, then the chicken thighs. Bring to a gentle simmer, partially cover and cook for 12–18 minutes until the thickest part of the chicken reaches 75°C.",
      "Shred and return: Transfer the cooked chicken to a plate and shred into bite-sized pieces with two forks. Return to the soup and remove the bay leaf and any woody thyme stems.",
      "Add cream and spinach: Stir in 150ml double cream and the spinach; simmer gently for 2–3 minutes until the spinach wilts. Avoid a hard boil.",
      "Balance and finish: If using white miso, dissolve 1 tsp in a ladle of warm broth and stir into the soup; taste before adding up to 1 tsp more. Add a tiny pinch of nutmeg if desired, black pepper and 1 tsp lemon juice. Taste before adding salt because stock and miso can be salty. Add the other teaspoon lemon or extra stock only if needed."
    ],
    "nutrition": {
      "kcal": 385,
      "protein": 26.9,
      "carbs": 6,
      "fat": 27.4,
      "fibre": 2
    },
    "nutritionNote": "Indicative estimate from typical ingredient composition, not verified product labels. Assumes 450g skinless chicken thighs, 150ml double cream, 750ml stock and no optional porcini, miso or added olive oil. Increasing the cream or chicken changes the result.",
    "recipeNote": "ROTATION / RETEST. Rating 3.5/5 reflects the simpler chicken, mushroom and spinach soup eaten 3 December 2026, BEFORE the proposed changes. To improve it, add thyme and sage when cooking the garlic and browned mushrooms, a bay leaf to the stock and lemon plus a tiny pinch of nutmeg near the end. Tom also suggested a bigger umami note: deeper mushroom browning and optional white miso (or porcini) are untested possibilities. This version is in Regular rotation for retesting; do not increase its rating until it is tasted. The separately rated 5/5 chicken, mushroom & wild rice soup (R04) is unchanged.",
    "diets": [
      "keto-friendly"
    ]
  },
  {
    "id": "R05",
    "title": "Italian sausage & green lentil soup",
    "rating": 4,
    "cuisine": "Italian",
    "type": "Soup",
    "baseServings": 4,
    "minutes": 40,
    "emoji": "🥣",
    "extras": [
      "vegetables"
    ],
    "ingredients": [],
    "steps": [],
    "outline": "Italian sausage, green lentils, mirepoix and tomatoes.",
    "nutrition": null,
    "protein": "Pork",
    "region": "Mediterranean & Southern Europe",
    "tags": [
      "sausage"
    ],
    "diets": []
  },
  {
    "id": "R06",
    "title": "Lemon, dill & thyme chicken noodle soup with courgette noodles",
    "rating": 5,
    "cuisine": "Mediterranean",
    "type": "Soup",
    "baseServings": 4,
    "minutes": 35,
    "emoji": "🍋",
    "extras": [
      "avocado",
      "yoghurt"
    ],
    "ingredients": [],
    "steps": [],
    "outline": "Chicken, lemon, dill, thyme and courgette noodles in broth.",
    "nutrition": null,
    "protein": "Chicken",
    "region": "Mediterranean & Southern Europe",
    "diets": [
      "keto-friendly"
    ]
  },
  {
    "id": "R07",
    "title": "Creamy Cumberland sausage, fennel & spinach soup",
    "rating": 5,
    "cuisine": "Italian-inspired",
    "type": "Soup",
    "baseServings": 4,
    "minutes": 35,
    "emoji": "🍲",
    "extras": [
      "vegetables"
    ],
    "ingredients": [],
    "steps": [],
    "outline": "Cumberland sausages, fennel seeds, spinach and a moderate amount of cream.",
    "nutrition": null,
    "protein": "Pork",
    "region": "Mediterranean & Southern Europe",
    "tags": [
      "sausage"
    ],
    "diets": []
  },
  {
    "id": "R11",
    "title": "Smoky beef, mushroom & courgette skillet",
    "rating": 3,
    "cuisine": "Mediterranean-inspired",
    "type": "Main",
    "baseServings": 3,
    "minutes": 30,
    "emoji": "🍳",
    "extras": [
      "feta",
      "yoghurt",
      "avocado"
    ],
    "ingredients": [
      "500 g beef mince, preferably 5% fat",
      "1 courgette, diced",
      "200 g mushrooms, sliced",
      "About 100–125 g baby spinach",
      "1 × 400 g tin chopped tomatoes",
      "2 garlic cloves, finely chopped",
      "1 tsp smoked paprika",
      "½ tsp ground cumin",
      "½ tsp dried oregano",
      "Pinch of chilli flakes, optional",
      "1 tsp olive oil, if needed",
      "Salt and plenty of black pepper",
      "Optional to serve: crumbled feta, Greek yoghurt, avocado or chopped fresh parsley"
    ],
    "steps": [
      "Heat a large frying pan over medium-high heat. Brown the beef mince, breaking it up with a spoon, until deeply coloured. Add a teaspoon of oil only if needed.",
      "Stir in the garlic, mushrooms and courgette. Cook for 5–7 minutes, allowing the mushrooms to brown and the courgette to soften.",
      "Add the tomatoes, smoked paprika, cumin, oregano, chilli flakes if using, salt and pepper. Simmer for 8–10 minutes, stirring occasionally, until the sauce has reduced and the vegetables are tender.",
      "Stir in the spinach until wilted. Taste and adjust the seasoning, adding another squeeze of lemon or a splash of vinegar if the sauce needs brightness."
    ],
    "nutrition": {
      "kcal": 327,
      "protein": 40.7,
      "carbs": 8.8,
      "fat": 12.2,
      "fibre": 4
    },
    "protein": "Beef",
    "region": "Mediterranean & Southern Europe",
    "diets": [
      "keto-friendly"
    ]
  },
  {
    "id": "R12",
    "title": "Rosemary steak with garlicky mushrooms & tenderstem broccoli",
    "rating": 3,
    "cuisine": "British",
    "type": "Main",
    "baseServings": 2,
    "minutes": 25,
    "emoji": "🥩",
    "extras": [
      "butter",
      "avocado",
      "vegetables"
    ],
    "ingredients": [
      "2 beef fillet or sirloin steaks, 150–200 g each",
      "200 g mushrooms, sliced",
      "1 pack tenderstem broccoli (about 200 g)",
      "2 garlic cloves, lightly crushed",
      "1–2 rosemary sprigs",
      "1 tbsp olive oil total",
      "Optional: 10–15 g butter for basting or serving",
      "½ tsp smoked paprika, optional",
      "Salt, black pepper and lemon juice",
      "Optional: avocado, feta or a spoonful of horseradish yoghurt alongside"
    ],
    "steps": [
      "Pat the steaks dry and season generously with salt, black pepper and smoked paprika if using. Steam or microwave the broccoli until just tender, approximately 4–6 minutes.",
      "Heat a frying pan over medium-high heat with a little olive oil. Add the steaks, garlic and rosemary. Sear to your preferred doneness, typically 2–4 minutes per side for modest steaks, depending on thickness. Add butter during the final minute if wanted, spooning it over the steaks. Rest for 5 minutes.",
      "In the same pan, cook the mushrooms with the garlic and rosemary for 5–7 minutes, scraping up the browned steak juices. Season with salt and pepper.",
      "Serve the steaks with the mushrooms and broccoli. Finish with lemon juice, pan juices and any optional toppings."
    ],
    "nutrition": {
      "kcal": 432,
      "protein": 45,
      "carbs": 6.7,
      "fat": 23.5,
      "fibre": 3.7
    },
    "protein": "Beef",
    "region": "Northern Europe",
    "diets": [
      "keto-friendly"
    ]
  },
  {
    "id": "R13",
    "title": "Mushroom, spinach & feta omelette",
    "rating": 5,
    "cuisine": "Everyday",
    "type": "Breakfast",
    "baseServings": 1,
    "minutes": 10,
    "emoji": "🍳",
    "extras": [
      "avocado",
      "feta"
    ],
    "ingredients": [
      "2 eggs",
      "About 50–75 g baby spinach",
      "Any remaining mushrooms (about 50–100 g), sliced",
      "1 tsp olive oil or a small knob of butter",
      "15–20 g feta, crumbled",
      "¼ tsp smoked paprika or a pinch of chilli flakes, optional",
      "Salt and pepper",
      "Optional: chopped parsley, spring onion or avocado to serve"
    ],
    "steps": [
      "Sauté the mushrooms in the oil or butter for 3–4 minutes, until browned. Add the smoked paprika or chilli flakes if using, then wilt in the spinach.",
      "Beat the eggs with salt and pepper. Pour into the pan and cook gently until nearly set.",
      "Scatter over the feta, fold the omelette and cook for another minute until set to your liking.",
      "Finish with black pepper and parsley or spring onion. Serve with avocado if available."
    ],
    "nutrition": {
      "kcal": 266,
      "protein": 19.3,
      "carbs": 3.5,
      "fat": 18.8,
      "fibre": 2.1
    },
    "protein": "Eggs",
    "region": "Everyday / mixed",
    "diets": [
      "vegetarian",
      "keto-friendly"
    ]
  },
  {
    "id": "R15",
    "title": "Smoky chipotle beef bowls with avocado & lime yoghurt",
    "rating": 2.5,
    "cuisine": "Mexican",
    "type": "Main",
    "baseServings": 3,
    "minutes": 25,
    "emoji": "🌶️",
    "extras": [
      "avocado",
      "feta",
      "yoghurt"
    ],
    "ingredients": [
      "400g 5% fat beef mince",
      "2 peppers, sliced",
      "1 large courgette, diced",
      "1 red onion, sliced",
      "2 garlic cloves, minced",
      "1–2 tsp chipotle paste (check heat and added sugar)",
      "1½ tsp ground cumin",
      "1 tsp smoked paprika",
      "½ tsp ground coriander",
      "½ tsp dried oregano",
      "1 tsp olive oil",
      "Juice of 1 lime",
      "Salt and pepper",
      "1 romaine lettuce, shredded (to serve)",
      "1 avocado, sliced (to serve across the bowls)",
      "Fresh coriander and sliced spring onions, optional"
    ],
    "steps": [
      "Combine cumin, paprika, coriander, oregano and chipotle in a small bowl. Mix yoghurt sauce in a second small bowl (or directly in its storage container).",
      "Heat oil in a large frying pan. Cook the mince, breaking it up, for 5–6 minutes until browned. Remove excess liquid if necessary so it can caramelise.",
      "Add onion, peppers and courgette. Cook 7–9 minutes on medium-high heat, stirring occasionally, until lightly charred and tender.",
      "Stir in garlic and spice mixture for 1 minute, then add a splash of water and the lime juice; scrape the tasty browned bits from the pan. Season to taste.",
      "Serve hot over shredded lettuce with avocado, lime yoghurt, coriander and spring onions."
    ],
    "nutrition": {
      "kcal": 393,
      "protein": 36.2,
      "carbs": 16.7,
      "fat": 18,
      "fibre": 7.7
    },
    "protein": "Beef",
    "region": "North America",
    "diets": []
  },
  {
    "id": "R16",
    "title": "Moroccan lamb meatballs in harissa tomato sauce",
    "rating": 4,
    "cuisine": "Moroccan",
    "type": "Main",
    "baseServings": 3,
    "minutes": 35,
    "emoji": "🧆",
    "extras": [
      "feta",
      "yoghurt",
      "avocado"
    ],
    "ingredients": [
      "400g lean lamb mince",
      "1 egg, beaten (start with about half if the mixture feels wet)",
      "1 tsp ground cumin",
      "1 tsp ground coriander",
      "½ tsp ground cinnamon",
      "1 garlic clove, grated",
      "½ tsp salt, plus black pepper",
      "1 tsp olive oil, only if needed",
      "1 aubergine, diced small (about 1.5cm)",
      "1 × 400g tin chopped tomatoes",
      "1–2 tsp harissa paste, to taste",
      "150g baby spinach",
      "2–3 tbsp water, if needed",
      "Chopped parsley, optional"
    ],
    "steps": [
      "Mix lamb, beaten egg (start with half), cumin, coriander, cinnamon, garlic, salt and pepper. Shape into 9 small meatballs.",
      "Heat a large deep frying pan. Brown meatballs all over for 4–5 minutes, working in batches if needed. Spoon off excess rendered fat and move meatballs to a plate.",
      "Add aubergine to the pan. Cook 5–6 minutes, stirring to pick up browned bits. Add a splash of water rather than more oil if it sticks.",
      "Add chopped tomatoes, harissa and a little water. Return meatballs; cover and simmer 12–15 minutes until cooked through (75°C internally).",
      "Stir in spinach and wilt. Taste and adjust harissa and salt. Serve with lemon yoghurt and parsley."
    ],
    "nutrition": {
      "kcal": 430,
      "protein": 34.9,
      "carbs": 11.9,
      "fat": 24.1,
      "fibre": 5.9
    },
    "protein": "Lamb",
    "region": "North Africa",
    "diets": [
      "keto-friendly"
    ]
  },
  {
    "id": "R18",
    "title": "Indian turkey keema with peppers & spinach",
    "rating": 4,
    "cuisine": "Indian",
    "type": "Main",
    "baseServings": 3,
    "minutes": 30,
    "emoji": "🍛",
    "extras": [
      "yoghurt",
      "avocado",
      "vegetables"
    ],
    "ingredients": [
      "600g lean turkey mince (ideally 5% fat)",
      "1 medium onion, finely diced",
      "2 peppers, diced",
      "100g baby spinach",
      "3 garlic cloves, minced",
      "20g fresh ginger, grated",
      "1 × 400g tin chopped tomatoes",
      "2 tsp tomato purée",
      "2 tsp garam masala",
      "2 tsp ground cumin",
      "1 tsp ground coriander",
      "½ tsp turmeric",
      "Chilli flakes or chilli powder, to taste",
      "1 tbsp olive oil",
      "150g plain Greek yoghurt, to serve (roughly 50g per portion)",
      "Juice of ½ lemon",
      "Salt, black pepper and optional fresh coriander"
    ],
    "steps": [
      "Heat the oil in a deep frying pan over medium-high heat. Add onion and peppers; cook 5 minutes until beginning to soften and colour.",
      "Add turkey mince. Break it up and cook 5–6 minutes until it loses its raw colour and starts to brown. Avoid constantly stirring so it can develop flavour.",
      "Add garlic, ginger, tomato purée, garam masala, cumin, ground coriander, turmeric and chilli. Stir for 1 minute to toast the spices.",
      "Add chopped tomatoes and a splash of water if necessary. Simmer 10–12 minutes, stirring occasionally, until thick and the turkey is cooked through (75°C in the centre).",
      "Stir in spinach to wilt, then finish with lemon juice. Season generously and serve with a spoonful of Greek yoghurt and coriander if using."
    ],
    "nutrition": {
      "kcal": 459,
      "protein": 50,
      "carbs": 19.4,
      "fat": 19.3,
      "fibre": 5.5
    },
    "protein": "Turkey",
    "region": "South Asia",
    "diets": []
  },
  {
    "id": "R19",
    "title": "Japanese ginger-soy beef with mushrooms & greens",
    "rating": 3,
    "cuisine": "Japanese-inspired",
    "type": "Main",
    "baseServings": 3,
    "minutes": 25,
    "emoji": "🥢",
    "extras": [
      "sesame",
      "avocado",
      "vegetables"
    ],
    "ingredients": [
      "500g rump or sirloin steak, sliced thinly across the grain",
      "300g mushrooms, sliced",
      "250–300g pak choi, chopped (or shredded white cabbage)",
      "2 garlic cloves, minced",
      "20g fresh ginger, grated",
      "2 tbsp reduced-salt soy sauce",
      "1 tbsp rice vinegar",
      "1 tsp sesame oil",
      "1 tbsp neutral oil, for the pan",
      "2–3 spring onions, sliced",
      "Black pepper; optional chilli flakes and sesame seeds",
      "1–2 tbsp water, as needed"
    ],
    "steps": [
      "Stir together soy sauce, rice vinegar, sesame oil, ginger, garlic and optional chilli. Toss with the sliced beef; leave for 10 minutes while preparing the vegetables.",
      "Heat a large frying pan until very hot. Add half the neutral oil, then quickly sear the beef in two batches for roughly 1–2 minutes each, depending on thickness. Remove to a plate. Do not crowd the pan.",
      "Add the remaining oil. Brown mushrooms for 4–5 minutes, then add pak choi or cabbage and stir-fry 2–3 minutes until just tender. Add a splash of water if needed.",
      "Return beef and any juices to the pan. Toss for 30–60 seconds until coated and hot. Taste before adding salt, as soy sauce is already salty.",
      "Finish with spring onions and optional sesame seeds."
    ],
    "nutrition": {
      "kcal": 403,
      "protein": 42.7,
      "carbs": 6,
      "fat": 22,
      "fibre": 2.3
    },
    "protein": "Beef",
    "region": "East & Southeast Asia",
    "diets": [
      "keto-friendly"
    ]
  },
  {
    "id": "R20",
    "title": "Miso-ginger cod with pak choi & mushrooms",
    "rating": 3,
    "cuisine": "Japanese-inspired",
    "type": "Main",
    "baseServings": 2,
    "minutes": 25,
    "emoji": "🐟",
    "extras": [
      "butter",
      "vegetables"
    ],
    "ingredients": [
      "2 cod fillets (150–180g each)",
      "2 pak choi, halved lengthways",
      "250g mushrooms, sliced",
      "1 tbsp white miso paste",
      "1 tbsp soy sauce",
      "1 tsp sesame oil",
      "1 tbsp rice vinegar",
      "1 tsp freshly grated ginger",
      "1 garlic clove, grated",
      "1 tsp neutral cooking oil",
      "2 spring onions, sliced",
      "Sesame seeds, optional"
    ],
    "steps": [
      "Preheat the oven to 200°C fan.",
      "Mix the miso, soy sauce, rice vinegar, ginger, garlic and sesame oil with 1 tbsp water to make a glaze.",
      "Toss the mushrooms and pak choi with the neutral oil and a little black pepper. Spread on a lined oven tray and roast for 8 minutes.",
      "Move the vegetables to the sides of the tray. Add the cod and spoon the miso glaze over the fillets.",
      "Roast for another 10–12 minutes, adjusting for the thickness of the cod, until the fish is opaque and flakes easily and is cooked through.",
      "Scatter with spring onions and optional sesame seeds. Spoon the tray juices over the cod."
    ],
    "nutrition": {
      "kcal": 246,
      "protein": 37.1,
      "carbs": 5.8,
      "fat": 7.4,
      "fibre": 3
    },
    "protein": "Fish",
    "region": "East & Southeast Asia",
    "diets": [
      "keto-friendly"
    ]
  },
  {
    "id": "R21",
    "title": "Vietnamese shaking beef (Bò lúc lắc)",
    "rating": 5,
    "cuisine": "Vietnamese",
    "type": "Main",
    "baseServings": 2,
    "minutes": 25,
    "emoji": "🥩",
    "extras": [
      "avocado",
      "butter",
      "vegetables"
    ],
    "ingredients": [
      "350–400g sirloin or rump steak, cut into 2–3cm cubes",
      "2 garlic cloves, finely chopped",
      "1 tbsp + 1 tsp soy sauce (replaces fish sauce)",
      "1 tsp rice vinegar",
      "½ tsp freshly ground black pepper",
      "1 tsp sesame oil",
      "1 tsp neutral cooking oil",
      "½ cucumber, sliced",
      "2 tomatoes, cut into wedges",
      "½ small red onion, thinly sliced",
      "A handful of watercress or mixed salad leaves",
      "1 lime"
    ],
    "steps": [
      "Marinate the beef: Mix soy sauce, rice vinegar, black pepper, garlic and sesame oil. Toss with the steak and leave for 10–15 minutes.",
      "Make the salad: Divide the watercress, cucumber, tomatoes and red onion between two plates. Squeeze over a little lime.",
      "Sear the beef: Heat a large frying pan until very hot, add the neutral oil and spread the beef in a single layer. Cook for 2–3 minutes, turning or shaking the pan, until nicely browned; adjust for the size of the cubes and your preferred doneness. Work in batches if necessary.",
      "Finish: Cook any marinade remaining in the pan until bubbling and reduced to a glaze. Do not use uncooked marinade as a finishing sauce. Spoon the beef over the salad.",
      "Serve: Combine remaining lime juice with freshly ground black pepper and a small pinch of salt for a simple dipping sauce."
    ],
    "nutrition": {
      "kcal": 439,
      "protein": 45.1,
      "carbs": 11.2,
      "fat": 22.3,
      "fibre": 2.4
    },
    "protein": "Beef",
    "region": "East & Southeast Asia",
    "diets": [
      "keto-friendly"
    ]
  },
  {
    "id": "R22",
    "title": "Smoky Mexican chicken, pepper & spinach soup",
    "rating": null,
    "cuisine": "Mexican",
    "type": "Soup",
    "baseServings": 4,
    "minutes": 35,
    "emoji": "🍲",
    "extras": [
      "avocado",
      "yoghurt"
    ],
    "ingredients": [
      "500–550g boneless, skinless chicken thighs",
      "1 medium onion, diced",
      "2 red peppers, diced",
      "1 medium courgette, diced",
      "100g baby spinach",
      "3 garlic cloves, crushed",
      "1 × 400g tin chopped tomatoes",
      "1–1.2 litres chicken stock",
      "1–2 tsp chipotle paste, to taste",
      "2 tsp ground cumin",
      "1½ tsp smoked paprika",
      "1 tbsp olive oil",
      "Juice of 1–2 limes, to taste",
      "Small handful fresh coriander, chopped",
      "Salt and black pepper",
      "Optional per serving: avocado, Greek yoghurt or extra lime"
    ],
    "steps": [
      "Heat olive oil in a large saucepan. Cook onion and peppers for 5–6 minutes until beginning to soften and colour.",
      "Add garlic, cumin, smoked paprika and chipotle. Stir for 45–60 seconds until fragrant.",
      "Add tomatoes, stock and whole chicken thighs. Simmer gently, covered, for 15–20 minutes or until the chicken is cooked to 75°C internally.",
      "Lift out chicken and shred with two forks. Add diced courgette to the soup and simmer 5–7 minutes until tender.",
      "Return chicken, add spinach to wilt, then finish with plenty of lime juice and coriander. Taste: if flat, add salt and lime before adding more oil."
    ],
    "nutrition": {
      "kcal": 319,
      "protein": 30.2,
      "carbs": 15.5,
      "fat": 14.5,
      "fibre": 4.6
    },
    "protein": "Chicken",
    "region": "North America",
    "diets": [
      "keto-friendly"
    ]
  },
  {
    "id": "R23",
    "title": "Greek-style baked cod with feta & roasted vegetables",
    "rating": null,
    "cuisine": "Greek",
    "type": "Main",
    "baseServings": 2,
    "minutes": 30,
    "emoji": "🐟",
    "extras": [
      "feta",
      "vegetables"
    ],
    "ingredients": [
      "2 cod fillets, 150–180g each",
      "1 red pepper, sliced",
      "1 medium courgette, in half-moons",
      "250g cherry tomatoes",
      "2 garlic cloves, thinly sliced or crushed",
      "1 tsp dried oregano",
      "Zest and juice of ½–1 lemon",
      "1 tbsp olive oil, divided",
      "100–150g feta from the fridge, divided according to preference",
      "Fresh parsley, chopped",
      "Black pepper; a little salt if needed (feta is salty)"
    ],
    "steps": [
      "Preheat oven to 200°C fan. Toss pepper, courgette and garlic on a lined baking tray with about 2 tsp olive oil, oregano and black pepper. Roast 12–15 minutes.",
      "Add cherry tomatoes and move vegetables to make room for cod. Season cod with lemon zest, a little lemon juice, black pepper and remaining olive oil.",
      "Bake for 10–14 minutes more, depending on fillet thickness, until the cod is cooked through and flakes easily.",
      "Crumble feta over the hot vegetables and fish, return to the oven for 2 minutes to soften, then finish with parsley and extra lemon juice."
    ],
    "nutrition": {
      "kcal": 439,
      "protein": 41.9,
      "carbs": 15.4,
      "fat": 22.1,
      "fibre": 4.3
    },
    "protein": "Fish",
    "region": "Mediterranean & Southern Europe",
    "diets": [
      "keto-friendly"
    ]
  },
  {
    "id": "R24",
    "title": "Three-Meat Smoky Chipotle Chilli",
    "rating": 4,
    "cuisine": "Tex-Mex",
    "type": "Main",
    "baseServings": 4,
    "minutes": 55,
    "emoji": "🌶️",
    "protein": "Beef",
    "proteins": [
      "Beef",
      "Pork"
    ],
    "region": "North America",
    "tags": [
      "chilli",
      "kidney beans",
      "bacon",
      "smoked lardons",
      "pork"
    ],
    "extras": [
      "cheddar",
      "sourcream"
    ],
    "ingredients": [
      "350 g lean beef mince (ideally 5% fat)",
      "200 g rump or sirloin steak, cut into 1.5–2 cm cubes",
      "75–100 g smoked bacon lardons",
      "1 large onion, finely diced",
      "200 g mushrooms, finely chopped",
      "3 garlic cloves, minced",
      "1 × 400 g tin red kidney beans, drained and rinsed",
      "1 × 400 g tin chopped tomatoes",
      "2 tbsp tomato purée",
      "100–150 ml beef stock (start with 100 ml)",
      "Optional: Up to 1 tbsp olive oil, only if needed",
      "1–2 tsp chipotle paste, to taste",
      "10 g dark chocolate (70% cocoa or higher)",
      "Juice of ½ lime, or 1 tsp red wine vinegar",
      "Salt and freshly ground black pepper",
      "2 tsp ground cumin",
      "2 tsp smoked paprika",
      "1 tsp dried oregano",
      "½ tsp ground coriander",
      "¼ tsp ground cinnamon",
      "Optional to serve: About 100 g mature cheddar, grated (roughly 25 g per person)",
      "Optional to serve: About 120 g sour cream (roughly 30 g per person)",
      "Optional to serve: Fresh coriander, chopped",
      "Optional to serve: Lime wedges",
      "Optional to serve: Jalapeños, optional"
    ],
    "steps": [
      "Prepare everything (10–15 minutes). Dice the onion, finely chop the mushrooms and garlic, and cut the steak into 1.5–2 cm cubes. Drain and rinse the kidney beans. Mix the dried spices together in a small bowl.",
      "Render the lardons (4–5 minutes). Heat a large, heavy-based frying pan or casserole over medium-high heat. Add the lardons and cook until golden and some fat has rendered. Lift out with a slotted spoon, leaving about 1 tablespoon of fat in the pan. If there is more, pour off the excess.",
      "Sear the steak (1–2 minutes). Raise the heat. Pat the steak cubes dry, season lightly with pepper, and sear quickly in the hot pan until browned on the outside. Work in two batches if necessary so they brown rather than steam. Transfer to a plate; they will finish cooking later. Do not simmer them with the mince from the start.",
      "Brown the mince (5–6 minutes). Add the beef mince to the same pan. Spread it out and leave it undisturbed for a minute or two to develop a crust, then break it up and cook until browned throughout. Transfer it to the plate with the lardons. Add a little olive oil only if the pan is dry.",
      "Cook the vegetables (6–8 minutes). Add the onion and mushrooms to the pan. Cook over medium-high heat until the onion softens and the mushrooms have lost their moisture and begun to brown. Add the garlic for the final minute.",
      "Toast the flavourings (1–2 minutes). Stir in the tomato purée, chipotle paste, cumin, smoked paprika, oregano, ground coriander and cinnamon. Cook, stirring, until fragrant and the tomato purée darkens slightly. Start with 1 tsp chipotle and increase later if needed.",
      "Build the chilli (15 minutes). Return the browned mince and lardons to the pan. Add the chopped tomatoes and 100 ml beef stock, scraping up the browned bits. Bring to a gentle simmer, then cook partially covered for about 15 minutes. Stir occasionally. Add a little more stock only if it gets too thick.",
      "Add the beans (5 minutes). Stir in the drained kidney beans and simmer uncovered for 5 minutes so they heat through and the sauce reduces. The chilli should be thick enough to eat from a bowl without rice.",
      "Finish the steak (5–8 minutes). Stir the steak cubes and any accumulated juices into the chilli. Simmer gently until the steak is cooked to your liking and heated through. Avoid a hard boil or prolonged simmer, which can toughen this quick-cooking cut. For food safety, ensure the mince is fully cooked and the steak is cooked to a temperature appropriate for the diners.",
      "Balance and serve (2 minutes). Turn the heat low and stir in the dark chocolate until melted. Add lime juice (or red wine vinegar). Taste and adjust salt, pepper and chipotle. Remember the lardons, stock and cheddar already add salt. Serve in warm bowls with grated mature cheddar, sour cream, coriander and extra lime wedges. Add jalapeños if you want more heat."
    ],
    "nutrition": {
      "kcal": 415,
      "protein": 41.8,
      "carbs": 20.4,
      "fat": 15.2,
      "fibre": 8.9
    },
    "diets": []
  },
  {
    "id": "R25",
    "title": "Flank Steak with Honey, Soy & Ginger Marinade",
    "rating": 5,
    "cuisine": "American grill",
    "type": "Main",
    "baseServings": 4,
    "minutes": 20,
    "emoji": "🥩",
    "protein": "Beef",
    "region": "North America",
    "tags": [
      "flank steak",
      "grilled beef",
      "soy",
      "honey",
      "ginger",
      "marinade",
      "barbecue"
    ],
    "extras": [],
    "ingredients": [
      "1 flank steak (about 650–800g suggested for 4 servings; original size unspecified)",
      "45ml honey (3 tbsp)",
      "180ml neutral salad oil (¾ US cup)",
      "30ml red wine vinegar (2 tbsp)",
      "1 tsp garlic powder",
      "60ml soy sauce (¼ US cup)",
      "1.5 tsp ground ginger",
      "Optional: Onion powder or finely chopped spring onion, to taste"
    ],
    "steps": [
      "Mix the honey, salad oil, red wine vinegar, garlic powder, soy sauce, ground ginger and your choice of onion powder or spring onion thoroughly to make the marinade.",
      "Reserve a small portion of the marinade in a clean container if you want to baste the steak while cooking. Place the flank steak in a shallow non-reactive dish or food-safe bag with the remaining marinade, turning to coat fully. Cover and refrigerate overnight, turning occasionally.",
      "Remove the steak from the fridge shortly before grilling and let excess marinade drip off. Do not leave raw meat marinating at room temperature for hours, even though the original printed recipe suggests this.",
      "For the original charcoal method, grill over glowing coals for approximately 5 minutes per side for medium-rare, depending on thickness and heat. Alternatively, the handwritten gas-grill note says 500°F (about 260°C) for approximately 3 minutes per side. Adjust by thickness and check doneness with a food thermometer.",
      "Baste only with marinade that was reserved before it touched raw meat; otherwise boil used marinade thoroughly before using it as a sauce. Watch for flare-ups from the oil and honey.",
      "Rest the steak for 5–10 minutes, then cut into thin slices on the diagonal, against the grain."
    ],
    "nutrition": {
      "kcal": 380,
      "protein": 38.4,
      "carbs": 4.8,
      "fat": 22.9,
      "fibre": 0
    },
    "nutritionNote": "Indicative estimate from typical ingredient composition, not verified product labels. Very rough marinade scenario only: assumes a 725g steak and about 25ml of the marinade oil, 15ml honey and 15ml soy retained across the batch after discarding the rest. Actual intake may vary substantially.",
    "recipeNote": "Source: user-supplied photograph of 'Flank Steak'. The original typed recipe uses overnight marination, charcoal grilling around 5 minutes per side, and thin diagonal slicing. Handwritten gas-grill alternative: 500°F (260°C), around 3 minutes per side. The original suggests leaving the meat in marinade at room temperature for most of the day; this has been changed to refrigerated marination for food safety. The suggested 650–800g weight and four-serving yield are estimates, not stated in the original. Active time excludes overnight marination.",
    "diets": []
  },
  {
    "id": "S01",
    "title": "Cumberland, chipolata & beef stuffing",
    "rating": null,
    "cuisine": "British-style",
    "type": "Side",
    "baseServings": 6,
    "minutes": 60,
    "emoji": "🍞",
    "protein": "Pork",
    "proteins": [
      "Pork",
      "Beef"
    ],
    "region": "Northern Europe",
    "tags": [
      "stuffing",
      "Cumberland sausage",
      "chipolata",
      "breadcrumbs",
      "beef mince",
      "Thanksgiving"
    ],
    "draft": false,
    "plannerReady": true,
    "extras": [],
    "ingredients": [
      "200g coarse dried breadcrumbs made from thick-cut white bread",
      "100g Cumberland sausage meat, casings removed",
      "100g chipolata sausage meat, casings removed",
      "50g lean beef mince",
      "1 medium onion, finely diced",
      "1 medium carrot, finely diced",
      "2 celery sticks, finely diced",
      "2 garlic cloves, finely minced",
      "1 tsp finely chopped fresh rosemary",
      "2 tsp fresh thyme leaves",
      "250–350ml chicken stock, added gradually",
      "Optional: 1 tbsp olive oil, only if the pan is dry",
      "Salt and black pepper, to taste"
    ],
    "steps": [
      "Prepare 200g coarse dried breadcrumbs from thick-cut white bread. Air-dry bread for a few days, or spread torn bread on a tray and dry at 110°C fan for 20–30 minutes until crisp but not browned. Cool, then pulse to coarse crumbs rather than powder. Weigh 200g dried crumbs. Do not use mouldy bread.",
      "Preheat the oven to 180°C fan. Remove the sausage casings. Brown both sausage meats and the beef mince together in a large frying pan for 8–10 minutes, breaking them into small pieces until cooked through. Transfer to a bowl, leaving a little fat in the pan.",
      "Fry the onion, carrot and celery in the same pan for 8–10 minutes until soft and lightly golden. Add a splash of olive oil only if needed. Add garlic, rosemary and thyme for the final minute.",
      "Return the cooked meat to the softened vegetables and fry together for 1–2 minutes.",
      "Fold in the coarse breadcrumbs. Add 250ml hot chicken stock, stir thoroughly and rest 2 minutes for the bread to absorb it. Add up to another 100ml stock gradually until the mixture is soft and very moist, with distinct bits of meat and vegetables, but not swimming in liquid. Season carefully, allowing for the saltiness of the sausages and stock.",
      "Spoon into a lightly greased medium baking dish without pressing down. Cover loosely with foil and bake for 15 minutes, then uncover for 5–10 minutes to give a lightly crisp surface while keeping the interior soft. Serve piping hot."
    ],
    "nutrition": {
      "kcal": 250,
      "protein": 11.5,
      "carbs": 28,
      "fat": 9.5,
      "fibre": 2.5
    },
    "estimated": true,
    "recipeNote": "Reconstructed from the Thanksgiving version and scaled to six side servings. Quantities are estimates for a soft, bread-forward stuffing with small pieces of meat; adjust the stock by feel, and refine after cooking.",
    "diets": []
  },
  {
    "id": "S02",
    "title": "Coriander Rice",
    "rating": 5,
    "cuisine": "American-style herb rice",
    "type": "Side",
    "baseServings": 6,
    "minutes": 25,
    "emoji": "🍚",
    "protein": "No main protein",
    "region": "North America",
    "tags": [
      "coriander",
      "rice",
      "jasmine rice",
      "garlic",
      "herbs",
      "vegetarian"
    ],
    "extras": [],
    "ingredients": [
      "475ml water (2 US cups)",
      "1 tsp salt",
      "1 tsp olive oil",
      "2 garlic cloves, thinly sliced",
      "185g dry long-grain rice (about 1 US cup; rinsed jasmine rice used)",
      "1 small bunch fresh coriander (use ⅓ cup chopped leaves)",
      "Black pepper, to taste"
    ],
    "steps": [
      "Put the water, salt, olive oil and thinly sliced garlic in a saucepan with a tight-fitting lid. Bring to the boil.",
      "Stir in the rinsed rice, cover and cook over a low heat until the water has been absorbed and the rice is tender, about 20 minutes. The original recipe notes that a Le Creuset pan can take only 10–12 minutes; check the rice and follow your pan's behaviour.",
      "Fluff the rice with a fork, fold through the chopped fresh coriander and season with extra salt and black pepper to taste."
    ],
    "nutrition": {
      "kcal": 121,
      "protein": 2.3,
      "carbs": 24.1,
      "fat": 0.9,
      "fibre": 0.6
    },
    "recipeNote": "Source: Gourmet, April 1997 (user-supplied photograph). Original yield: about 3 US cups of cooked rice, here divided into six half-cup side servings. US cup conversions and nutrition are approximate. The source uses 1 cup of long-grain rice and ⅓ cup chopped coriander.",
    "diets": [
      "vegan",
      "vegetarian"
    ]
  },
  {
    "id": "D01",
    "title": "Jack Daniel's caramel apple pie",
    "rating": 4,
    "cuisine": "Dessert",
    "type": "Dessert",
    "baseServings": 8,
    "minutes": 85,
    "emoji": "🥧",
    "extras": [],
    "ingredients": [
      "** about 1.5kg apples",
      "2 sheets ready-rolled shortcrust pastry",
      "150g caster sugar",
      "60g unsalted butter",
      "120ml double cream",
      "2–3 tbsp Jack Daniel's Tennessee whiskey",
      "30g cornflour",
      "1 tbsp lemon juice",
      "1 tsp cinnamon",
      "pinch of salt",
      "1 beaten egg for pastry wash (shared with second pie)."
    ],
    "steps": [
      "Caramel: Gently melt the sugar in a heavy saucepan until deep amber, carefully whisk in butter, then cream. It will bubble vigorously. Once smooth and slightly cooled, stir in Jack Daniel's and salt. Hot caramel can burn, so keep hands clear and add the cream gradually.",
      "Toss sliced apples with cinnamon, cornflour and lemon, then fold in the cooled caramel.",
      "Line a 23cm pie tin with one pastry sheet, add the filling and make a lattice with the second. Brush exposed pastry with egg.",
      "Bake on a preheated baking tray at 190°C fan for about 50–65 minutes, shielding the edges with foil if browning too quickly, until the filling is actively bubbling and pastry is golden. Cool for at least 3 hours for clean slices."
    ],
    "fixedYield": true,
    "nutrition": {
      "kcal": 635,
      "protein": 6.2,
      "carbs": 76.1,
      "fat": 32.2,
      "fibre": 5.5
    },
    "protein": "No main protein",
    "region": "North America",
    "servingSuggestion": "For a stronger whisky flavour, optionally serve with whisky cream: lightly whip 150ml cold double cream with 1–2 tsp Jack Daniel's and 1 tsp icing sugar until soft peaks form. Serve separately. This is an optional, untested variation and is not included in the pie's nutritional estimate.",
    "diets": [
      "vegetarian"
    ]
  },
  {
    "id": "D02",
    "title": "Chai-spiced apple pie with crumble topping",
    "rating": 4.5,
    "cuisine": "Dessert",
    "type": "Dessert",
    "baseServings": 8,
    "minutes": 85,
    "emoji": "🥧",
    "extras": [],
    "ingredients": [
      "** about 1.5kg apples",
      "1 sheet ready-rolled shortcrust pastry",
      "110g light brown sugar",
      "30g cornflour",
      "1 tbsp lemon juice",
      "1 tsp cinnamon",
      "½ tsp ground ginger",
      "½ tsp ground cardamom",
      "¼ tsp nutmeg",
      "tiny pinch cloves",
      "optional 1 tsp vanilla.",
      "Crumble: ** 100g plain flour, 75g cold unsalted butter, 70g light brown sugar and optional 50g chopped pecans."
    ],
    "steps": [
      "Toss sliced apples with brown sugar, cornflour, lemon juice and chai spices.",
      "Line a 23cm pie tin with pastry and fill with apples.",
      "Rub flour, cold butter and brown sugar together until crumbly; add pecans if using. Scatter over the fruit.",
      "Bake on a preheated baking tray at 190°C fan for about 50–65 minutes, until bubbling and golden. Cover loosely with foil if the crumble colours too fast. Cool at least 3 hours."
    ],
    "fixedYield": true,
    "nutrition": {
      "kcal": 464,
      "protein": 4.3,
      "carbs": 72.2,
      "fat": 17.2,
      "fibre": 5.1
    },
    "protein": "No main protein",
    "region": "North America",
    "diets": [
      "vegetarian"
    ]
  },
  {
    "id": "R33",
    "title": "Turkey & Feta Meatballs with Lemony Orzo, Spinach & Toasted Pine Nuts",
    "rating": null,
    "cuisine": "Greek-inspired",
    "type": "Main",
    "baseServings": 4,
    "minutes": 40,
    "emoji": "🍋",
    "protein": "Turkey",
    "region": "Mediterranean & Southern Europe",
    "tags": [
      "turkey",
      "meatballs",
      "feta",
      "lemon",
      "orzo",
      "spinach",
      "pine nuts",
      "tried and liked"
    ],
    "extras": [],
    "ingredients": [
      "500g lean turkey mince (ideally 2–5% fat)",
      "100g feta, crumbled",
      "3 garlic cloves, crushed",
      "1½ tsp dried oregano",
      "1 large lemon (zest for meatballs, juice for orzo)",
      "2 tsp olive oil",
      "165g dry orzo",
      "165g baby spinach",
      "500ml chicken stock (start with 400ml)",
      "15g butter",
      "130g plain Greek yoghurt",
      "20g pine nuts, toasted (suggested quantity)",
      "Optional: 1 tbsp fresh parsley, chopped",
      "Freshly ground black pepper and salt, to taste"
    ],
    "steps": [
      "Toast the pine nuts in a dry frying pan over medium-low heat for 2–4 minutes, tossing frequently until lightly golden and fragrant. Tip them out immediately to cool.",
      "Mix turkey mince, feta, crushed garlic, oregano, the finely grated lemon zest and black pepper gently. Shape into 12–16 small meatballs.",
      "Heat 2 tsp olive oil in a frying pan and brown the meatballs over medium heat for 6–8 minutes, turning carefully. Continue for around 6–8 minutes until cooked through and the centres reach 75°C. Remove to a plate.",
      "Bring 400ml chicken stock to a simmer. Add the orzo and cook for roughly 8–11 minutes, stirring frequently and adding remaining stock or water as needed to keep it creamy rather than dry.",
      "Stir baby spinach and butter into the orzo and cook 1–2 minutes until wilted. Turn off the heat, add half the lemon juice, taste, and add more lemon, salt or pepper if needed.",
      "Divide the lemon orzo between four bowls. Top each with 3–4 meatballs, a spoonful of Greek yoghurt and some toasted pine nuts. Finish with parsley if using."
    ],
    "nutrition": {
      "kcal": 535,
      "protein": 40.7,
      "carbs": 35,
      "fat": 23.9,
      "fibre": 2.8
    },
    "nutritionNote": "Indicative estimate from typical ingredient composition, not verified product labels. Assumes 500g 5%-fat turkey mince, 20g toasted pine nuts across four portions, 130g plain Greek yoghurt (approximately 2% fat), all 165g dry orzo, feta, olive oil and butter. The pine-nut amount is a suggestion, not measured when eaten.",
    "recipeNote": "Nicole and Tom tried and enjoyed the meatball-and-orzo dinner and added toasted pine nuts, which they felt improved it. The 20g pine nut quantity is a suggested amount, as the actual amount they added is unknown. Four servings, with leftovers. No numerical rating agreed yet.",
    "diets": []
  },
  {
    "id": "R34",
    "title": "Korean-Style Steak & Mushroom Rice Bowls (Soy-Glaze V2)",
    "rating": null,
    "cuisine": "Korean-inspired",
    "type": "Main",
    "baseServings": 4,
    "minutes": 65,
    "timeLabel": "35 min cooking + 30–60 min marinating",
    "emoji": "🥩",
    "protein": "Beef",
    "region": "East & Southeast Asia",
    "tags": [
      "beef",
      "rice",
      "mushrooms",
      "soy",
      "ginger",
      "white pepper",
      "honey glaze",
      "pickled cucumber",
      "retest"
    ],
    "extras": [],
    "ingredients": [
      "450–525g rump steak, trimmed and sliced against the grain",
      "300g chestnut mushrooms, sliced",
      "1 cup dry jasmine rice (use your packet's cup measure and water ratio)",
      "3 spring onions, whites and greens separated",
      "3 garlic cloves, finely grated (1 for marinade, 2 for mushrooms)",
      "8g fresh ginger, finely grated",
      "1½ tsp neutral cooking oil",
      "30ml soy sauce (2 tbsp, marinade)",
      "5ml rice vinegar (1 tsp, marinade)",
      "5ml toasted sesame oil (1 tsp, marinade)",
      "0.5g white pepper",
      "30ml soy sauce (2 tbsp, glaze)",
      "15ml honey (1 tbsp, glaze)",
      "5ml rice vinegar (1 tsp, glaze)",
      "3g cornflour (approximately 1 tsp, glaze)",
      "15ml water, cold (for cornflour slurry)",
      "Optional: ½ tsp dark soy sauce, for glaze colour",
      "1 medium-to-large cucumber, thinly sliced",
      "30ml rice vinegar (2 tbsp, quick pickle)",
      "5ml honey (1 tsp, quick pickle)",
      "Pinch of salt, for cucumber",
      "Optional: 1 tsp sesame seeds to finish"
    ],
    "steps": [
      "Marinate the beef: Combine 2 tbsp soy sauce, 1 tsp rice vinegar, 1 tsp sesame oil, 1 grated garlic clove, approximately 2g ginger and ¼ tsp white pepper. Toss with steak, cover and refrigerate for 30–60 minutes. Drain and pat dry before searing; discard the used marinade.",
      "Quick-pickle the cucumber with 2 tbsp rice vinegar, 1 tsp honey and a pinch of salt. Set aside, stirring occasionally.",
      "Rinse one cup of dry jasmine rice, using the same cup measure as the cooking instructions on your packet. Add the recommended water quantity for one cup, cook according to the packet and rest covered for 5 minutes before fluffing.",
      "Brown the mushrooms separately: Heat about ½ tsp neutral oil over medium-high heat and fry the sliced mushrooms for 6–8 minutes until their moisture evaporates and edges turn golden. Stir in spring onion whites, remaining 2 garlic cloves and roughly 6g ginger for the final 30–45 seconds. Transfer to a plate.",
      "Sear the drained beef in a hot pan with the remaining 1 tsp neutral oil, working in batches. Thin strips generally need about 1–2 minutes per side. Remove before making the glaze so the beef doesn't overcook.",
      "Create the glaze in the empty pan: Bubble 2 tbsp soy sauce, 1 tbsp honey and 1 tsp rice vinegar (plus optional dark soy) for 1–2 minutes. Mix the cornflour with 1 tbsp cold water and gradually stir in; simmer briefly until shiny and coating the spoon. Add a little water only if too thick.",
      "Return beef and mushrooms to the thickened glaze and toss for about 30 seconds. Divide the rice, glazed beef and mushrooms into FOUR bowls. Add the pickled cucumber, spring onion greens and optional sesame seeds."
    ],
    "nutrition": {
      "kcal": 455,
      "protein": 33.3,
      "carbs": 47.5,
      "fat": 14.1,
      "fibre": 2.1
    },
    "nutritionNote": "Indicative estimate from typical ingredient composition, not verified product labels. Assumes one measuring cup of uncooked jasmine rice weighs about 185g, 487g trimmed rump steak, 300g cucumber and all glaze consumed. The actual cup size and rice weight are unknown, and the glaze revision is untested.",
    "recipeNote": "The original Korean steak & mushroom rice bowls were enjoyed by Nicole and Tom. They originally planned three portions, but in practice the cooked batch made FOUR portions from 450–525g steak, 300g mushrooms and one cup of dry jasmine rice (cup volume and gram weight not recorded). The original sauce was too watery, ginger-heavy and lacking soy flavour. This proposed V2 keeps the tested base quantities and adds a 30–60 minute soy marinade with white pepper, reduces ginger to 8g total, browns the mushrooms independently and uses a separate reduced honey-soy cornflour glaze for a sweeter, shinier coating. V2 remains untested and unrated.",
    "diets": []
  },
  {
    "id": "R35",
    "title": "Italian-Style Sausage, Cabbage & Cannellini Bean Soup",
    "rating": null,
    "cuisine": "Italian-inspired",
    "type": "Soup",
    "baseServings": 4,
    "minutes": 45,
    "emoji": "🥣",
    "protein": "Pork",
    "region": "Mediterranean & Southern Europe",
    "tags": [
      "sausage",
      "Cumberland",
      "white cabbage",
      "cannellini beans",
      "Worcestershire sauce",
      "tomato",
      "tried and liked"
    ],
    "diets": [],
    "extras": [],
    "ingredients": [
      "6 Cumberland pork sausages (roughly 400–450g total)",
      "400–600g white cabbage (about half a head), finely shredded",
      "1 large onion, diced",
      "2 medium carrots, diced",
      "4 garlic cloves, minced",
      "1 × 400g tin cannellini beans, drained and rinsed",
      "1 × 400g tin chopped tomatoes",
      "15g tomato purée (1 tbsp)",
      "750ml chicken stock",
      "1 tsp fennel seeds",
      "1 tsp smoked paprika",
      "1 tsp dried thyme",
      "1 tsp Worcestershire sauce",
      "Optional: 1 tsp olive oil, only if needed",
      "Optional: 1 tsp fresh lemon juice, to finish",
      "Salt and black pepper, to taste"
    ],
    "steps": [
      "Brown the sausages: Heat a large deep saucepan over medium-high heat. Brown all six Cumberland sausages for about 6–8 minutes, turning until well coloured. Remove and slice into thick rounds; they will finish cooking in the soup.",
      "Build the vegetable base: Cook diced onion and carrots in the sausage fat for 3–4 minutes. Add about half the shredded white cabbage and fry a further 5–6 minutes until the edges become golden. Use olive oil only if the pan is dry.",
      "Bloom the aromatics: Add minced garlic, fennel seeds, smoked paprika, dried thyme and tomato purée. Stir over medium heat for one minute to bring out their flavour.",
      "Simmer: Return the sausage slices with the remaining cabbage, drained cannellini beans, chopped tomatoes and 750ml chicken stock. Bring to a gentle simmer, partially cover and cook for 15–20 minutes until cabbage is tender and sausage centres are cooked to 75°C.",
      "Finish and season: Stir in 1 tsp Worcestershire sauce, as used when the dish was made. Add freshly ground black pepper, check for salt and, if desired, a teaspoon of lemon juice to lift the flavour. Divide between four bowls."
    ],
    "nutrition": {
      "kcal": 445,
      "protein": 23.5,
      "carbs": 31,
      "fat": 23.3,
      "fibre": 9.7
    },
    "nutritionNote": "Indicative estimate from typical ingredient composition, not verified product labels. Assumes 425g Cumberland sausages (about 260 kcal/100g), 500g cabbage, a 400g tin of cannellini beans yielding approximately 240g drained, plus the sauce and stock. No optional extra oil; sausage brands vary.",
    "recipeNote": "Nicole and Tom cooked and liked this on 14 December 2026, adding Worcestershire sauce, which is now included in the recipe. No numeric rating was provided. Choucroute garnie now has its own unrated full recipe; Fake cassoulet remains a future idea."
  },
  {
    "id": "R36",
    "title": "Alsatian Choucroute Garnie",
    "rating": 4.5,
    "cuisine": "French / Alsatian",
    "type": "Main",
    "baseServings": 4,
    "minutes": 65,
    "emoji": "🥬",
    "protein": "Pork",
    "region": "Western Europe",
    "tags": [
      "sauerkraut",
      "sausage",
      "gammon",
      "bacon",
      "Riesling",
      "juniper",
      "caraway"
    ],
    "diets": [],
    "extras": [],
    "ingredients": [
      "500g sauerkraut",
      "100g smoked bacon lardons",
      "150g gammon steak or smoked pork loin",
      "2 garlic and pork sausages",
      "2 frankfurters",
      "250g baby potatoes, halved if large",
      "1 small onion, thinly sliced",
      "2 garlic cloves, minced",
      "150ml dry Riesling",
      "150–200ml chicken stock",
      "5 juniper berries, lightly crushed",
      "1 bay leaf",
      "½ tsp caraway seeds",
      "10g butter",
      "Black pepper, to taste",
      "Dijon mustard, to serve"
    ],
    "steps": [
      "Drain and taste the sauerkraut. If particularly sour or salty, rinse briefly under cold water and gently squeeze out the excess liquid.",
      "Melt the butter in a casserole dish over medium heat. Brown the garlic and pork sausages for 5 minutes, turning regularly. Remove and set aside.",
      "Fry the smoked bacon lardons for 3–4 minutes. Add the onion and cook for another 5 minutes until softened. Add garlic, juniper, caraway and bay leaf; cook for one minute.",
      "Pour in the Riesling and scrape up the browned bits. Stir in the sauerkraut, 150–200ml chicken stock and black pepper.",
      "Nestle the browned garlic and pork sausages in the sauerkraut, cover and simmer gently for 20 minutes. Meanwhile, boil the baby potatoes separately in lightly salted water for around 12–15 minutes, or until just tender when pierced with a knife. Drain them well. Do not add them raw to the sauerkraut, as its acidity can prevent them softening properly.",
      "Add the parboiled potatoes and raw gammon steak to the casserole, nestling them into the sauerkraut and cooking liquid. Cover and simmer gently for another 15–20 minutes, adding the frankfurters for the final 8–10 minutes (or following their packet instructions). If using already-cooked pork loin, add it towards the end to reheat. Add a splash more stock if needed. Check that the potatoes are completely tender, the raw pork is cooked through and the sausages are piping hot throughout.",
      "If the sauerkraut is too wet, remove the lid towards the end to reduce the liquid. Taste before adding any salt, as the cured meats are already salty. Remove the bay leaf and serve the sauerkraut, potatoes and meats together with Dijon mustard."
    ],
    "nutrition": {
      "kcal": 430,
      "protein": 23.9,
      "carbs": 19.1,
      "fat": 25.5,
      "fibre": 5.3
    },
    "nutritionNote": "Indicative estimate from typical ingredient composition, not verified product labels. Assumes two garlic sausages total 200g, two frankfurters total 100g, 175ml stock, 25g Dijon mustard in the batch and ordinary pork products. Meats and brands make this especially variable.",
    "servingSuggestion": "This batch makes 3–4 portions. Slice the sausages and gammon to divide them between plates. Boil the potatoes first, then finish them in the casserole so they absorb the Riesling, smoked bacon and juniper flavours.",
    "recipeNote": "Nicole and Tom found that the original quantities made three generous portions or four moderate portions, rather than the two originally expected. The recipe is set to four servings for the portion-size calculator; the original cooked quantities are unchanged. Garlic and pork sausages replace traditional smoked Alsatian sausage; gammon or smoked pork loin both work. On the first cook, raw potatoes did not soften sufficiently in the sauerkraut. The revised method parboils them separately before finishing in the casserole. Rated 4.5/5 by Nicole and Tom."
  },
  {
    "id": "R37",
    "title": "French Dijon Chicken with Mushrooms",
    "rating": null,
    "cuisine": "French-inspired",
    "type": "Main",
    "baseServings": 2,
    "minutes": 35,
    "emoji": "🍗",
    "protein": "Chicken",
    "region": "Western Europe",
    "tags": [
      "chicken thighs",
      "mushroom",
      "Dijon",
      "mustard",
      "Riesling",
      "thyme",
      "broccoli",
      "cream",
      "low-carb"
    ],
    "diets": [
      "keto-friendly"
    ],
    "extras": [],
    "ingredients": [
      "300g boneless, skinless chicken thighs",
      "150g chestnut mushrooms, sliced",
      "1 small onion, finely diced",
      "2 garlic cloves, minced",
      "75ml dry Riesling",
      "75ml chicken stock",
      "50ml double cream",
      "1 tbsp Dijon mustard",
      "1½ tsp wholegrain mustard",
      "3 sprigs fresh thyme",
      "150g tenderstem broccoli",
      "15g butter",
      "Salt and black pepper, to taste"
    ],
    "steps": [
      "Pat the chicken thighs dry and season with salt and pepper. Heat half the butter in a frying pan over medium-high heat. Sear the chicken for 3–4 minutes on each side until golden. Remove and set aside.",
      "Add the remaining butter and sliced mushrooms. Fry over medium-high heat for 4–5 minutes until nicely browned.",
      "Reduce the heat to medium. Stir in the onion and thyme and cook for 3–4 minutes. Add the garlic and cook for another minute.",
      "Pour in the Riesling, scraping up the browned bits. Reduce the wine by approximately half before adding the chicken stock.",
      "Stir in both mustards and the double cream. Return the chicken and its accumulated juices to the pan.",
      "Simmer gently, uncovered, for 8–12 minutes, turning the chicken occasionally, until fully cooked through and the sauce coats the back of a spoon.",
      "Steam the tenderstem broccoli for 4–5 minutes until tender but still slightly crisp.",
      "Remove the thyme stalks, taste the sauce and adjust with extra Dijon if sharper flavour is wanted, or a splash of stock if too thick. Serve the chicken and mushrooms with the sauce spooned over and broccoli alongside."
    ],
    "nutrition": {
      "kcal": 475,
      "protein": 34.3,
      "carbs": 9.4,
      "fat": 31.2,
      "fibre": 4.1
    },
    "nutritionNote": "Indicative estimate from typical ingredient composition, not verified product labels. Assumes 300g raw boneless skinless chicken thighs, 150g mushrooms, 50ml double cream, 15g butter, both mustards, 75ml Riesling (with some alcohol reduced away) and 150g tenderstem broccoli. Includes all sauce shared between two portions.",
    "recipeNote": "Brown the chicken and mushrooms well and reduce the wine before adding cream for a deeper, more savoury sauce. Two servings; not yet rated."
  }
];
