//elements
const form = document.getElementById("foodForm");
const foodlist = document.getElementById("foodlist");
const TotalCalories = document.getElementById("Total Calories");
const resetbutton = document.getElementById("reset button");

//Add food button
form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = form.foodName.value.trim();
    const calories = Number(form.foodcalories.value);

    if (name && calories >=0) {
        foods.push({name, calories});
        saveAndRender();
        form.reset();
    }
})

//remove food
foodlist.addEventListener("click", (e) => {
    if (e.target.tagName === "Button") {
        const index = e.target.dataset.index;
        foods.splice(index, 1);
        saveAndRender();
    }
})

//localstorage
let foods = JSON.parse(localStorage.getItem("foods"));

//reset button
resetbutton.addEventListener("click", () => {
    foods = [];
    saveAndRender();
})








