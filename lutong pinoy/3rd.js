// All food recipes
const recipes = {
    pasta: {
        name: "Adobo",
        ingredients: [
            "1kilo of meat",
            "soy sauce ½ cup",
            "Vinegar (suka): ⅓ to ½ cup ",
            "Garlic: 1 whole head, peeled and crushed/minced",
            "Whole black peppercorns: 1 to 2 teaspoons",
            "Bay leaves (laurel): 3 to 4 dried leaves",
            "Water: ½ to 1 cup (for simmering)",
            "Cooking oil: 1 to 2 tablespoons (for browning the meat or sautéing garlic)"
        ],
        instructions: [
            "Boil water in a pot and cook the pasta until tender.",
            "Drain the pasta and set aside.",
            "Melt butter in a pan.",
            "Add garlic and cook until fragrant.",
            "Pour in the all-purpose cream.",
            "Add cheese, salt, and black pepper.",
            "Mix until the sauce becomes creamy.",
            "Add the cooked pasta and stir well.",
            "Serve hot and enjoy!"
        ]
    },

    salad: {
        name: "Fresh Salad 🥗",
        ingredients: [
            "2 cups lettuce",
            "1 large tomato",
            "1 cucumber",
            "1 carrot",
            "1/2 cup mayonnaise",
            "1 tablespoon lemon juice",
            "1/2 teaspoon salt",
            "1/4 teaspoon black pepper"
        ],
        instructions: [
            "Wash all the vegetables thoroughly.",
            "Cut the lettuce into small pieces.",
            "Slice the tomato and cucumber.",
            "Grate the carrot.",
            "Put all vegetables in a large bowl.",
            "Add mayonnaise and lemon juice.",
            "Season with salt and black pepper.",
            "Mix everything together.",
            "Chill and serve fresh!"
        ]
    },

    pizza: {
        name: "Homemade Pizza 🍕",
        ingredients: [
            "1 prepared pizza dough",
            "1/2 cup tomato sauce",
            "1 cup mozzarella cheese",
            "1/2 cup sliced ham",
            "1/2 cup sliced mushrooms",
            "1/2 cup bell peppers",
            "1/4 cup sliced onions",
            "1 teaspoon dried oregano"
        ],
        instructions: [
            "Preheat the oven to 200°C.",
            "Place the pizza dough on a baking tray.",
            "Spread tomato sauce over the dough.",
            "Add mozzarella cheese.",
            "Arrange ham, mushrooms, bell peppers, and onions.",
            "Sprinkle dried oregano on top.",
            "Bake for 12–15 minutes or until the crust is golden and cheese melts.",
            "Allow it to cool slightly.",
            "Slice and enjoy your homemade pizza!"
        ]
    }
};

// View complete recipe
function showRecipe(food) {
    const recipe = recipes[food];

    let ingredientsText = recipe.ingredients
        .map(item => "• " + item)
        .join("\n");

    let instructionsText = recipe.instructions
        .map((item, index) => (index + 1) + ". " + item)
        .join("\n");

    alert(
        "🍴 " + recipe.name +
        "\n\n🛒 COMPLETE INGREDIENTS:\n" +
        ingredientsText +
        "\n\n👨‍🍳 COOKING INSTRUCTIONS:\n" +
        instructionsText +
        "\n\nEnjoy cooking! ❤️"
    );
}

// Surprise Me feature
function surpriseMe() {
    const foodList = Object.keys(recipes);

    const randomFood = foodList[
        Math.floor(Math.random() * foodList.length)
    ];

    const selectedFood = recipes[randomFood].name;

    alert("🎉 SURPRISE! 🎉\n\nToday's random food is:\n" +
        selectedFood);

    showRecipe(randomFood);
}

// Search recipes
const search = document.getElementById("search");
const recipeCards = document.querySelectorAll(".recipe-card");

search.addEventListener("input", function() {
    const searchValue = search.value.toLowerCase();

    recipeCards.forEach(function(card) {
        const recipeName = card.querySelector("h3")
            .textContent.toLowerCase();

        if (recipeName.includes(searchValue)) {
            card.style.display = "block";
        } else {
            card.style.display = "none";
        }
    });
});