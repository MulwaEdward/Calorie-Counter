# Calorie Counter App

A simple web app that lets you track daily calorie intake by adding and removing food items. The total calories are calculated automatically and saved in your browser so the data stays after refresh.

## Features

- Add food and calories  
- See all foods in a list  
- Remove food items  
- Show total calories  
- Reset day (clear all)  
- Data saved with `localStorage`  

## How to Use

1. Open `index.html` in your browser.  
2. Type a food name and the calories, then click **Add**.  
3. To remove a food, click the **remove** button next to it.  
4. Click **Reset Day** to start fresh.  

## How to Run Locally

1. Clone this repo:
   ```bash
   git clone https://github.com/yourname/calorie-counter.git
   ```
2. Go into the folder and open `index.html` in your browser:
   ```bash
   cd calorie-counter
   open index.html   # on Mac
   # or double‑click index.html on Windows/Linux
   ```

## Built With

- HTML5  
- Tailwindcss  
- JavaScript  
- `localStorage` for data persistence  
- `fetch` API (mock/placeholder) for future food data

## Deployment

This project is deployed on GitHub Pages (or Vercel / Netlify) so you can access it online with a link like:  
`https://yourname.github.io/calorie-counter`
