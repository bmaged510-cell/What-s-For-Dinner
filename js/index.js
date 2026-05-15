const recipes = [
    {
        title: "Pad Mediterranean Quinoa Bowl",
        desc: "Healthy bowl with quinoa, vegetables, and tahini dressing",
        img: "images/photo-1455619452474-d2be8b1e70cd (1).avif",
        rating: "4.8",
        prep: "20 min",
        cook: "35 min",
        servings: "2 people",
        ingredients: [
            " 1 cup quinoa",
            "Cherry tomatoes, halved",
            "Cucumber, diced",
            "Red onion, sliced",
            "Kalamata olives",
            " Feta cheese, crumbled",
            "Fresh parsley",
            "Tahini dressing"
        ],
        instructions: [
            "Rinse quinoa thoroughly. Cook according to package directions, usually 15 minutes.",
            "While quinoa cooks, prepare all vegetables and set aside.",
            "For tahini dressing: mix tahini, lemon juice, garlic, and water until smooth",
            "Fluff cooked quinoa with a fork and let cool slightly.",
            "Arrange quinoa in bowls. Top with tomatoes, cucumber, onion, and olives.",
        ],
        nutrition: [
            " Calories:480 kcal",
            "Protein: 18g",
            "Carbohydrates: 58g",
            "Fat: 20g",
            "Fiber: 10g"
        ],
        tips: [
            "Add lime for freshness.",
            "Don’t overcook noodles."
        ]
    },

    {
        title: "Creamy Spaghetti Carbonara Steak",
        desc: "A classic Italian pasta dish with eggs, cheese, and pancetta ",
        img: "images/photo-1509722747041-616f39b57569.avif",
        rating: "4.8",
        prep: "15 min",
        cook: "20 min",
        servings: "4 person",
        ingredients: ["400g spaghetti pasta steak", 
                    "200g pancetta or guanciale, diced", 
                    "4 large eggs", 
                    "100g Pecorino Romano cheese, grated",
                    "50g Parmesan cheese, grated",
                    "Freshly ground black pepper",
                    "Salt for pasta water"
        ],

        instructions: ["Bring a large pot of salted water to boil. Cook spaghetti according to package directions until al dente. steak.", 
                       "While pasta cooks, heat a large skillet over medium heat. Add diced pancetta and cook until crispy, about 5-7 minutes.  min each side.",
                       "In a bowl, whisk together eggs, grated Pecorino Romano, and Parmesan cheese. Add plenty of freshly ground black pepper.",
                       "Reserve 1 cup of pasta cooking water before draining. Drain pasta and immediately add to the skillet with pancetta.",
                       "Remove skillet from heat. Quickly pour in egg mixture while tossing pasta vigorously. Add reserved pasta water as needed to create a creamy sauce.",
                       "Serve immediately with extra cheese and black pepper on top. Enjoy your authentic carbonara!",
                    ],

        nutrition: ["Calories: 520",
                    "Carbohydrates: 62g",

                    "fiber: 3g",
                    "Protein: 28g",
                    "Fat: 18g",
                    "sodium: 680mg"
        ],
        tips: ["Let the steak rest 5 mins."]
    },

    {
        title: "Chicken Thai Green Curry",
        desc: "Vibrant and aromatic curry with vegetables and coconut milk",
        img: "images/photo-1529692236671-f1f6cf9683ba.avif",
        rating: "4.7",
        prep: "15 min",
        cook: "25 min",
        servings: "3 people",
        ingredients: ["Chicken", "Curry paste", "Coconut milk"],
        instructions: ["Cook chicken.", "Add curry and simmer."],
        nutrition: ["Calories: 600"],
        tips: ["Add coriander on top."]
    },

    {
        title: "Classic Beef Burger",
        desc: "Juicy homemade burger with all the fixings",
        img: "images/photo-1546793665-c74683f339c1.avif",
        rating: "4.6",
        prep: "10 min",
        cook: "10 min",
        servings: "1 person",
        ingredients: ["Beef patty", "Cheese", "Lettuce"],
        instructions: ["Grill patty.", "Assemble burger."],
        nutrition: ["Calories: 680"],
        tips: ["Toast the bun first."]
    },

    {
        title: "Pizza Teriyaki Chicken Bowl",
        desc: "Sweet and savory chicken over rice with vegetables",
        img: "images/photo-1559314809-0d155014e29e (1).avif",
        rating: "4.8",
        prep: "25 min",
        cook: "15 min",
        servings: "2 people",
        ingredients: ["Dough", "Cheese", "Tomato sauce"],
        instructions: ["Spread sauce.", "Bake 15 min."],
        nutrition: ["Calories: 720"],
        tips: ["Use fresh basil."]
    },

    {
        title: "Caprese Sandwich",
        desc: "Fresh Italian sandwich with mozzarella, tomato, and basil",
        img: "images/photo-1565299585323-38d6b0865b47.avif",
        rating: "4.9",
        prep: "10 min",
        cook: "5 min",
        servings: "2 people",

        ingredients: ["1 ciabatta bread",
                     "200g fresh mozzarella, sliced",
                    "2 large tomatoes, sliced",
                    "Fresh basil leaves",
                    "3 tablespoons pesto",
                    "2 tablespoons balsamic glaze",
                    "Olive oil",
                    "Salt and pepper",
            ],

        instructions: ["Slice ciabatta bread in half horizontally." ,

                       "Toast bread lightly until just crispy." ,

                       "Spread pesto on both sides of bread." ,

                       "Layer mozzarella slices, tomato slices, and fresh basil leaves." ,

                       "Drizzle with olive oil and balsamic glaze. Season with salt and pepper." ,
        ],

        nutrition: ["Calories: 480 kcal",
                    "Protein: 22g",
                    "Carbohydrates: 48g",
                    "Fat: 22g",
                    "Fiber: 3g",
                   "Sodium: 600mg" 
        ],

        tips: ["Use ripe, in-season tomatoes for best flavor." ,
               "Buffalo mozzarella is traditional but harder to slice",
               
               "Toast bread lightly - not too crispy",
               "Add prosciutto or salami for a heartier sandwich",

              ]
    },

    {
        title: "Greek Moussaka",
        desc: "Traditional layered eggplant casserole with lamb",
        img: "images/photo-1574894709920-11b28e7367e3 (1).avif",
        rating: "4.9",
        prep: "5 min",
        cook: "10 min",
        servings: "2 people",
        ingredients: ["Flour", "Eggs", "Milk"],
        instructions: ["Mix ingredients.", "Cook on pan."],
        nutrition: ["Calories: 350"],
        tips: ["Don’t overmix the batter."]
    }
];

let currentIndex = 0;
loadRecipe(currentIndex);

function loadRecipe(i) {
    const r = recipes[i];

    document.getElementById("recipe-img").src = r.img;
    document.getElementById("recipe-title").textContent = r.title;
    document.getElementById("recipe-desc").textContent = r.desc;
    document.getElementById("rating").textContent = r.rating;

    document.getElementById("prep").textContent = r.prep;
    document.getElementById("cook").textContent = r.cook;
    document.getElementById("servings").textContent = r.servings;

    loadTab("ingredients");
}

function loadTab(tab) {
    const r = recipes[currentIndex];
    let content = "";

    const list = r[tab];

    content = "<ul>";
    list.forEach(item => {
        content += `<li>${item}</li>`;
    });
    content += "</ul>";

    document.getElementById("tab-content").innerHTML = content;
}

document.querySelectorAll(".nav-link").forEach(btn => {
    btn.addEventListener("click", () => {
        document.querySelector(".nav-link.active").classList.remove("active");
        btn.classList.add("active");

        loadTab(btn.getAttribute("data-tab"));
    });
});

document.getElementById("nextRecipeBtn").onclick = () => {
    currentIndex = (currentIndex + 1) % recipes.length;
    loadRecipe(currentIndex);
};
