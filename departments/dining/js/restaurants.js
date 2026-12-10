const places = [
  {
    "name": "La Piazza",
    "category": "Italian",
    "rating": 4.8,
    "description": "Fresh pasta, wood-fired pizza and classic Italian flavors.",
    "image": "../../../assets/images/pizza.jpg",
    "floor": "Ground Floor",
    "hours": "10:00 AM – 11:00 PM",
    "price": "$$",
    "specialty": "Wood-fired Margherita Pizza"
  },
  {
    "name": "The Burger House",
    "category": "American",
    "rating": 4.6,
    "description": "Juicy burgers, crispy fries and freshly made sandwiches.",
    "image": "../../../assets/images/burger.jpg",
    "floor": "First Floor",
    "hours": "11:00 AM – 11:00 PM",
    "price": "$$",
    "specialty": "Classic House Burger"
  },
  {
    "name": "Sakura Kitchen",
    "category": "Asian",
    "rating": 4.7,
    "description": "A fresh selection of sushi, noodles and Asian favorites.",
    "image": "../../../assets/images/sushi.jpg",
    "floor": "First Floor",
    "hours": "12:00 PM – 10:30 PM",
    "price": "$$$",
    "specialty": "Salmon Sushi Roll"
  },
  {
    "name": "Cedar & Spice",
    "category": "Oriental",
    "rating": 4.5,
    "description": "Traditional Middle Eastern dishes with a modern touch.",
    "image": "../../../assets/images/rize.jpg",
    "floor": "Ground Floor",
    "hours": "10:00 AM – 12:00 AM",
    "price": "$$",
    "specialty": "Mixed Grill"
  },
  {
    "name": "Olive Table",
    "category": "Italian",
    "rating": 4.4,
    "description": "Comforting Italian meals, fresh salads and family dishes.",
    "image": "../../../assets/images/kbab.jpg",
    "floor": "Second Floor",
    "hours": "10:00 AM – 10:00 PM",
    "price": "$$",
    "specialty": "Creamy Alfredo Pasta"
  },
  {
    "name": "Wok Express",
    "category": "Asian",
    "rating": 4.3,
    "description": "Quick wok meals prepared with vegetables and bold sauces.",
    "image": "../../../assets/images/dish.jpg",
    "floor": "Food Court",
    "hours": "11:00 AM – 11:00 PM",
    "price": "$",
    "specialty": "Chicken Teriyaki Bowl"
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
