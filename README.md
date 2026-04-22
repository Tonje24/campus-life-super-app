# Campus Life Super App

A multi-page web application for students at North Park University to stay updated on campus events, dining, news, and find their way around campus.

## Technologies Used
- HTML5 (semantic structure)
- CSS3 (custom styles + responsive media queries)
- JavaScript (event-driven interactivity)
- Bootstrap 5 (responsive layout and components)
- GNews API (campus news)
- Google Maps Embed API (campus map)

## Pages
- **Home** — Welcome page with upcoming event, quick links, and campus news
- **Events** — Browse and filter campus events by category (Sports, Culture, Academic)
- **Dining** — Viking Café with clickable menu showing pizza, pasta, and chicken dishes
- **Map** — Interactive campus map with location buttons and building search

## Setup and Deployment
1. Clone the repository: `git clone https://github.com/Tonje24/campus-life-super-app.git`
2. Open `index.html` in your browser — no build tools needed
3. To enable live news: sign up at https://gnews.io for a free API key, then replace `YOUR_API_KEY` in `js/script.js`
4. Deployed via GitHub Pages at: https://tonje24.github.io/campus-life-super-app

## Features
- **Events page** — Filter events by Sports, Culture, or Academic category
- **Dining page** — Click Viking Café to open a modal menu with food items and prices
- **Map page** — Click location buttons (Dining, Library, Sports, Parking) to pan the map to that area. Search for a building to see details
- **News section** — Displays live news via GNews API (fallback content shown if API key not set)
- **Responsive design** — Works on desktop, tablet, and mobile

## Future Improvements
- Add a real-time dining menu that updates daily
- Add a live event calendar connected to a campus API
- Add dark mode toggle
- Add a student login to save favorite events
- Add more dining options beyond Viking Café
