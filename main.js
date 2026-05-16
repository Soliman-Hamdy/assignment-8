var imgSection = document.getElementById("imgSection");
var infoSection = document.getElementById("infoSection");
var ingredientsList = document.getElementById("ingredientsList");
var instructionsList = document.getElementById("instructionsList");
var nutritionSection = document.getElementById("nutritionSection");
var tipSection = document.getElementById("tipSection");

var recipes = [
  {
    prepTime: 30,
    cookTime: 90,
    serving: "4 people",
    rate: 4.9,
    reviews: 478,
    difficulty: "intermediate",
    cuisine: "italian",
    title: "Lasagna Bolognese",
    image: "https://images.unsplash.com/photo-1619895092538-128341789043",
    description: "Layered Italian pasta with rich meat sauce and béchamel",
    ingredients: [
      "12 lasagna sheets",
      "500g ground beef",
      "400g canned tomatoes",
      "1 onion, diced",
      "2 carrots, diced",
      "500ml béchamel sauce",
      "200g mozzarella, grated",
      "100g parmesan cheese",
      "Fresh basil",
    ],
    instrucions: [
      "Cook ground beef with onion and carrots until browned.",
      "Add tomatoes and simmer for 30 minutes.",
      "Cook lasagna sheets according to package directions.",
      "Layer meat sauce, pasta sheets, and béchamel sauce.",
      "Top with mozzarella and parmesan cheese.",
      "Bake for 45 minutes until golden and bubbly.",
    ],
    nutrition: {
      calories: 680,
      protein: 42,
      carb: 58,
      fat: 28,
      fiber: 6,
      sodium: 920,
    },
    tips: [
      "Make sauce one day ahead",
      "Use fresh basil",
      "Rest before serving",
      "Freeze leftovers",
    ],
    over45min: function () {
      return this.prepTime > 45;
    },
  },

  {
    prepTime: 20,
    cookTime: 25,
    serving: "2 people",
    rate: 4.7,
    reviews: 320,
    difficulty: "easy",
    cuisine: "american",
    title: "Classic Beef Burger",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd",
    description: "Juicy grilled beef burger with cheese and crispy lettuce",
    ingredients: [
      "2 burger buns",
      "300g ground beef",
      "2 cheddar slices",
      "Lettuce",
      "Tomato slices",
      "Onion rings",
      "Ketchup",
      "Mayonnaise",
    ],
    instrucions: [
      "Shape beef into patties.",
      "Season with salt and pepper.",
      "Cook patties until browned.",
      "Add cheese on top.",
      "Toast burger buns lightly.",
      "Assemble burger and serve.",
    ],
    nutrition: {
      calories: 540,
      protein: 35,
      carb: 40,
      fat: 24,
      fiber: 4,
      sodium: 780,
    },
    tips: [
      "Use fresh beef",
      "Toast the buns",
      "Do not overcook patties",
      "Serve hot",
    ],
    over45min: function () {
      return this.prepTime > 45;
    },
  },

  {
    prepTime: 15,
    cookTime: 20,
    serving: "3 people",
    rate: 4.8,
    reviews: 280,
    difficulty: "easy",
    cuisine: "japanese",
    title: "Chicken Teriyaki",
    image: "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d",
    description: "Tender chicken glazed with sweet and savory teriyaki sauce",
    ingredients: [
      "500g chicken thighs",
      "4 tbsp soy sauce",
      "2 tbsp honey",
      "1 tbsp sesame oil",
      "2 garlic cloves",
      "1 tsp ginger",
      "Sesame seeds",
      "Green onions",
    ],
    instrucions: [
      "Mix soy sauce, honey, garlic, and ginger.",
      "Cook chicken until golden brown.",
      "Pour sauce into the pan.",
      "Simmer until sauce thickens.",
      "Top with sesame seeds.",
      "Serve with rice.",
    ],
    nutrition: {
      calories: 430,
      protein: 38,
      carb: 22,
      fat: 18,
      fiber: 2,
      sodium: 860,
    },
    tips: [
      "Use chicken thighs",
      "Serve with rice",
      "Do not burn the sauce",
      "Add chili flakes if desired",
    ],
    over45min: function () {
      return this.prepTime > 45;
    },
  },

  {
    prepTime: 25,
    cookTime: 35,
    serving: "5 people",
    rate: 4.6,
    reviews: 210,
    difficulty: "medium",
    cuisine: "mexican",
    title: "Chicken Tacos",
    image: "https://images.unsplash.com/photo-1552332386-f8dd00dc2f85",
    description: "Spicy grilled chicken tacos with fresh salsa and avocado",
    ingredients: [
      "8 taco shells",
      "400g chicken breast",
      "1 avocado",
      "Tomatoes",
      "Red onion",
      "Lime juice",
      "Cilantro",
      "Taco seasoning",
    ],
    instrucions: [
      "Season chicken with taco spices.",
      "Grill chicken until cooked.",
      "Prepare fresh salsa.",
      "Slice avocado.",
      "Fill taco shells with ingredients.",
      "Serve with lime wedges.",
    ],
    nutrition: {
      calories: 510,
      protein: 32,
      carb: 46,
      fat: 20,
      fiber: 7,
      sodium: 690,
    },
    tips: [
      "Warm taco shells",
      "Use fresh lime",
      "Add jalapeños",
      "Serve immediately",
    ],
    over45min: function () {
      return this.prepTime > 45;
    },
  },

  {
    prepTime: 40,
    cookTime: 50,
    serving: "6 people",
    rate: 4.9,
    reviews: 510,
    difficulty: "advanced",
    cuisine: "indian",
    title: "Butter Chicken",
    image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398",
    description: "Creamy and flavorful Indian butter chicken with rich spices",
    ingredients: [
      "600g chicken",
      "2 tbsp butter",
      "1 onion",
      "3 garlic cloves",
      "200ml cream",
      "400g tomato puree",
      "Garam masala",
      "Fresh coriander",
    ],
    instrucions: [
      "Marinate chicken with spices.",
      "Cook chicken until golden.",
      "Prepare creamy tomato sauce.",
      "Add chicken into sauce.",
      "Simmer for 20 minutes.",
      "Serve with naan or rice.",
    ],
    nutrition: {
      calories: 720,
      protein: 45,
      carb: 30,
      fat: 40,
      fiber: 5,
      sodium: 980,
    },
    tips: [
      "Marinate overnight",
      "Use fresh cream",
      "Serve with naan bread",
      "Add extra butter for richness",
    ],
    over45min: function () {
      return this.prepTime > 45;
    },
  },
];
function generateRandomIndex() {
  var randomIndex = Math.floor(Math.random() * recipes.length);
  return displayRecipe(randomIndex);
}
function displayRecipe(index) {
  var myRecipe = recipes[index];
  console.log(myRecipe);
  var imgContent = `
           <img
            src="${myRecipe.image}"
            alt="${myRecipe.title}"
             />
            <div
              class="review d-flex align-items-center justify-content-center gap-2 position-absolute rounded-5 p-2"
            >
              <i class="fa-solid fa-star mt-1"></i>
              <div
                class="d-flex align-items-center justify-content-center gap-2"
              >
                <span class="fw-bold">${myRecipe.rate}</span>
                <span class="text-muted">(${myRecipe.reviews})</span>
              </div>
            </div>
            <div
              class="time p-3 rounded-4 d-flex align-items-center justify-content-around position-absolute"
            >
              <div class="text-center">
                <i class="fa-solid fa-clock fs-4"></i>
                <div>
                  <small class="text-muted">Prep Time</small>
                  <p class="fw-bold">${myRecipe.prepTime}</p>
                </div>
              </div>
              <div class="text-center">
                <i class="fa-solid fa-fire-burner fs-4"></i>
                <div>
                  <small class="text-muted">Cook Time</small>
                  <p class="fw-bold">${myRecipe.cookTime}</p>
                </div>
              </div>
              <div class="text-center">
                <i class="fa-solid fa-users fs-4"></i>
                <div>
                  <small class="text-muted">Servings</small>
                  <p class="fw-bold">${myRecipe.serving}</p>
                </div>
              </div>
            </div>
  `;

  var infoContent = `
  <div class="badges d-flex gap-3 mt-5 ms-5">
            <p class="intermediate">${myRecipe.difficulty}</p>
            <div>
              <p class="italian">${myRecipe.cuisine}</p>
            </div>
          </div>
          <div class="d-flex justify-content-between align-items-center ms-5">
            <h1 class="fw-bold">${myRecipe.title}</h1>
            <div class="me-5 d-flex align-items-center gap-3">
              <i class="fa-solid fa-bookmark main-icon"></i>
              <i class="fa-solid fa-share-nodes main-icon"></i>
            </div>
          </div>
          <div class="ms-5 text-muted">
            <h5>${myRecipe.description}</h5>
          </div>
          <div class=" warning-box ${myRecipe.over45min() ? "d-flex gap-2 mt-5 ms-5 me-5 rounded-3" : "d-none"}">
            <i class="fa-solid fa-triangle-exclamation d-flex justify-content-center align-items-center fs-5"></i>
            <div class="warning-text">
              <p>Extended Preparation Time</p>
              <span>
                This recipe requires more than 45 minutes to prepare. Plan
                accordingly!
              </span>
            </div>
            </div>

  `;
  var ingredientsContent = "";
  for (var i = 0; i < myRecipe.ingredients.length; i++)
    ingredientsContent += `
              <p class="grams">
              <span class="number">${i + 1}</span> ${myRecipe.ingredients[i]}
            </p>
  `;
  var instrucionsContent = "";
  for (var i = 0; i < myRecipe.instrucions.length; i++)
    instrucionsContent += `
  <div class="d-flex align-items-center">
              <span class="instr-num fw-bold fs-5">${i + 1}</span>
              <div class="mt-4">
                <p>
                  ${myRecipe.instrucions[i]}
                </p>
              </div>
            </div> 
  `;
  var nutritionContent = `
  <div class="d-flex justify-content-between gap-3">
              <div class="layer d-flex justify-content-between align-items-center w-50 p-4">
                <div class="d-flex justify-content-center align-items-center gap-3">
                  <i class="fa-solid fa-fire d-flex align-items-center justify-content-center"></i>
                  <p class="d-flex align-items-center gap-2 mb-0">Calories</p>
                </div>
                <div>
                  <p class="mb-0">${myRecipe.nutrition.calories} Kcal</p>
                </div>
              </div>
              <div class="layer d-flex justify-content-between align-items-center w-50 p-4">
                <div class="d-flex justify-content-center align-items-center gap-3">
                  <i class="fa-solid fa-dumbbell d-flex align-items-center justify-content-center"></i>

                  <p class="d-flex gap-2 mb-0">Protein</p>
                </div>
                <div>
                  <p class="mb-0">${myRecipe.nutrition.protein}g</p>
                </div>
              </div>
            </div>
            <div class="d-flex justify-content-between gap-3 mt-3">
              <div class="layer d-flex justify-content-between align-items-center w-50 p-4">
                <div class="d-flex justify-content-center align-items-center gap-3">
                  <i class="fa-solid fa-wheat-awn d-flex align-items-center justify-content-center"></i>
                  <p class="d-flex align-items-center gap-2 mb-0">
                    Carbohydrates
                  </p>
                </div>
                <div>
                  <p class="mb-0">${myRecipe.nutrition.carb}g</p>
                </div>
              </div>
              <div class="layer d-flex justify-content-between align-items-center w-50 p-4">
                <div class="d-flex justify-content-center align-items-center gap-3">
                  <i class="fa-solid fa-droplet d-flex align-items-center justify-content-center"></i>

                  <p class="d-flex gap-2 mb-0">Fat</p>
                </div>
                <div>
                  <p class="mb-0">${myRecipe.nutrition.fat}g</p>
                </div>
              </div>
            </div>
            <div class="d-flex justify-content-between gap-3 mt-3">
              <div class="layer d-flex justify-content-between align-items-center w-50 p-4">
                <div class="d-flex justify-content-center align-items-center gap-3">
                  <i class="fa-solid fa-seedling d-flex align-items-center justify-content-center"></i>
                  <p class="d-flex align-items-center gap-2 mb-0">Fiber</p>
                </div>
                <div>
                  <p class="mb-0">${myRecipe.nutrition.fiber}g</p>
                </div>
              </div>
              <div class="layer d-flex justify-content-between align-items-center w-50 p-4">
                <div class="d-flex justify-content-center align-items-center gap-3">
                  <i class="fa-solid fa-cube d-flex align-items-center justify-content-center"></i>

                  <p class="d-flex gap-2 mb-0">Sodium</p>
                </div>
                <div>
                  <p class="mb-0">${myRecipe.nutrition.sodium}mg</p>
                </div>
              </div>
            </div>

  `;
  var tipsContent = "";
  for (i = 0; i < myRecipe.tips.length; i++)
    tipsContent += `
              <div class="d-flex align-items-center gap-2 ms-4 mt-3 me-4 rounded-3 check-box">
              <p></p>
              <i class="fa-solid fa-circle-check d-flex justify-content-center align-items-center fs-5"></i>
              ${myRecipe.tips[i]}</p>
            </div>

  `;
  imgSection.innerHTML = imgContent;
  infoSection.innerHTML = infoContent;
  ingredientsList.innerHTML = ingredientsContent;
  instructionsList.innerHTML = instrucionsContent;
  nutritionSection.innerHTML = nutritionContent;
  tipSection.innerHTML = tipsContent;
}
generateRandomIndex();
