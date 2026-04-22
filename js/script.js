// Campus Life Super App - script.js

// ---- EVENTS DATA ----
const events = [
  { title: "Concert Band Performance", date: "April 12, 2026", category: "culture",  img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&q=70" },
  { title: "Basketball vs. Concordia", date: "April 14, 2026", category: "sports",   img: "https://images.unsplash.com/photo-1546519638-68e109498ffc?w=600&q=70" },
  { title: "Career Fair",              date: "April 18, 2026", category: "academic", img: "https://images.unsplash.com/photo-1521737852567-6949f3f9f2b5?w=600&q=70" }
];

// ---- RENDER EVENTS ----
// Builds and displays event cards based on selected filter
function renderEvents(filter) {
  const container = document.getElementById("events-container");
  if (!container) return;

  // Filter by category or show all
  const filtered = filter === "all" ? events : events.filter(e => e.category === filter);

  // Build each event card
  container.innerHTML = filtered.map(e => `
    <div class="card">
      <img src="${e.img}" alt="${e.title}"/>
      <div class="card-body">
        <span class="badge badge-${e.category}">${e.category}</span>
        <h3>${e.title}</h3>
        <p class="card-date">${e.date}</p>
      </div>
    </div>
  `).join("");
}

// ---- FILTER BUTTONS ----
// Filters events when a category button is clicked
document.querySelectorAll(".filter-btn").forEach(btn => {
  btn.addEventListener("click", function () {
    this.parentElement.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
    this.classList.add("active");
    if (this.dataset.filter) renderEvents(this.dataset.filter);
  });
});

// ---- UPCOMING EVENT ON HOME PAGE ----
// Shows first event in the home page card
function showUpcomingEvent() {
  const el = document.getElementById("latest-news");
  if (!el) return;
  el.textContent = `${events[0].title} — ${events[0].date}`;
}

// ---- NEWS DATA ----
// Static campus news articles shown on the home page
// Replace with real API data by signing up at https://gnews.io
const newsArticles = [
  {
    title: "Blue & Gold Day on Campus",
    desc: "Students gathered for the annual Blue & Gold Day fundraising event on April 8.",
    img: "https://images.unsplash.com/photo-1523580494863-6f3031224c94?w=600&q=70",
    alt: "Students at Blue and Gold Day campus event"
  },
  {
    title: "Senior Art Exhibition Opening",
    desc: "The annual senior art exhibition opens April 14 in the Carlson Tower Galleries.",
    img: "https://images.unsplash.com/photo-1531058020387-3be344556be6?w=600&q=70",
    alt: "Art exhibition at North Park University"
  },
  {
    title: "Transfer Information Session",
    desc: "Prospective transfer students are invited to join an info session on April 13.",
    img: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=600&q=70",
    alt: "Information session for transfer students"
  }
];

// ---- FETCH NEWS ----
// Shows campus news articles on the home page
// Tries GNews API first, falls back to static articles if API key not set
function fetchNews() {
  const container = document.getElementById("news-container");
  if (!container) return;

  const API_KEY = "YOUR_API_KEY"; // Replace with free key from https://gnews.io

  // If no API key, show static news immediately
  if (API_KEY === "YOUR_API_KEY") {
    showStaticNews(container);
    return;
  }

  // Try to fetch live news from GNews API
  const url = `https://gnews.io/api/v4/search?q=campus+university+student&lang=en&max=3&apikey=${API_KEY}`;
  fetch(url)
    .then(res => res.json())
    .then(data => {
      const articles = data.articles;
      if (articles && articles.length > 0) {
        container.innerHTML = articles.map(a => `
          <div class="news-card">
            ${a.image ? `<img src="${a.image}" alt="${a.title}"/>` : ""}
            <div class="news-card-body">
              <h3>${a.title}</h3>
              <p>${a.description || ""}</p>
              <a href="${a.url}" target="_blank" class="btn-primary">Read more</a>
            </div>
          </div>
        `).join("");
      } else {
        showStaticNews(container);
      }
    })
    .catch(() => showStaticNews(container));
}

// Renders the static news articles with images
function showStaticNews(container) {
  container.innerHTML = newsArticles.map(article => `
    <div class="news-card">
      <img src="${article.img}" alt="${article.alt}"/>
      <div class="news-card-body">
        <h3>${article.title}</h3>
        <p>${article.desc}</p>
        <a href="#" class="btn-primary">Read more</a>
      </div>
    </div>
  `).join("");
}

// ---- MAP LOCATIONS ----
// Each location has a name, Google Maps embed URL, and coordinates
// Real NPU building locations with exact coordinates from Google Maps
const mapLocations = {
  // North Park University main campus — 3225 W Foster Ave
  all:     "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1500!2d-87.71087!3d41.97489!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x880fcd2e5e6cf0a7%3A0x86dd2929512a16b4!2sNorth+Park+University!5e0!3m2!1sen!2sus!4v1680000000000",
  // Anderson Hall — N Spaulding Ave, dining area
  dining:  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d500!2d-87.71207!3d41.97228!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x880fcd23e3e7e339%3A0x89f59ea78388a523!2sAnderson+Hall+North+Park+University!5e0!3m2!1sen!2sus!4v1680000000001",
  // Brandel Library — 5114 N Christiana Ave
  library: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d500!2d-87.71236!3d41.97421!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x880fcd20e2cecd9b%3A0x6ec0bbda74d2d223!2sBrandel+Library!5e0!3m2!1sen!2sus!4v1680000000002",
  // Helwig Recreation Center — W Carmen Ave
  sports:  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d500!2d-87.70900!3d41.97381!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x880fcd22e2e8ab63%3A0x9d372b7a9e6a003d!2sHelwig+Recreation+Center!5e0!3m2!1sen!2sus!4v1680000000003",
  // Parking Lot — 5001 N Kedzie Ave, next to Helwig
  parking: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d500!2d-87.70821!3d41.97258!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x880fcd23e8e3044b%3A0xaab617a2323de68c!2sNorth+Park+University+Parking+Lot!5e0!3m2!1sen!2sus!4v1680000000004"
};

// ---- MAP LOCATION BUTTONS ----
// Changes the map iframe src when a location button is clicked
document.querySelectorAll(".map-loc-btn").forEach(btn => {
  btn.addEventListener("click", function () {
    const type = this.dataset.loc;
    const mapFrame = document.getElementById("campus-map");
    if (mapFrame && mapLocations[type]) {
      mapFrame.src = mapLocations[type];
    }
    // Update active button
    document.querySelectorAll(".map-loc-btn").forEach(b => b.classList.remove("active"));
    this.classList.add("active");
  });
});

// ---- MAP FILTER BUTTONS ----
// Also changes map when filter sidebar buttons are clicked
document.querySelectorAll(".map-filter-btn").forEach(btn => {
  btn.addEventListener("click", function () {
    const type = this.dataset.type;
    const mapFrame = document.getElementById("campus-map");
    if (mapFrame && mapLocations[type]) {
      mapFrame.src = mapLocations[type];
    }
    document.querySelectorAll(".map-filter-btn").forEach(b => b.classList.remove("active"));
    this.classList.add("active");
  });
});

// ---- BUILDINGS FOR MAP SEARCH ----
const buildings = [
  { name: "Sohlberg Hall",            type: "dining",  desc: "Main dining hall." },
  { name: "Viking Café",              type: "dining",  desc: "Grab-and-go meals and coffee." },
  { name: "Brandel Library",          type: "library", desc: "Study rooms and computer labs." },
  { name: "Helwig Recreation Center", type: "sports",  desc: "Gym, pool and fitness classes." },
  { name: "Parking Lot A",            type: "parking", desc: "Main student parking." }
];

// Map search input — shows building info when user types
const mapSearch = document.getElementById("map-search");
if (mapSearch) {
  mapSearch.addEventListener("input", function () {
    const query = this.value.toLowerCase().trim();
    const match = buildings.find(b => b.name.toLowerCase().includes(query));
    const box    = document.getElementById("building-info");
    const nameEl = document.getElementById("building-name");
    const descEl = document.getElementById("building-desc");

    if (match && query.length > 1) {
      nameEl.textContent = match.name;
      descEl.textContent = match.desc;
      box.style.display = "block";
      // Also pan map to matching location type
      const mapFrame = document.getElementById("campus-map");
      if (mapFrame && mapLocations[match.type]) {
        mapFrame.src = mapLocations[match.type];
      }
    } else {
      box.style.display = "none";
    }
  });
}

// ---- DINING MENU MODAL ----
// Viking Café menu items
const vikingMenu = [
  { name: "Margherita Pizza",    desc: "Tomato sauce, mozzarella, fresh basil", price: "$9.50" },
  { name: "Pepperoni Pizza",     desc: "Classic pepperoni with tomato sauce",   price: "$10.50" },
  { name: "Pasta Carbonara",     desc: "Creamy sauce, bacon, parmesan",         price: "$8.75" },
  { name: "Pasta Arrabiata",     desc: "Spicy tomato sauce, garlic, chili",     price: "$8.25" },
  { name: "Grilled Chicken",     desc: "With roasted vegetables and sauce",     price: "$11.00" },
  { name: "Chicken Wrap",        desc: "Grilled chicken, lettuce, tomato",      price: "$7.50" }
];

// Open menu modal when Viking Café card is clicked
const vikingCard = document.getElementById("viking-cafe-card");
if (vikingCard) {
  vikingCard.addEventListener("click", function () {
    openDiningModal();
  });
}

// Opens the dining modal with the menu
function openDiningModal() {
  const modal = document.getElementById("dining-modal");
  if (!modal) return;

  // Build menu list items
  const menuHTML = vikingMenu.map(item => `
    <li class="menu-item">
      <div>
        <div class="menu-item-name">${item.name}</div>
        <div class="menu-item-desc">${item.desc}</div>
      </div>
      <div class="menu-item-price">${item.price}</div>
    </li>
  `).join("");

  document.getElementById("modal-menu-list").innerHTML = menuHTML;
  modal.classList.add("open");
}

// Closes the modal
function closeDiningModal() {
  const modal = document.getElementById("dining-modal");
  if (modal) modal.classList.remove("open");
}

// Close modal when clicking outside the box
const modal = document.getElementById("dining-modal");
if (modal) {
  modal.addEventListener("click", function (e) {
    if (e.target === modal) closeDiningModal();
  });
}

// ---- RUN ON PAGE LOAD ----
renderEvents("all");
showUpcomingEvent();
fetchNews();
