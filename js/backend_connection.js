async function getIngredients(ev) {
    let result = null;
    if (ev.keyCode !== 13) return;
    try {
        result = getIngredientFromBarcode(ev.target.value);
    } catch (error) {
        console.log(error);
    }
    return result;
}

async function getIngredientFromBarcode(barcode) {

    let result = null;
    try {
        const resp = await fetch(server_config.url + "/api/ingredients/query" + (barcode !== "" ? "?barcode=" + barcode : ""));
        if (!resp.ok) {
            throw new Error('response status' + resp.status);
        }
        result = await resp.json();
    } catch (error) {
        console.log(error);
    }
    return result;
}

async function getAllAvailableRecipes(ingredients) {
    let recipes = []

    try {
        const resp = await fetch(server_config.url + "/api/recipes/query", {
            method: 'POST',
            body: JSON.stringify(ingredients),
            headers: {
                "Content-type": "application/json charset=UTF-8"
            }
        });
        if (!resp.ok) {
            throw new Error('response status' + resp.status);
        }
        recipes = await resp.json();
    } catch (error) {
        console.log(error);
    }

    return recipes;
}
