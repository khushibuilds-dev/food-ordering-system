const MENU_URL =
  "https://storage.googleapis.com/acciojob-open-file-collections/appsmith-uploads/bb3807e9b0bc49958d39563eb1759406.json";

let menuItems = [];

const menuGrid = document.getElementById("menu-grid");
const searchInput = document.getElementById("search-input");
const statusBanner = document.getElementById("status-banner");
const heroSection = document.getElementById("hero-section");
const toggleViewBtn = document.getElementById("toggle-view-btn");
const homeLink = document.getElementById("home-link");
const viewMenuBtn = document.getElementById("view-menu-btn");
const orderNowBtn = document.getElementById("order-now-btn");

function updateStatus(message) {
  statusBanner.textContent = message;
  statusBanner.classList.remove("hidden");
  console.log(message);
}

// Helper to render menu cards on screen
function renderMenu(items) {
  menuGrid.innerHTML = "";
  items.forEach((item) => {
    const card = document.createElement("div");
    card.className = "food-card";
    card.innerHTML = `
      <img src="${item.imgSrc}" alt="${item.name}" loading="lazy" />
      <div class="card-footer">
        <div class="card-info">
          <h4>${item.name}</h4>
          <p>$${Number(item.price).toFixed(2)}/-</p>
        </div>
        <button class="add-btn" title="Start Order Flow" onclick="startOrderFlow()">+</button>
      </div>
    `;
    menuGrid.appendChild(card);
  });
}
