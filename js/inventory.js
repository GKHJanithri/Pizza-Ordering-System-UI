/* ═══════════════════════════════════════════
   Pizza Manager — inventory.js
   Ingredients table, alerts, stock update, add/edit/delete
   ═══════════════════════════════════════════ */

const PER_PAGE = 8;
const LOW_LIMIT = 5;   // stock at or below this = Low Stock

// ── Data (replace with API later) ──
let items = [
  { id: 1,  name: 'Mozzarella Cheese', category: 'Dairy',      stock: 15, unit: 'kg', emoji: '🧀' },
  { id: 2,  name: 'Tomato Sauce',      category: 'Sauce',      stock: 8,  unit: 'kg', emoji: '🥫' },
  { id: 3,  name: 'Mushrooms',         category: 'Vegetables', stock: 5,  unit: 'kg', emoji: '🍄' },
  { id: 4,  name: 'Bell Peppers',      category: 'Vegetables', stock: 12, unit: 'kg', emoji: '🫑' },
  { id: 5,  name: 'Olives',            category: 'Toppings',   stock: 3,  unit: 'kg', emoji: '🫒' },
  { id: 6,  name: 'Chicken Pieces',    category: 'Meat',       stock: 0,  unit: 'kg', emoji: '🍗' },
  { id: 7,  name: 'Pepperoni',         category: 'Meat',       stock: 10, unit: 'kg', emoji: '🍕' },
  { id: 8,  name: 'Flour',             category: 'Base',       stock: 25, unit: 'kg', emoji: '🌾' },
  { id: 9,  name: 'Onions',            category: 'Vegetables', stock: 18, unit: 'kg', emoji: '🧅' },
  { id: 10, name: 'Pizza Dough',       category: 'Base',       stock: 30, unit: 'kg', emoji: '🫓' },
  { id: 11, name: 'Fresh Basil',       category: 'Herbs',      stock: 9,  unit: 'kg', emoji: '🌿' },
  { id: 12, name: 'Oregano',           category: 'Herbs',      stock: 7,  unit: 'kg', emoji: '🌱' }
];

let nextId = 13;
let currentPage = 1;
let lowOnly = false;

// ── DOM ──
const itemsBody      = document.getElementById('itemsBody');
const pagination     = document.getElementById('pagination');
const showingText    = document.getElementById('showingText');
const searchInput    = document.getElementById('searchInput');
const categoryFilter = document.getElementById('categoryFilter');
const alertList      = document.getElementById('alertList');
const stockItem      = document.getElementById('stockItem');
const stockQty       = document.getElementById('stockQty');
const stockUnit      = document.getElementById('stockUnit');
const viewAllLink    = document.getElementById('viewAllLink');

// ── Helpers ──
function getStatus(stock) {
  if (stock <= 0) return 'out';
  if (stock <= LOW_LIMIT) return 'low';
  return 'in';
}

const statusLabel = { in: 'In Stock', low: 'Low Stock', out: 'Out of Stock' };

function fmtNum(n) {
  return Number.isInteger(n) ? n : parseFloat(n.toFixed(2));
}

function showToast(msg) {
  const t = document.createElement('div');
  t.className = 'toast';
  t.textContent = msg;
  document.body.appendChild(t);
  setTimeout(() => t.remove(), 2400);
}

function getFiltered() {
  const q   = searchInput.value.trim().toLowerCase();
  const cat = categoryFilter.value;

  return items.filter(i =>
    (!q   || i.name.toLowerCase().includes(q)) &&
    (!cat || i.category === cat) &&
    (!lowOnly || getStatus(i.stock) !== 'in')
  );
}

// ── KPI cards (low = low + out, same as the alerts list) ──
function renderKPIs() {
  const total = items.length;
  const inStock = items.filter(i => getStatus(i.stock) === 'in').length;
  const out = items.filter(i => getStatus(i.stock) === 'out').length;
  const low = items.filter(i => getStatus(i.stock) !== 'in').length;

  document.getElementById('kpiTotal').textContent = total;
  document.getElementById('kpiIn').textContent    = inStock;
  document.getElementById('kpiLow').textContent   = low;
  document.getElementById('kpiOut').textContent   = out;
}

