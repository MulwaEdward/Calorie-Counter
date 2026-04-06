//elements
const form = document.getElementById("foodForm");
const foodList = document.getElementById("foodList");
const totalCal = document.getElementById("totalCal");
const resetBtn = document.getElementById("resetBtn");

//Add food button
form.addEventListener("submit", (e) => {
    //e.preventDefault();
    const name = document.getElementById("foodName").value.trim();
    const cal = Number(document.getElementById("foodCal").value);

    if (name && calories >=0) {
        foods.push({ name, cal });
        saveAndRender();
        form.reset();
    }
})

//remove food
foodlist.addEventListener("click", (e) => {
    if (e.target.tagName === "BUTTON") {
        const index = e.target.dataset.index;
        foods.splice(index, 1); //remove items added from the index
        renderList();
    }
})

//localstorage
let foods = JSON.parse(localStorage.getItem("foods"));

//reset button
resetBtn.addEventListener("click", () => {
    foods = [];
    renderList();
})

//Define, save and update
function saveAndRender() {
    //update total
    const total = foods.reduce((sum, f) => sum + f.cal, 0);
    totalEl.textContent = `Total: ${total}(sum, f) cal`;

//render list items mentioned
   const list = document.getElementById("foodList");
   list.innerHTML = foods
    .map(
        (f, index) =>      
        `<li class="mb-2 flex justify-between">
        <span>${f.name}  (${f.call} call)</span>
        <button data-index="${index}" class="text-red-500 text-sm">remove</button>
        </li>`
    )
    .join("")
}

//fetch api foods.json
async function loadFoods() {
    const res = await fetch ("https://jsonplaceholder.typicode.com/posts?_limit=3");

    const data = await resetbutton.json();
    foods = data.map((d) => ({ name: d.title.slice(0, 20), calories: 190}));
    saveAndRender();
}





