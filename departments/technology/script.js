const catalog = {
  mobile: [
    {name:"iPhone 16 Pro",category:"Apple",price:52999,old:56999,rating:"4.9",badge:"BEST SELLER",image:"https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?w=600",desc:"Advanced camera system, premium design and powerful performance."},
    {name:"Galaxy S25 Ultra",category:"Samsung",price:59999,old:64999,rating:"4.9",badge:"NEW",image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRG0uHFyCIw564SxsKCKmpf94sHR1ESaVSTwZvpJpMb0w&s=10",desc:"A brilliant display and powerful tools for productivity."},
    {name:"Xiaomi 14",category:"Xiaomi",price:28999,old:31999,rating:"4.7",badge:"POPULAR",image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS9-hLD-2R1e2r3BYMU327zPMwZDFaS3h06S8ly322sRxUjOQaV4KH23ww&s=10",desc:"A stylish smartphone built for speed and everyday use."},
    {name:"iPhone 15",category:"Apple",price:39999,old:42999,rating:"4.8",badge:"SPECIAL PRICE",image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTiAIjQEhaBVSwycpxNHCVUDkuxWpqMUCes44EHM0ug3g&s=10",desc:"A balanced combination of performance, camera and design."},
    {name:"Galaxy A55",category:"Samsung",price:18999,old:20999,rating:"4.6",badge:"GREAT VALUE",image:"https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcTLiWk8WEgslEufKk-y-vHPlg4OIHmA-_FzfF7xJqW1Dx_yS78ffjL1f--Oma7c31ya03_xCdT1fNYZVLgh7oTEw_oddDJFJnX749LuQQJIN15hirfBuxlQDTm9&usqp=CAc",desc:"A dependable phone with a vivid display and versatile camera."},
    {name:"Redmi Note 13",category:"Xiaomi",price:11999,old:13999,rating:"4.5",badge:"VALUE PICK",image:"https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=600",desc:"Everyday features and a clean modern design."},
    {name:"iPhone 14",category:"Apple",price:32999,old:35999,rating:"4.7",badge:"SMART CHOICE",image:"https://images.unsplash.com/photo-1678685888221-cda773a3dcdb?w=600",desc:"A sleek phone for photos, communication and daily tasks."},
    {name:"Galaxy Z Flip",category:"Samsung",price:42999,old:46999,rating:"4.7",badge:"FOLDABLE",image:"https://images.unsplash.com/photo-1632633173522-3e7b3e2a0b2b?w=600",desc:"A compact foldable design with a distinctive style."},
    {name:"Xiaomi Redmi 12",category:"Xiaomi",price:8999,old:9999,rating:"4.4",badge:"BUDGET PICK",image:"https://images.unsplash.com/photo-1605236453806-6ff36851218e?w=600",desc:"Practical everyday smartphone features at an accessible price."},
    {name:"Galaxy S24",category:"Samsung",price:38999,old:41999,rating:"4.8",badge:"FEATURED",image:"https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=600",desc:"A premium everyday phone with a vivid screen and fast performance."}
  ],
  computers: [
    {name:"MacBook Pro 14",category:"Laptops",price:84999,old:89999,rating:"4.9",badge:"TOP PICK",image:"https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=600",desc:"Powerful laptop for demanding creative and professional workflows."},
    {name:"Dell XPS 15",category:"Laptops",price:72999,old:77999,rating:"4.8",badge:"POPULAR",image:"https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=600",desc:"Premium build quality with a beautiful high-resolution display."},
    {name:"ASUS Zenbook",category:"Laptops",price:48999,old:51999,rating:"4.7",badge:"SLIM DESIGN",image:"https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=600",desc:"A lightweight laptop designed for productivity on the go."},
    {name:"Gaming Monitor 27",category:"Monitors",price:16999,old:18999,rating:"4.8",badge:"GAMING",image:"https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=600",desc:"A large display for focused work and immersive entertainment."},
    {name:"Mechanical Keyboard",category:"Accessories",price:3499,old:4299,rating:"4.6",badge:"DESK ESSENTIAL",image:"https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=600",desc:"Comfortable mechanical keys for a satisfying typing experience."},
    {name:"Wireless Mouse",category:"Accessories",price:1899,old:2299,rating:"4.5",badge:"EVERYDAY",image:"https://images.unsplash.com/photo-1527814050087-3793815479db?w=600",desc:"A precise and comfortable mouse for your daily setup."},
    {name:"HP Pavilion 15",category:"Laptops",price:32999,old:35999,rating:"4.6",badge:"STUDENT PICK",image:"https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=600",desc:"A versatile laptop for studying, browsing and everyday work."},
    {name:"Lenovo IdeaPad",category:"Laptops",price:27999,old:30999,rating:"4.5",badge:"GREAT VALUE",image:"https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=600",desc:"A practical laptop with a clean design for daily productivity."},
    {name:"Ultra-wide Monitor",category:"Monitors",price:21999,old:24999,rating:"4.8",badge:"WIDE DISPLAY",image:"https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=600",desc:"Expand your workspace with a wide and immersive display."},
    {name:"Laptop Backpack",category:"Accessories",price:1599,old:1999,rating:"4.5",badge:"DAILY ESSENTIAL",image:"https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600",desc:"A practical carry option for your laptop and daily essentials."}
  ],
  gaming: [
    {name:"RGB Mechanical Keyboard",category:"Keyboards",price:4299,old:4999,rating:"4.9",badge:"BEST SELLER",image:"https://images.unsplash.com/photo-1595225476474-87563907a212?w=600",desc:"Responsive mechanical switches with customizable RGB lighting."},
    {name:"Wireless Gaming Headset",category:"Headsets",price:5999,old:6799,rating:"4.8",badge:"IMMERSIVE SOUND",image:"https://images.unsplash.com/photo-1599669454699-248893623440?w=600",desc:"Comfortable ear cushions and immersive audio for gaming."},
    {name:"Precision Gaming Mouse",category:"Mice",price:2499,old:2999,rating:"4.7",badge:"PRECISION",image:"https://images.unsplash.com/photo-1527814050087-3793815479db?w=600",desc:"Accurate tracking and a comfortable ergonomic shape."},
    {name:"Wireless Controller",category:"Controllers",price:3899,old:4499,rating:"4.8",badge:"POPULAR",image:"https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?w=600",desc:"Responsive controls for a smooth and comfortable gaming session."},
    {name:"Gaming Setup",category:"Accessories",price:12999,old:14999,rating:"4.7",badge:"SETUP INSPIRATION",image:"https://images.unsplash.com/photo-1593305841991-05c297ba4575?w=600",desc:"A stylish gaming setup to inspire your next upgrade."},
    {name:"Gaming Headphones",category:"Headsets",price:3199,old:3699,rating:"4.6",badge:"GREAT VALUE",image:"https://images.unsplash.com/photo-1599669454699-248893623440?w=600",desc:"Clear sound and a comfortable fit for everyday play."},
    {name:"Compact RGB Keyboard",category:"Keyboards",price:3799,old:4299,rating:"4.7",badge:"COMPACT DESIGN",image:"https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=600",desc:"A compact keyboard designed for a clean gaming desk."},
    {name:"Ergonomic Gaming Mouse",category:"Mice",price:2799,old:3299,rating:"4.8",badge:"ERGONOMIC",image:"https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?w=600",desc:"Comfortable shape and responsive control for long sessions."},
    {name:"Pro Wireless Controller",category:"Controllers",price:4499,old:4999,rating:"4.8",badge:"PRO CONTROL",image:"https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?w=600",desc:"Wireless freedom and responsive buttons for your favorite games."},
    {name:"Over-ear Gaming Headset",category:"Headsets",price:4999,old:5599,rating:"4.7",badge:"CLEAR AUDIO",image:"https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=600",desc:"Comfortable over-ear design for immersive game audio."}
  ]
};


const page = document.body.dataset.page || "mobile";
const grid = document.getElementById("product-grid");
const searchInput = document.getElementById("product-search");
const filterButtons = document.querySelectorAll(".filter-btn");
let activeFilter = "all";
let cartCount = 0;

function formatPrice(price) {
  return new Intl.NumberFormat("en-US").format(price) + " EGP";
}

function renderProducts() {
  const searchTerm = searchInput.value.trim().toLowerCase();
  const filtered = catalog[page].filter(product => {
    const matchesCategory = activeFilter === "all" || product.category === activeFilter;
    const matchesSearch = product.name.toLowerCase().includes(searchTerm) ||
      product.category.toLowerCase().includes(searchTerm);
    return matchesCategory && matchesSearch;
  });

  if (!filtered.length) {
    grid.innerHTML = '<p class="empty-state">No products found. Try another search.</p>';
    return;
  }

  grid.innerHTML = filtered.map((product, index) => `
    <article class="product-card">
      <div class="product-image">
        <span class="product-badge">${product.badge}</span>
        <img src="${product.image}" alt="${product.name}" loading="lazy"
          onerror="this.src='https://placehold.co/600x450/f1f4fc/263e91?text=N5+Mall'">
      </div>
      <div class="product-info">
        <span class="product-category">${product.category}</span>
        <h3>${product.name}</h3>
        <div class="rating">★★★★★ <span>${product.rating} / 5</span></div>
        <div class="price-row"><span class="price">${formatPrice(product.price)}</span>
          <span class="old-price">${formatPrice(product.old)}</span></div>
        <button class="add-btn" data-index="${index}">＋ Add to Cart</button>
      </div>
    </article>
  `).join("");

  grid.querySelectorAll(".add-btn").forEach(button => {
    button.addEventListener("click", () => {
      cartCount++;
      document.getElementById("cart-count").textContent = cartCount;
      button.textContent = "✓ Added to Cart";
      button.classList.add("added");
      setTimeout(() => {
        button.textContent = "＋ Add to Cart";
        button.classList.remove("added");
      }, 1100);
    });
  });
}

filterButtons.forEach(button => {
  button.addEventListener("click", () => {
    filterButtons.forEach(item => item.classList.remove("active"));
    button.classList.add("active");
    activeFilter = button.dataset.filter;
    renderProducts();
  });
});

searchInput.addEventListener("input", renderProducts);
renderProducts();
const modal = document.getElementById("productModal");

const modalImage = document.getElementById("modalImage");
const modalName = document.getElementById("modalName");
const modalCategory = document.getElementById("modalCategory");
const modalRating = document.getElementById("modalRating");
const modalDescription = document.getElementById("modalDescription");
const modalPrice = document.getElementById("modalPrice");

const closeModal = document.getElementById("closeModal");

// Open Modal
document.querySelectorAll(".product-card").forEach(card => {

    card.addEventListener("click", function() {

        const image = this.querySelector("img");
        const name = this.querySelector("h3");
        const category = this.querySelector(".product-category");
        const rating = this.querySelector(".rating span");
        const price = this.querySelector(".price");

        modalImage.src = image.src;
        modalName.textContent = name.textContent;
        modalCategory.textContent = category.textContent;
        modalRating.textContent = rating ? rating.textContent : "";
        modalPrice.textContent = price.textContent;

        // لو عندك وصف داخل الكارد
        const description = this.querySelector(".description");

        modalDescription.textContent = description
            ? description.textContent
            : "Discover more details about this amazing product.";

        modal.classList.add("active");

    });

});

// Close Modal
closeModal.addEventListener("click", function() {
    modal.classList.remove("active");
        cartCount++;

});

// Close when clicking outside
modal.addEventListener("click", function(e) {
    if (e.target === modal) {
        modal.classList.remove("active");
    }
});

// Close with Escape
document.addEventListener("keydown", function(e) {
    if (e.key === "Escape") {
        modal.classList.remove("active");
    }
});
