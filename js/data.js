var recipes = [
  {
    id: "moussaka", image: "images/moussaka.jpeg", name: "Greek Moussaka", desc: "Traditional layered eggplant casserole with lamb",
    difficulty: "Intermediate", cuisine: "Mediterranean", rating: 4.8, reviews: 234,
    prep: 30, cook: 60, servings: 4,
    ingredients: ["3 large eggplants, sliced", "500g ground lamb", "400g canned tomatoes", "1 onion, diced", "3 cloves garlic, minced", "500ml béchamel sauce", "100g parmesan cheese", "Cinnamon and oregano", "Olive oil"],
    instructions: ["Salt the eggplant slices and let them rest for 20 minutes, then pat dry.", "Brush the slices with olive oil and bake until golden on both sides.", "Cook the onion and garlic, add the lamb, tomatoes, cinnamon and oregano and simmer for 20 minutes.", "Layer eggplant and meat sauce in a baking dish.", "Pour the béchamel on top and sprinkle with parmesan.", "Bake at 180°C for 40 minutes until golden. Rest before serving."],
    nutrition: { calories: "580 kcal", protein: "36g", carbs: "32g", fat: "32g", fiber: "8g", sodium: "820mg" },
    tips: ["Salt eggplant to remove bitterness", "Don't skip the resting time - it helps set the layers", "Use ground beef if lamb is unavailable", "Make ahead and reheat for easier serving"]
  },
  {
    id: "onion-soup", image: "images/onion-soup.jpeg", name: "French Onion Soup", desc: "Rich beef broth with caramelized onions and melted cheese",
    difficulty: "Intermediate", cuisine: "French", rating: 4.7, reviews: 287,
    prep: 15, cook: 60, servings: 4,
    ingredients: ["4 large yellow onions, thinly sliced", "4 tablespoons butter", "1 liter beef broth", "1/2 cup white wine", "2 bay leaves", "Fresh thyme", "Baguette slices", "200g Gruyère cheese, grated"],
    instructions: ["Melt the butter in a large pot and cook the onions slowly for 40 minutes until deep golden brown.", "Add white wine and deglaze the pot, scraping up brown bits.", "Pour in beef broth, add bay leaves and thyme. Simmer for 20 minutes.", "Meanwhile, toast baguette slices until golden.", "Ladle soup into oven-safe bowls. Top with toasted bread and cheese.", "Broil for 3-5 minutes until cheese is melted and bubbly. Serve hot."],
    nutrition: { calories: "380 kcal", protein: "18g", carbs: "36g", fat: "18g", fiber: "4g", sodium: "980mg" },
    tips: ["Patience is key - don't rush the onion caramelization", "Use good quality beef broth for best flavor", "Gruyère can be substituted with Swiss cheese", "Watch carefully when broiling to avoid burning"]
  },
  {
    id: "burger", image: "images/burger.jpeg", name: "Classic Beef Burger", desc: "Juicy homemade burger with all the fixings",
    difficulty: "Easy", cuisine: "American", rating: 4.6, reviews: 421,
    prep: 15, cook: 20, servings: 4,
    ingredients: ["500g ground beef (80/20)", "4 burger buns", "4 slices cheddar cheese", "Lettuce leaves", "Tomato slices", "Red onion, sliced", "Pickles", "Burger sauce or condiments"],
    instructions: ["Divide the beef into 4 portions and shape into patties.", "Season patties generously with salt and pepper on both sides.", "Heat a grill or skillet over high heat. Cook patties for 4-5 minutes per side for medium.", "Add cheese slices in the last minute of cooking and cover to melt.", "Toast burger buns lightly on the grill or in a pan.", "Assemble burgers with lettuce, tomato, onion, pickles, and your favorite sauce."],
    nutrition: { calories: "650 kcal", protein: "38g", carbs: "42g", fat: "35g", fiber: "2g", sodium: "920mg" },
    tips: ["Don't press down on burgers while cooking - keeps them juicy", "Make indent in center to prevent burger from puffing up", "Let patties rest for 2-3 minutes before serving", "Toast buns for better texture and flavor"]
  },
  {
    id: "lasagna", image: "images/lasagna.jpeg", name: "Lasagna Bolognese", desc: "Layers of pasta with rich meat sauce and creamy béchamel",
    difficulty: "Hard", cuisine: "Italian", rating: 4.9, reviews: 512,
    prep: 40, cook: 60, servings: 6,
    ingredients: ["12 lasagna sheets", "500g ground beef", "400g crushed tomatoes", "1 onion, finely chopped", "2 carrots, finely diced", "500ml béchamel sauce", "200g mozzarella, grated", "50g parmesan, grated"],
    instructions: ["Cook the onion and carrots, then brown the beef.", "Add the tomatoes and simmer the sauce for 30 minutes.", "Spread a little sauce in a baking dish and add a layer of pasta.", "Layer sauce, béchamel and mozzarella. Repeat 3 times.", "Finish with béchamel and parmesan.", "Bake at 180°C for 40 minutes. Rest 10 minutes before cutting."],
    nutrition: { calories: "720 kcal", protein: "42g", carbs: "58g", fat: "34g", fiber: "5g", sodium: "1050mg" },
    tips: ["Let the sauce simmer longer for deeper flavor", "Rest the lasagna before slicing", "No need to pre-boil if the sauce is wet enough", "It freezes very well"]
  },
  {
    id: "stir-fry", image: "images/stir-fry.jpeg", name: "Chicken Stir-Fry", desc: "Quick and healthy stir-fry with fresh vegetables",
    difficulty: "Easy", cuisine: "Asian", rating: 4.5, reviews: 198,
    prep: 15, cook: 15, servings: 4,
    ingredients: ["500g chicken breast, sliced", "2 bell peppers, sliced", "1 broccoli head, in florets", "3 tablespoons soy sauce", "2 cloves garlic, minced", "1 tablespoon ginger, grated", "2 tablespoons vegetable oil", "Cooked rice, to serve"],
    instructions: ["Slice the chicken thinly and toss with a spoon of soy sauce.", "Heat oil in a wok over high heat.", "Stir-fry the chicken for 5 minutes until cooked, then set aside.", "Stir-fry garlic, ginger and vegetables for 4 minutes.", "Return the chicken, add the remaining soy sauce and toss.", "Serve hot over rice."],
    nutrition: { calories: "420 kcal", protein: "35g", carbs: "30g", fat: "14g", fiber: "6g", sodium: "850mg" },
    tips: ["Keep the heat high for a good sear", "Cut everything before you start cooking", "Don't overcrowd the pan", "Add a splash of sesame oil at the end"]
  },
  {
    id: "tacos", image: "images/tacos.jpeg", name: "Fresh Tacos", desc: "Tasty tacos with fresh toppings and zesty salsa",
    difficulty: "Easy", cuisine: "Mexican", rating: 4.7, reviews: 356,
    prep: 20, cook: 15, servings: 4,
    ingredients: ["500g chicken thighs, diced", "8 small tortillas", "1 tablespoon taco seasoning", "1 avocado, sliced", "2 tomatoes, diced", "1/2 red onion, chopped", "Fresh cilantro", "Lime wedges"],
    instructions: ["Toss the chicken with the taco seasoning.", "Cook in a hot skillet for 8-10 minutes until browned.", "Warm the tortillas in a dry pan for 30 seconds per side.", "Fill each tortilla with chicken.", "Top with avocado, tomato, onion and cilantro.", "Serve with lime wedges."],
    nutrition: { calories: "480 kcal", protein: "32g", carbs: "40g", fat: "20g", fiber: "7g", sodium: "760mg" },
    tips: ["Use chicken thighs for juicier meat", "Warm the tortillas so they don't crack", "Squeeze fresh lime on top", "Make your own salsa for extra flavor"]
  },
  {
    id: "scampi", image: "images/scampi.jpeg", name: "Shrimp Scampi", desc: "Garlic butter shrimp served over linguine",
    difficulty: "Easy", cuisine: "Italian", rating: 4.6, reviews: 175,
    prep: 10, cook: 15, servings: 4,
    ingredients: ["500g large shrimp, peeled", "300g linguine", "4 cloves garlic, minced", "3 tablespoons butter", "1/2 cup white wine", "Juice of 1 lemon", "Fresh parsley", "Chili flakes"],
    instructions: ["Boil the linguine until al dente.", "Melt the butter and cook the garlic for 1 minute.", "Add the shrimp and cook 2 minutes per side.", "Pour in the wine and lemon juice and reduce for 3 minutes.", "Toss in the pasta, parsley and chili flakes.", "Serve immediately."],
    nutrition: { calories: "540 kcal", protein: "34g", carbs: "58g", fat: "18g", fiber: "3g", sodium: "690mg" },
    tips: ["Don't overcook the shrimp - they turn rubbery", "Keep some pasta water to loosen the sauce", "Use fresh garlic, never jarred", "Finish with lemon zest"]
  },
  {
    id: "caprese", image: "images/caprese.jpeg", name: "Caprese Sandwich", desc: "Fresh mozzarella, tomato and basil on crusty bread",
    difficulty: "Easy", cuisine: "Italian", rating: 4.4, reviews: 142,
    prep: 10, cook: 5, servings: 2,
    ingredients: ["2 ciabatta rolls", "200g fresh mozzarella, sliced", "2 ripe tomatoes, sliced", "Fresh basil leaves", "2 tablespoons pesto", "Olive oil", "Balsamic glaze", "Salt and pepper"],
    instructions: ["Slice the rolls open and brush with olive oil.", "Toast them lightly for 2-3 minutes.", "Spread pesto on both halves.", "Layer mozzarella, tomato and basil.", "Season with salt, pepper and balsamic glaze.", "Close and serve."],
    nutrition: { calories: "520 kcal", protein: "24g", carbs: "48g", fat: "26g", fiber: "4g", sodium: "780mg" },
    tips: ["Use the ripest tomatoes you can find", "Pat the mozzarella dry so the bread stays crisp", "Tear the basil, don't chop it", "Press the sandwich in a pan for a panini"]
  },
  {
    id: "pizza", image: "images/pizza.jpeg", name: "Margherita Pizza", desc: "Classic Italian pizza with fresh mozzarella and basil",
    difficulty: "Intermediate", cuisine: "Italian", rating: 4.8, reviews: 603,
    prep: 90, cook: 12, servings: 4,
    ingredients: ["500g pizza dough", "200g tomato sauce", "250g fresh mozzarella", "Fresh basil leaves", "2 tablespoons olive oil", "Salt", "Semolina or flour for dusting"],
    instructions: ["Let the dough rise until doubled in size.", "Heat the oven to its highest temperature with a pizza stone inside.", "Stretch the dough into a thin round.", "Spread the sauce and add torn mozzarella.", "Bake for 8-12 minutes until the crust is charred in spots.", "Top with basil and olive oil."],
    nutrition: { calories: "610 kcal", protein: "26g", carbs: "78g", fat: "20g", fiber: "4g", sodium: "960mg" },
    tips: ["Preheat the oven for at least 30 minutes", "Don't overload the toppings", "Use low-moisture mozzarella if too watery", "Add the basil after baking"]
  },
  {
    id: "curry", image: "images/curry.jpeg", name: "Vegetable Curry", desc: "Hearty vegetarian curry with coconut milk",
    difficulty: "Easy", cuisine: "Indian", rating: 4.5, reviews: 220,
    prep: 15, cook: 25, servings: 4,
    ingredients: ["2 potatoes, cubed", "1 cauliflower, in florets", "1 can chickpeas", "400ml coconut milk", "2 tablespoons curry paste", "1 onion, diced", "2 cloves garlic, minced", "Fresh cilantro"],
    instructions: ["Cook the onion and garlic until soft.", "Stir in the curry paste for 1 minute.", "Add the potatoes, cauliflower and coconut milk.", "Simmer for 20 minutes until the vegetables are tender.", "Add the chickpeas and cook 5 more minutes.", "Garnish with cilantro and serve with rice."],
    nutrition: { calories: "450 kcal", protein: "14g", carbs: "52g", fat: "22g", fiber: "12g", sodium: "640mg" },
    tips: ["Toast the curry paste to release its aroma", "Use any vegetables you have", "Add spinach in the last minute", "Tastes even better the next day"]
  }
];
