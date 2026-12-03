// Recipe Search
const searchInput = document.getElementById("searchInput");
const cards = document.querySelectorAll(".recipe-card");

searchInput.addEventListener("input", function () {
    let value = searchInput.value.toLowerCase();

    cards.forEach(card => {
        card.style.display =
            card.innerText.toLowerCase().includes(value)
            ? "block" : "none";
    });
});

// Category Filter
function filterRecipes(category) {
    cards.forEach(card => {
        if (category === "all" ||
            card.dataset.category === category) {
            card.style.display = "block";
        } else {
            card.style.display = "none";
        }
    });

    searchInput.value = "";
}
// Recipe Details
const recipes = {
    "Chocolate milkshake": "Ingredients: Milk, chocolate syrup and ice cream.<br>Method: Blend everything together and serve chilled.",
   "Rasgulla": "Ingredients: Milk, lemon juice, sugar and water.<br>Method: Prepare chenna balls and cook them in sugar syrup.",
    "Paneer  Masala": "Ingredients: Paneer, tomato, onion, butter and spices.<br>Method: Prepare tomato gravy, add paneer and cook.",
    "Veg biryani": "Ingredients: Rice, vegetables, curd and spices.<br>Method: Cook vegetables with spices and layer with rice.",
    "Samosa": "Ingredients: Potato, flour, peas and spices.<br>Method: Prepare filling, fill the dough and cook until crispy.",
    "Veg Sandwich": "Ingredients: Bread, cucumber, tomato, onion and butter.<br>Method: Add vegetables between bread slices and toast.",
    "chocolate cake": "Ingredients: Flour, cocoa powder, sugar, milk and baking powder.<br>Method: Mix ingredients and bake until cooked.",
   "Schezwan fried rice": "Ingredients: Rice, vegetables and Schezwan sauce.<br>Method: Stir-fry vegetables, add rice and sauce and mix well.",
   "Dahi vada": "Ingredients: Urad dal, curd, spices and chutneys.<br>Method: Prepare soft vadas, soak in curd and add chutneys.",
   "Kachori": "Ingredients: Flour, moong dal and spices.<br>Method: Prepare the filling, stuff the dough and fry until golden."
};

function showRecipe(name) {
    const details = document.getElementById("recipeDetails");

    details.innerHTML = `
        <h2>${name}</h2>
        <p>${recipes[name]}</p>
    `;

    details.scrollIntoView({ behavior: "smooth" });
}