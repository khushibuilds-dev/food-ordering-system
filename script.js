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
// 1. getMenu() - Fetch food items from JSON and display on load
async function getMenu() {
  try {
    const response = await fetch(MENU_URL);
    if (!response.ok) {
      throw new Error(`Failed to fetch menu: ${response.status}`);
    }
    menuItems = await response.json();
    renderMenu(menuItems);
    return menuItems;
  } catch (error) {
    console.error("Error in getMenu():", error);
    updateStatus("Error loading menu. Please refresh the page.");
    throw error;
  }
}

// 2. TakeOrder() - Returns a promise resolving in 2500ms with 3 random burgers/items
function TakeOrder() {
  return new Promise((resolve, reject) => {
    updateStatus("Taking your order...");
    setTimeout(() => {
      try {
        if (!menuItems || menuItems.length === 0) {
          throw new Error("Menu items are unavailable to take an order.");
        }

        // Filter burgers if available, otherwise pick from full menu
        const burgers = menuItems.filter((item) =>
          item.name.toLowerCase().includes("burger")
        );
        const pool = burgers.length >= 3 ? burgers : menuItems;

        const selectedItems = [];
        for (let i = 0; i < 3; i++) {
          const randomIndex = Math.floor(Math.random() * pool.length);
          selectedItems.push(pool[randomIndex]);
        }

        const order = {
          items: selectedItems,
        };

        console.log("Order Taken:", order);
        updateStatus(
          `Order placed: ${selectedItems.map((i) => i.name).join(", ")}`
        );
        resolve(order);
      } catch (err) {
        reject(err);
      }
    }, 2500);
  });
}


// 3. orderPrep() - Returns a promise resolving in 1500ms with { order_status: true, paid: false }
function orderPrep() {
  return new Promise((resolve, reject) => {
    updateStatus("Chef is preparing your order...");
    setTimeout(() => {
      try {
        const prepStatus = { order_status: true, paid: false };
        console.log("Order Prepared:", prepStatus);
        updateStatus("Order is prepared and served! Proceeding to payment...");
        resolve(prepStatus);
      } catch (err) {
        reject(err);
      }
    }, 1500);
  });
}

// 4. payOrder() - Returns a promise resolving in 1000ms with { order_status: true, paid: true }
function payOrder() {
  return new Promise((resolve, reject) => {
    updateStatus("Processing payment...");
    setTimeout(() => {
      try {
        const paymentStatus = { order_status: true, paid: true };
        console.log("Order Paid:", paymentStatus);
        updateStatus("Payment successful!");
        resolve(paymentStatus);
      } catch (err) {
        reject(err);
      }
    }, 1000);
  });
}

// 5. thankyouFnc() - Displays thank you alert once paid: true is received
function thankyouFnc() {
  alert("thankyou for eating with us today!");
}

// Handle all promises sequentially using async/await with error handling
async function startOrderFlow() {
  try {
    const order = await TakeOrder();
    const prepStatus = await orderPrep(order);
    if (prepStatus.order_status) {
      const paymentStatus = await payOrder();
      if (paymentStatus.paid) {
        thankyouFnc();
      }
    }
  } catch (error) {
    console.error("Order flow failed:", error);
    updateStatus(`Something went wrong: ${error.message}`);
  }
}

// Search filter
searchInput.addEventListener("input", (e) => {
  const query = e.target.value.toLowerCase().trim();
  const filtered = menuItems.filter((item) =>
    item.name.toLowerCase().includes(query)
  );
  renderMenu(filtered);
});

// Toggle between Home Screen (with Hero Banner) and Menu-Only Screen
function showMenuScreen() {
  heroSection.classList.add("hidden");
  toggleViewBtn.textContent = "Back to Home Screen";
}

function showHomeScreen() {
  heroSection.classList.remove("hidden");
  toggleViewBtn.textContent = "Show Full Menu Screen";
}

toggleViewBtn.addEventListener("click", () => {
  if (heroSection.classList.contains("hidden")) {
    showHomeScreen();
  } else {
    showMenuScreen();
  }
});

viewMenuBtn.addEventListener("click", showMenuScreen);
homeLink.addEventListener("click", (e) => {
  e.preventDefault();
  showHomeScreen();
});

orderNowBtn.addEventListener("click", startOrderFlow);

// Run getMenu() on screen load and trigger order flow
window.addEventListener("DOMContentLoaded", async () => {
  try {
    await getMenu();
    // Automatically run the promise chain on load (or click "Order Now" / "+" anytime)
    await startOrderFlow();
  } catch (error) {
    console.error("Initialization error:", error);
  }
});
