// Data
let foods = JSON.parse(localStorage.getItem('foods')) || [];

// Elements
const form = document.getElementById('foodForm');
const foodList = document.getElementById('foodList');
const totalCal = document.getElementById('totalCal');
const resetBtn = document.getElementById('resetBtn');

// Save and render everything
function saveAndRender() {
  // Save to localStorage
  localStorage.setItem('foods', JSON.stringify(foods));
  
  // Update total
  const total = foods.reduce((sum, f) => sum + f.cal, 0);
  totalCal.textContent = `Total: ${total} calories`;
  
  // Render list
  foodList.innerHTML = foods.map((f, i) => `
    <li class="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
      <span class="font-semibold">${f.name} - ${f.cal}cal</span>
      <button class="text-red-500 font-bold px-3 py-1 bg-red-100 rounded hover:bg-red-200" data-index="${i}">
        ❌ Remove
      </button>
    </li>
  `).join('');
}

// Add food
form.addEventListener('submit', (e) => {
  e.preventDefault();
  const name = document.getElementById('foodName').value.trim();

  const cal = Number(document.getElementById('foodCal').value);
if (name && cal >= 0 && !isNaN(cal)) {
  foods.push({ name, cal });
  saveAndRender();
  form.reset();
}
});

// Remove food
foodList.addEventListener('click', (e) => {
  if (e.target.dataset.index !== undefined) {
    const index = parseInt(e.target.dataset.index);
    foods.splice(index, 1);
    saveAndRender();
  }
});

// Reset
resetBtn.addEventListener('click', () => {
  foods = [];
  saveAndRender();
});

// Load on start
saveAndRender();