// ── Table ──
function renderTable() {
  const list  = getFiltered();
  const last  = Math.max(1, Math.ceil(list.length / PER_PAGE));
  if (currentPage > last) currentPage = last;

  const start = (currentPage - 1) * PER_PAGE;
  const rows  = list.slice(start, start + PER_PAGE);

  if (rows.length === 0) {
    itemsBody.innerHTML = '<tr class="empty-row"><td colspan="7">No ingredients found.</td></tr>';
    showingText.textContent = 'Showing 0 of 0 items';
    renderPagination(list.length);
    return;
  }

  itemsBody.innerHTML = rows.map((i, idx) => {
    const st = getStatus(i.stock);
    return `
      <tr>
        <td>${start + idx + 1}</td>
        <td>
          <div class="item-cell">
            <span class="item-emoji">${i.emoji}</span>
            <span>${i.name}</span>
          </div>
        </td>
        <td><span class="cat ${i.category.toLowerCase()}">${i.category}</span></td>
        <td>${fmtNum(i.stock)}</td>
        <td>${i.unit}</td>
        <td><span class="status ${st}">${statusLabel[st]}</span></td>
        <td>
          <div class="actions">
            <button class="icon-btn-sq edit" data-edit="${i.id}" title="Edit">
              <i class="fa-solid fa-pen"></i>
            </button>
            <button class="icon-btn-sq del" data-del="${i.id}" title="Delete">
              <i class="fa-regular fa-trash-can"></i>
            </button>
          </div>
        </td>
      </tr>`;
  }).join('');

  showingText.textContent =
    `Showing ${start + 1} – ${start + rows.length} of ${list.length} items`;
  renderPagination(list.length);
}

// ── Pagination ──
function renderPagination(totalCount) {
  const last = Math.max(1, Math.ceil(totalCount / PER_PAGE));
  let html = `
    <button class="pg-btn" data-go="1" ${currentPage === 1 ? 'disabled' : ''}>
      <i class="fa-solid fa-angles-left"></i></button>
    <button class="pg-btn" data-go="${currentPage - 1}" ${currentPage === 1 ? 'disabled' : ''}>
      <i class="fa-solid fa-angle-left"></i></button>`;

  for (let p = 1; p <= last; p++) {
    html += `<button class="pg-btn ${p === currentPage ? 'active' : ''}" data-go="${p}">${p}</button>`;
  }

  html += `
    <button class="pg-btn" data-go="${currentPage + 1}" ${currentPage === last ? 'disabled' : ''}>
      <i class="fa-solid fa-angle-right"></i></button>
    <button class="pg-btn" data-go="${last}" ${currentPage === last ? 'disabled' : ''}>
      <i class="fa-solid fa-angles-right"></i></button>`;

  pagination.innerHTML = html;
}

pagination.addEventListener('click', e => {
  const btn = e.target.closest('[data-go]');
  if (!btn || btn.disabled) return;
  currentPage = parseInt(btn.dataset.go, 10);
  renderTable();
});

// ── Low stock alerts ──
function renderAlerts() {
  const low = items.filter(i => getStatus(i.stock) !== 'in');

  if (low.length === 0) {
    alertList.innerHTML = '<p class="alert-name" style="padding:10px 0;">All ingredients are well stocked 🎉</p>';
    return;
  }

  alertList.innerHTML = low.slice(0, 3).map(i => {
    const out = getStatus(i.stock) === 'out';
    return `
      <div class="alert-row">
        <span class="alert-emoji">${i.emoji}</span>
        <div>
          <p class="alert-name">${i.name}</p>
          <p class="alert-left ${out ? 'out' : ''}">
            ${out ? 'Out of Stock' : `${fmtNum(i.stock)} ${i.unit} left`}
          </p>
        </div>
      </div>`;
  }).join('');
}

viewAllLink.addEventListener('click', e => {
  e.preventDefault();
  lowOnly = !lowOnly;
  viewAllLink.textContent = lowOnly ? 'Show All ←' : 'View All →';
  currentPage = 1;
  renderTable();
  document.querySelector('.table-card').scrollIntoView({ behavior: 'smooth', block: 'start' });
});

