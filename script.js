// Campus Life Super App - script.js

const events = [
  { title: "Concert Band Performance", date: "April 12, 2026", category: "culture",  img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&q=70" },
  { title: "Basketball vs. Concordia", date: "April 14, 2026", category: "sports",   img: "https://images.unsplash.com/photo-1546519638-68e109498ffc?w=600&q=70" },
  { title: "Career Fair",              date: "April 18, 2026", category: "academic", img: "https://images.unsplash.com/photo-1521737852567-6949f3f9f2b5?w=600&q=70" }
];

function renderEvents(filter) {
  const container = document.getElementById("events-container");
  if (!container) return;
  const filtered = filter === "all" ? events : events.filter(e => e.category === filter);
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

document.querySelectorAll(".filter-btn").forEach(btn => {
  btn.addEventListener("click", function () {
    this.parentElement.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
    this.classList.add("active");
    if (this.dataset.filter) renderEvents(this.dataset.filter);
  });
});

function showUpcomingEvent() {
  const el = document.getElementById("latest-news");
  if (!el) return;
  el.textContent = `${events[0].title} — ${events[0].date}`;
}

function fetchNews() {
  const container = document.getElementById("news-container");
  if (!container) return;

  const API_KEY = "YOUR_API_KEY";
  const url = `https://gnews.io/api/v4/search?q=campus+university+chicago&lang=en&max=3&apikey=${API_KEY}`;

  fetch(url)
    .then(res => res.json())
    .then(data => {
      const articles = data.articles;
      if (articles && articles.length > 0) {
        container.innerHTML = articles.map(a => `
          <div class="card">
            ${a.image ? `<img src="${a.image}" alt="${a.title}"/>` : ""}
            <div class="card-body">
              <h3>${a.title}</h3>
              <a href="${a.url}" target="_blank" class="btn-primary">Read more</a>
            </div>
          </div>
        `).join("");
      }
    })
    .catch(() => {
      container.innerHTML = `
        <div class="card">
          <img src="https://images.unsplash.com/photo-1523580494863-6f3031224c94?w=600&q=70" alt="News"/>
          <div class="card-body"><h3>Blue & Gold Day on Campus</h3></div>
        </div>
        <div class="card">
          <img src="https://images.unsplash.com/photo-1531058020387-3be344556be6?w=600&q=70" alt="News"/>
          <div class="card-body"><h3>Senior Art Exhibition Opening</h3></div>
        </div>
        <div class="card">
          <img src="https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=600&q=70" alt="News"/>
          <div class="card-body"><h3>Transfer Information Session</h3></div>
        </div>`;
    });
}

const buildings = [
  { name: "Sohlberg Hall",            type: "dining",  desc: "Main dining hall." },
  { name: "Viking Café",              type: "dining",  desc: "Grab-and-go meals and coffee." },
  { name: "Brandel Library",          type: "library", desc: "Study rooms and computer labs." },
  { name: "Helwig Recreation Center", type: "sports",  desc: "Gym, pool and fitness classes." },
  { name: "Parking Lot A",            type: "parking", desc: "Main student parking." }
];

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
    } else {
      box.style.display = "none";
    }
  });
}

renderEvents("all");
showUpcomingEvent();
fetchNews();
