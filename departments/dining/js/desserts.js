const places = [
  {
    "name": "Sugar & Slice",
    "category": "Cakes",
    "rating": 4.9,
    "description": "Beautiful cakes, rich flavors and freshly baked slices.",
    "image": "../../../assets/images/suger.jpg",
    "floor": "Ground Floor",
    "hours": "10:00 AM – 11:00 PM",
    "price": "$$",
    "specialty": "Chocolate Fudge Cake"
  },
  {
    "name": "Scoop House",
    "category": "Ice Cream",
    "rating": 4.8,
    "description": "Classic and creative ice cream flavors made for everyone.",
    "image": "../../../assets/images/scoop.jpg",
    "floor": "First Floor",
    "hours": "11:00 AM – 12:00 AM",
    "price": "$",
    "specialty": "Vanilla Berry Sundae"
  },
  {
    "name": "Dough Delight",
    "category": "Donuts",
    "rating": 4.6,
    "description": "Soft donuts with chocolate, glaze and colorful toppings.",
    "image": "../../../assets/images/dough.jpg",
    "floor": "Ground Floor",
    "hours": "9:00 AM – 10:00 PM",
    "price": "$",
    "specialty": "Chocolate Glazed Donut"
  },
  {
    "name": "The Bake Shop",
    "category": "Bakery",
    "rating": 4.5,
    "description": "Fresh pastries, croissants and oven-baked desserts.",
    "image": "../../../assets/images/bake.jpg",
    "floor": "Second Floor",
    "hours": "8:00 AM – 10:00 PM",
    "price": "$$",
    "specialty": "Butter Croissant"
  },
  {
    "name": "Berry Cheesecake",
    "category": "Cakes",
    "rating": 4.7,
    "description": "Creamy cheesecakes topped with fresh seasonal fruits.",
    "image": "../../../assets/images/berry.jpg",
    "floor": "First Floor",
    "hours": "10:00 AM – 11:00 PM",
    "price": "$$",
    "specialty": "Strawberry Cheesecake"
  },
  {
    "name": "Waffle Story",
    "category": "Bakery",
    "rating": 4.5,
    "description": "Warm waffles with delicious toppings and sauces.",
    "image": "../../../assets/images/waffle.jpg",
    "floor": "Food Court",
    "hours": "11:00 AM – 11:00 PM",
    "price": "$",
    "specialty": "Belgian Waffle"
  }
];

const container = document.getElementById("itemsContainer");
const searchInput = document.getElementById("searchInput");
const sortSelect = document.getElementById("sortSelect");
const resultCount = document.getElementById("resultCount");
const filterButtons = document.querySelectorAll(".filter");
const modal = document.getElementById("detailsModal");
const modalContent = document.getElementById("modalContent");

let activeFilter = "all";
let favorites = [];

function renderPlaces() {
  const searchText = searchInput.value.trim().toLowerCase();

  let filtered = places.filter(place => {
    const matchesSearch =
      place.name.toLowerCase().includes(searchText) ||
      place.category.toLowerCase().includes(searchText) ||
      place.description.toLowerCase().includes(searchText);

    const matchesFilter =
      activeFilter === "all" || place.category === activeFilter;

    return matchesSearch && matchesFilter;
  });

  if (sortSelect.value === "rating") {
    filtered.sort((a, b) => b.rating - a.rating);
  } else if (sortSelect.value === "name") {
    filtered.sort((a, b) => a.name.localeCompare(b.name));
  }

  resultCount.textContent = filtered.length;

  if (filtered.length === 0) {
    container.innerHTML = '<div class="empty"><h3>No results found</h3><p>Try another search or category.</p></div>';
    return;
  }

  container.innerHTML = filtered.map(place => {
    const saved = favorites.includes(place.name);
    return `
      <article class="card">
        <div class="card-image">
          <img src="${place.image}" alt="${place.name}" loading="lazy">
          <button class="favorite ${saved ? "saved" : ""}" data-favorite="${place.name}" aria-label="Add to favorites">${saved ? "♥" : "♡"}</button>
        </div>
        <div class="card-body">
          <div class="card-top">
            <span class="tag">${place.category}</span>
            <span class="rating"><span>★</span> ${place.rating.toFixed(1)}</span>
          </div>
          <h3>${place.name}</h3>
          <p class="card-desc">${place.description}</p>
          <div class="meta"><span>◷ ${place.hours}</span><span>${place.price}</span></div>
          <div class="card-bottom">
            <span class="floor">⌖ ${place.floor}</span>
            <button class="details" data-details="${place.name}">View details →</button>
          </div>
        </div>
      </article>
    `;
  }).join("");
}

filterButtons.forEach(button => {
  button.addEventListener("click", () => {
    filterButtons.forEach(item => item.classList.remove("active"));
    button.classList.add("active");
    activeFilter = button.dataset.filter === "all" ? "all" : button.dataset.filter;
    renderPlaces();
  });
});

searchInput.addEventListener("input", renderPlaces);
sortSelect.addEventListener("change", renderPlaces);

container.addEventListener("click", event => {
  const favoriteButton = event.target.closest("[data-favorite]");
  const detailsButton = event.target.closest("[data-details]");

  if (favoriteButton) {
    const name = favoriteButton.dataset.favorite;
    favorites = favorites.includes(name)
      ? favorites.filter(item => item !== name)
      : [...favorites, name];
    renderPlaces();
  }

  if (detailsButton) {
    const place = places.find(item => item.name === detailsButton.dataset.details);
    if (!place) return;

    modalContent.innerHTML = `
      <img src="${place.image}" alt="${place.name}">
      <h2 id="modalTitle">${place.name}</h2>
      <p>${place.description}</p>
      <div class="modal-info">
        <div><strong>Category:</strong> ${place.category}</div>
        <div><strong>Rating:</strong> ★ ${place.rating} / 5</div>
        <div><strong>Opening hours:</strong> ${place.hours}</div>
        <div><strong>Location:</strong> ${place.floor}</div>
        <div><strong>Price range:</strong> ${place.price}</div>
        <div><strong>Popular choice:</strong> ${place.specialty}</div>
      </div>
    `;
    modal.classList.add("show");
  }
});

function closeDetails() {
  modal.classList.remove("show");
}

document.getElementById("closeModal").addEventListener("click", closeDetails);
modal.addEventListener("click", event => {
  if (event.target === modal) closeDetails();
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape") closeDetails();
});

renderPlaces();