// ── "Select Item" dropdown in Add Stock panel ──
function renderStockSelect() {
  const prev = stockItem.value;
  stockItem.innerHTML = items
    .map(i => `<option value="${i.id}">${i.name}</option>`)
    .join('');
  if (prev && items.some(i => String(i.id) === prev)) stockItem.value = prev;
}

function refreshAll() {
  renderKPIs();
  renderTable();
  renderAlerts();
  renderStockSelect();
}

// ── Filters ──
searchInput.addEventListener('input', () => { currentPage = 1; renderTable(); });
categoryFilter.addEventListener('change', () => { currentPage = 1; renderTable(); });

/* ═══════════ UPDATE STOCK PANEL ═══════════ */
document.getElementById('updateStockBtn').addEventListener('click', () => {
  const item = items.find(i => String(i.id) === stockItem.value);
  let qty = parseFloat(stockQty.value);
  const unit = stockUnit.value;

  if (!item) return showToast('Please select an item');
  if (isNaN(qty) || qty <= 0) return showToast('Enter a valid quantity');

  // kg <-> g conversion
  if (item.unit === 'kg' && unit === 'g') qty /= 1000;
  else if (item.unit === 'g' && unit === 'kg') qty *= 1000;
  else if (item.unit !== unit) return showToast(`Unit mismatch — ${item.name} is tracked in ${item.unit}`);

  item.stock = parseFloat((item.stock + qty).toFixed(3));
  refreshAll();
  showToast(`${item.name} updated: ${fmtNum(item.stock)} ${item.unit}`);
});

/* ═══════════ ADD / EDIT MODAL ═══════════ */
const itemModal = document.getElementById('itemModal');
const itemForm  = document.getElementById('itemForm');
const modalTitle= document.getElementById('modalTitle');
const editId    = document.getElementById('editId');

function openModal() {
  itemModal.classList.add('show');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  itemModal.classList.remove('show');
  document.body.style.overflow = '';
  itemForm.reset();
}

document.getElementById('addItemBtn').addEventListener('click', () => {
  modalTitle.textContent = 'Add New Ingredient';
  itemForm.reset();
  editId.value = '';
  openModal();
});

function openEdit(id) {
  const i = items.find(x => x.id === id);
  if (!i) return;
  modalTitle.textContent = 'Edit Ingredient';
  document.getElementById('fName').value     = i.name;
  document.getElementById('fCategory').value = i.category;
  document.getElementById('fStock').value    = i.stock;
  document.getElementById('fUnit').value     = i.unit;
  editId.value = i.id;
  openModal();
}

itemForm.addEventListener('submit', e => {
  e.preventDefault();

  const name  = document.getElementById('fName').value.trim();
  const cat   = document.getElementById('fCategory').value;
  const stock = parseFloat(document.getElementById('fStock').value);
  const unit  = document.getElementById('fUnit').value;

  if (!name || !cat || isNaN(stock) || stock < 0) {
    return showToast('Please fill in all fields');
  }

  if (editId.value) {
    const i = items.find(x => x.id === parseInt(editId.value, 10));
    Object.assign(i, { name, category: cat, stock, unit });
    showToast('Ingredient updated');
  } else {
    items.push({ id: nextId++, name, category: cat, stock, unit, emoji: '📦' });
    showToast('Ingredient added');
  }

  closeModal();
  refreshAll();
});

document.getElementById('modalClose').addEventListener('click', closeModal);
document.getElementById('modalCancel').addEventListener('click', closeModal);
itemModal.addEventListener('click', e => { if (e.target === itemModal) closeModal(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

/* ═══════════ EDIT / DELETE BUTTONS ═══════════ */
itemsBody.addEventListener('click', e => {
  const editBtn = e.target.closest('[data-edit]');
  const delBtn  = e.target.closest('[data-del]');

  if (editBtn) openEdit(parseInt(editBtn.dataset.edit, 10));

  if (delBtn) {
    const id = parseInt(delBtn.dataset.del, 10);
    const item = items.find(i => i.id === id);
    if (item && confirm(`Delete "${item.name}" from inventory?`)) {
      items = items.filter(i => i.id !== id);
      refreshAll();
      showToast('Ingredient deleted');
    }
  }
});

// ── Init ──
refreshAll();