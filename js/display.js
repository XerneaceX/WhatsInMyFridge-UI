let ingredients = [];

function setIngredients(ingredientArray) {
    ingredients = ingredientArray;
}

function displayIngredients() {
    const ingredients_div = document.getElementById('ingredients');
    for (let i = ingredients_div.childNodes.length-1; i >= 0; i--) {
        ingredients_div.removeChild(ingredients_div.childNodes[i]);
    }

    ingredients.forEach(ingredient => {
        const ingredientBox = document.createElement('div');
        ingredientBox.classList.add('ingredient-box');
        ingredientBox.innerHTML = "<h3>" + ingredient["ingredientName"] + "</h3>" +
            "<br>"
        ingredients_div.appendChild(ingredientBox);
    });
}