/* ==========================================================================
   Menu Management Page Logic — Pizza Manager
   Renders the pizza cards, wires up search / category / status filters and
   the grid/list toggle, and handles Add / Edit / Delete.
   Replace `pizzas` with a real API/database call whenever ready.
   ========================================================================== */

const DEFAULT_IMAGE = "images/pizza.jpg"; // used for every pizza without its own photo

const categories = ["Classic", "Veggie", "Special", "Non-Veg", "Cheese", "Spicy", "Seafood", "BBQ"];

let pizzas = [
  { id: 1, name: "Pepperoni Pizza",   description: "Classic pepperoni with mozzarella cheese.", category: "Classic", price: 2850, status: "Available", image: "images/Pepperoni_Pizza.jpg" },
  { id: 2, name: "Veggie Delight",    description: "Fresh vegetables with cheese.",            category: "Veggie",  price: 2600, status: "Available", image: "images/veggie-delight.jpg" },
  { id: 3, name: "Mushroom Feast",    description: "Loaded with mushrooms.",                    category: "Special", price: 2700, status: "Available", image: "images/Mushroom_Pizza.jpg" },
  { id: 4, name: "Meat Lovers",       description: "A perfect mix of meats.",                   category: "Non-Veg", price: 3200, status: "Available", image: "images/meat_pizza.jpg" },
  { id: 5, name: "Four Cheese Pizza", description: "Four types of cheese.",                     category: "Cheese",  price: 3000, status: "Available", image: "images/cheese_pizza.jpg" },
  { id: 6, name: "Spicy Chicken",     description: "Hot and spicy chicken pizza.",              category: "Spicy",   price: 2950, status: "Available", image: "images/chicken_pizza.jpg" },
  { id: 7, name: "Seafood Special",   description: "Shrimp and fresh seafood.",                 category: "Seafood", price: 3400, status: "Available", image: "images/seafood_pizza.jpg" },
  { id: 8, name: "BBQ Chicken",       description: "Smoky BBQ chicken pizza.",                  category: "BBQ",     price: 3100, status: "Available", image: "images/bbq_pizza.jpg" }
];

let nextId = 9;
let editingId = null;      // null = adding, number = editing that pizza
let uploadedImage = null;  // data URL of a newly chosen photo

/* ---------------- Helpers ---------------- */
function escapeHtml(text) {
  const div = document.createElement("div");
  div.textContent = text;
  return div.innerHTML;
}

function categoryClass(category) {
  const known = ["classic", "veggie", "special", "non-veg", "cheese", "spicy", "seafood", "bbq"];
  const slug = category.toLowerCase().replace(/[^a-z]+/g, "-");
  return "cat-" + (known.includes(slug) ? slug : "default");
}

function formatPrice(amount) {
  return "Rs. " + Number(amount).toLocaleString("en-US");
}

/* ---------------- Dropdowns ---------------- */
function populateCategoryDropdowns() {
  const filter = document.getElementById("categoryFilter");
  const field = document.getElementById("fieldCategory");

  categories.forEach((cat) => {
    filter.insertAdjacentHTML("beforeend", `<option value="${cat}">${cat}</option>`);
    field.insertAdjacentHTML("beforeend", `<option value="${cat}">${cat}</option>`);
  });
}

/* ---------------- Render cards ---------------- */
function renderMenu() {
  const search = document.getElementById("pizzaSearch").value.trim().toLowerCase();
  const category = document.getElementById("categoryFilter").value;
  const status = document.getElementById("statusFilter").value;

  const filtered = pizzas.filter((p) =>
    (search === "" || p.name.toLowerCase().includes(search)) &&
    (category === "all" || p.category === category) &&
    (status === "all" || p.status === status)
  );

  const grid = document.getElementById("menuGrid");

  if (filtered.length === 0) {
    grid.innerHTML = `<div class="menu-empty">No pizzas match your search.</div>`;
    return;
  }

  grid.innerHTML = filtered.map((p) => `
    <article class="pizza-card">
      <div class="pizza-image-wrap">
        <img src="${p.image}" alt="${escapeHtml(p.name)}" onerror="this.onerror=null; this.src='${DEFAULT_IMAGE}';" />
        <span class="pizza-badge ${categoryClass(p.category)}">${escapeHtml(p.category)}</span>
      </div>
      <div class="pizza-body">
        <div class="pizza-info">
          <h3 class="pizza-name">${escapeHtml(p.name)}</h3>
          <p class="pizza-desc">${escapeHtml(p.description)}</p>
        </div>
        <div class="pizza-meta">
          <span class="pizza-price">${formatPrice(p.price)}</span>
          <span class="status-pill status-${p.status.toLowerCase()}">${p.status}</span>
        </div>
        <div class="pizza-actions">
          <button class="btn-edit" onclick="openEditPizza(${p.id})"><i class="fa-solid fa-pen"></i> Edit</button>
          <button class="btn-delete" onclick="deletePizza(${p.id})"><i class="fa-solid fa-trash"></i> Delete</button>
        </div>
      </div>
    </article>
  `).join("");
}

