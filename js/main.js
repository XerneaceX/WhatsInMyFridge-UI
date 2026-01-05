function docReady(fn) {
    // see if DOM is already available
    if (document.readyState === "complete" || document.readyState === "interactive") {
        // call on next available tick
        setTimeout(fn, 1);
    } else {
        document.addEventListener("DOMContentLoaded", fn);
    }
}


docReady(() => {
    for (const form of document.getElementsByClassName('dynamic-form')) {
        form.addEventListener('keypress', async (ev) => {
            getIngredients(ev).then((result) => {
                    setIngredients(result);
                    displayIngredients();
                }
            ).catch(e => {
                console.error(e);
            });

        });
    }
    document.getElementById('search-recipes').addEventListener('click', async (ev) => {
        getAllAvailableRecipes("").then((result) => {
            console.log(result);
        }).catch(e => {
            console.error(e);
        })
    });
});