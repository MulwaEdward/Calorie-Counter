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

//save and update
function saveAndRender() {
    localStorage.setItem("foods", JSON.stringify(foods));
    totalEl.textContent = 'Total: ${foods.reduce(sum, f) => sum + f.cal, 0)} calories';

    foodlist.innerHTML = foods
    .map(
        (f, i) =>       
    )
}

//call button fetch api
async function loadMockFoods() {
    const res = await fetch ("https://jsonplaceholder.typicode.com/posts?_limit=3");

    const data = await resetbutton.json();
    foods = data.map((d) => ({ name: d.title.slice(0, 20), calories: 190}));
    saveAndRender();
}