/* ---------------- Grid / list toggle ---------------- */
function setView(view) {
  const grid = document.getElementById("menuGrid");
  grid.classList.toggle("list-view", view === "list");
  document.getElementById("gridViewBtn").classList.toggle("active", view === "grid");
  document.getElementById("listViewBtn").classList.toggle("active", view === "list");
}

/* ---------------- Modal ---------------- */
function showPreview(src) {
  const wrap = document.getElementById("imagePreviewWrap");
  if (src) {
    document.getElementById("imagePreview").src = src;
    wrap.style.display = "block";
  } else {
    wrap.style.display = "none";
  }
}

function openModal() {
  document.getElementById("pizzaOverlay").classList.add("open");
  document.getElementById("pizzaError").textContent = "";
}

function closeModal() {
  document.getElementById("pizzaOverlay").classList.remove("open");
  document.getElementById("pizzaForm").reset();
  document.getElementById("pizzaError").textContent = "";
  uploadedImage = null;
  editingId = null;
  showPreview(null);
}

function openAddPizza() {
  editingId = null;
  document.getElementById("pizzaForm").reset();
  document.getElementById("pizzaModalTitle").textContent = "Add New Pizza";
  document.getElementById("savePizzaBtn").textContent = "Add Pizza";
  showPreview(null);
  openModal();
}

function openEditPizza(id) {
  const pizza = pizzas.find((p) => p.id === id);
  if (!pizza) return;

  editingId = id;
  uploadedImage = null;
  document.getElementById("fieldName").value = pizza.name;
  document.getElementById("fieldDescription").value = pizza.description;
  document.getElementById("fieldCategory").value = pizza.category;
  document.getElementById("fieldPrice").value = pizza.price;
  document.getElementById("fieldStatus").value = pizza.status;
  document.getElementById("pizzaModalTitle").textContent = "Edit Pizza";
  document.getElementById("savePizzaBtn").textContent = "Save Changes";
  showPreview(pizza.image);
  openModal();
}

function handleImageChosen(e) {
  const file = e.target.files[0];
  if (!file) return;

  if (!file.type.startsWith("image/")) {
    document.getElementById("pizzaError").textContent = "Please choose an image file.";
    e.target.value = "";
    return;
  }

  const reader = new FileReader();
  reader.onload = () => {
    uploadedImage = reader.result;
    showPreview(uploadedImage);
    document.getElementById("pizzaError").textContent = "";
  };
  reader.readAsDataURL(file);
}

function handlePizzaSubmit(e) {
  e.preventDefault();
  const errorEl = document.getElementById("pizzaError");

  const name = document.getElementById("fieldName").value.trim();
  const description = document.getElementById("fieldDescription").value.trim();
  const category = document.getElementById("fieldCategory").value;
  const price = document.getElementById("fieldPrice").value;
  const status = document.getElementById("fieldStatus").value;

  if (!name || !description || !category || price === "") {
    errorEl.textContent = "Please fill in the name, description, category and price.";
    return;
  }
  if (Number(price) < 0) {
    errorEl.textContent = "Price can't be negative.";
    return;
  }

  if (editingId !== null) {
    const pizza = pizzas.find((p) => p.id === editingId);
    Object.assign(pizza, { name, description, category, price: Number(price), status });
    if (uploadedImage) pizza.image = uploadedImage;
  } else {
    pizzas.push({
      id: nextId++, name, description, category,
      price: Number(price), status,
      image: uploadedImage || DEFAULT_IMAGE
    });
  }

  closeModal();
  renderMenu();

  // This is where you'd call your real create/update API. Example:
  // fetch("/api/pizzas", { method: "POST", body: JSON.stringify({ name, description, category, price, status }) });
}

function deletePizza(id) {
  const pizza = pizzas.find((p) => p.id === id);
  if (!pizza) return;
  if (!confirm(`Delete "${pizza.name}" from the menu?`)) return;
  pizzas = pizzas.filter((p) => p.id !== id);
  renderMenu();
}

/* ---------------- Init ---------------- */
document.addEventListener("DOMContentLoaded", () => {
  populateCategoryDropdowns();
  renderMenu();

  document.getElementById("pizzaSearch").addEventListener("input", renderMenu);
  document.getElementById("categoryFilter").addEventListener("change", renderMenu);
  document.getElementById("statusFilter").addEventListener("change", renderMenu);

  document.getElementById("gridViewBtn").addEventListener("click", () => setView("grid"));
  document.getElementById("listViewBtn").addEventListener("click", () => setView("list"));

  document.getElementById("openAddPizzaBtn").addEventListener("click", openAddPizza);
  document.getElementById("closePizzaBtn").addEventListener("click", closeModal);
  document.getElementById("cancelPizzaBtn").addEventListener("click", closeModal);
  document.getElementById("pizzaForm").addEventListener("submit", handlePizzaSubmit);
  document.getElementById("fieldImage").addEventListener("change", handleImageChosen);

  document.getElementById("pizzaOverlay").addEventListener("click", (e) => {
    if (e.target.id === "pizzaOverlay") closeModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeModal();
  });
});