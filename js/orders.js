/* ═══════════════════════════════════════════
   Pizza Manager — orders.js
   Orders table: filters, pagination, view modal
   ═══════════════════════════════════════════ */

const PER_PAGE = 8;

// ── First 8 orders exactly as in the design ──
const baseOrders = [
  ['#ORD1245', 'Nimal Perera',       2, 2850, '2026-12-02 18:45', 'Completed',        'Cash'],
  ['#ORD1244', 'Sasini Fernando',    3, 1950, '2026-12-02 17:20', 'Preparing',        'Card'],
  ['#ORD1243', 'Dinesh Silva',       1, 2700, '2026-12-02 16:50', 'Out for Delivery', 'Online'],
  ['#ORD1242', 'Dinuka Jayasinghe',  2, 1450, '2026-12-02 15:30', 'Completed',        'Cash'],
  ['#ORD1241', 'Tharushi Madushani', 1, 1800, '2026-12-02 14:25', 'Pending',          'Card'],
  ['#ORD1240', 'Vimukthi Silva',     3, 3250, '2026-12-02 13:40', 'Completed',        'Online'],
  ['#ORD1239', 'Hasitha Wijesinghe', 2, 2100, '2026-12-02 12:15', 'Preparing',        'Cash'],
  ['#ORD1238', 'Kalani Perera',      1,  950, '2026-12-02 11:50', 'Out for Delivery', 'Card']
];

const pizzaMenu = [
  ['Pepperoni', 1200], ['Margherita', 950], ['BBQ Chicken', 1350],
  ['Cheese Lovers', 1100], ['Mushroom', 1050], ['Seafood', 1450], ['Meat Feast', 1400]
];

const names = [
  'Amal Fernando', 'Nadeesha Perera', 'Kasun Silva', 'Ishara Jayawardena',
  'Roshan Bandara', 'Malsha Gunasekara', 'Chamara Dias', 'Sanduni Rathnayake',
  'Tharindu Weerasinghe', 'Nethmi Samarasinghe', 'Pasan Kumara', 'Ayesha Hameed'
];

const statuses = ['Completed', 'Completed', 'Completed', 'Preparing', 'Pending', 'Out for Delivery'];
const payments = ['Cash', 'Card', 'Online'];
const types    = ['Dine-in', 'Takeaway', 'Delivery'];

// ── Build the full 245 orders (#ORD1245 → #ORD1001) ──
function buildOrders() {
  const list = [];

  baseOrders.forEach((o, i) => {
    list.push({
      id: o[0], customer: o[1], items: o[2], total: o[3],
      date: o[4], status: o[5], payment: o[6], type: types[i % 3]
    });
  });

  for (let n = 1237; n >= 1001; n--) {
    const k = 1237 - n;
    const day  = 1 + Math.floor(k / 9);              // older orders → earlier dates
    const date = new Date(2026, 10, 30 - Math.floor(day / 2), 10 + (k % 10), (k * 7) % 60);
    const pad  = v => String(v).padStart(2, '0');
    list.push({
      id: '#ORD' + n,
      customer: names[k % names.length],
      items: 1 + (k % 3),
      total: 900 + ((k * 137) % 2600),
      date: `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())} ${pad(date.getHours())}:${pad(date.getMinutes())}`,
      status: statuses[k % statuses.length],
      payment: payments[k % 3],
      type: types[k % 3]
    });
  }
  return list;
}

const allOrders = buildOrders();
let filtered = [...allOrders];
let currentPage = 1;

// ── DOM ──
const ordersBody  = document.getElementById('ordersBody');
const pagination  = document.getElementById('pagination');
const showingText = document.getElementById('showingText');
const searchInput = document.getElementById('searchInput');
const typeFilter  = document.getElementById('typeFilter');
const statusFilter= document.getElementById('statusFilter');
const dateFrom    = document.getElementById('dateFrom');
const dateTo      = document.getElementById('dateTo');

// ── Helpers ──
const fmtMoney = v => 'Rs. ' + v.toLocaleString('en-US');
const itemsText = n => `${n} ${n === 1 ? 'Item' : 'Items'}`;

function statusClass(s) {
  return { 'Completed': 'completed', 'Preparing': 'preparing',
           'Out for Delivery': 'out', 'Pending': 'pending' }[s] || 'pending';
}

function showToast(msg) {
  const t = document.createElement('div');
  t.className = 'toast';
  t.textContent = msg;
  document.body.appendChild(t);
  setTimeout(() => t.remove(), 2400);
}

// ── Render table ──
function renderTable() {
  const start = (currentPage - 1) * PER_PAGE;
  const rows  = filtered.slice(start, start + PER_PAGE);

  if (rows.length === 0) {
    ordersBody.innerHTML =
      '<tr class="empty-row"><td colspan="9">No orders found.</td></tr>';
    showingText.textContent = 'Showing 0 of 0 orders';
    return;
  }

  ordersBody.innerHTML = rows.map((o, i) => `
    <tr>
      <td>${start + i + 1}</td>
      <td class="oid">${o.id}</td>
      <td>${o.customer}</td>
      <td>${itemsText(o.items)}</td>
      <td>${fmtMoney(o.total)}</td>
      <td>${o.date}</td>
      <td><span class="ostatus ${statusClass(o.status)}">${o.status}</span></td>
      <td>${o.payment}</td>
      <td class="center">
        <button class="btn-view" data-id="${o.id}">
          <i class="fa-regular fa-eye"></i> View
        </button>
      </td>
    </tr>
  `).join('');

  showingText.textContent =
    `Showing ${start + 1} – ${start + rows.length} of ${filtered.length} orders`;
}

// ── Render pagination ──
function renderPagination() {
  const last = Math.max(1, Math.ceil(filtered.length / PER_PAGE));
  const pages = new Set([1, last, currentPage - 1, currentPage, currentPage + 1]);
  if (currentPage <= 3) [1, 2, 3].forEach(p => pages.add(p));

  const sorted = [...pages].filter(p => p >= 1 && p <= last).sort((a, b) => a - b);

  let html = `
    <button class="pg-btn" data-go="1" ${currentPage === 1 ? 'disabled' : ''}>
      <i class="fa-solid fa-angles-left"></i></button>
    <button class="pg-btn" data-go="${currentPage - 1}" ${currentPage === 1 ? 'disabled' : ''}>
      <i class="fa-solid fa-angle-left"></i></button>`;

  let prev = 0;
  sorted.forEach(p => {
    if (p - prev > 1) html += '<span class="pg-dots">…</span>';
    html += `<button class="pg-btn ${p === currentPage ? 'active' : ''}" data-go="${p}">${p}</button>`;
    prev = p;
  });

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
  renderAll();
});

function renderAll() {
  renderTable();
  renderPagination();
}

// ── Filters ──
function applyFilters() {
  const q      = searchInput.value.trim().toLowerCase();
  const type   = typeFilter.value;
  const status = statusFilter.value;
  const from   = dateFrom.value;
  const to     = dateTo.value;

  filtered = allOrders.filter(o => {
    const day = o.date.slice(0, 10);
    return (!q || o.id.toLowerCase().includes(q) || o.customer.toLowerCase().includes(q))
        && (!type   || o.type === type)
        && (!status || o.status === status)
        && (!from   || day >= from)
        && (!to     || day <= to);
  });

  currentPage = 1;
  renderAll();
}

searchInput.addEventListener('input', applyFilters);
typeFilter.addEventListener('change', applyFilters);
statusFilter.addEventListener('change', applyFilters);

// ── Date range popover ──
const dateBtn  = document.getElementById('dateBtn');
const datePop  = document.getElementById('datePop');
const dateText = document.getElementById('dateBtnText');

dateBtn.addEventListener('click', e => {
  e.stopPropagation();
  datePop.classList.toggle('show');
});

datePop.addEventListener('click', e => e.stopPropagation());
document.addEventListener('click', () => datePop.classList.remove('show'));

document.getElementById('dateApply').addEventListener('click', () => {
  if (dateFrom.value || dateTo.value) {
    dateText.textContent = `${dateFrom.value || '…'} → ${dateTo.value || '…'}`;
  } else {
    dateText.textContent = 'Select Date Range';
  }
  datePop.classList.remove('show');
  applyFilters();
});

document.getElementById('dateClear').addEventListener('click', () => {
  dateFrom.value = '';
  dateTo.value = '';
  dateText.textContent = 'Select Date Range';
  datePop.classList.remove('show');
  applyFilters();
});

// ── Refresh button ──
const refreshBtn = document.getElementById('refreshBtn');
refreshBtn.addEventListener('click', () => {
  searchInput.value = '';
  typeFilter.value = '';
  statusFilter.value = '';
  dateFrom.value = '';
  dateTo.value = '';
  dateText.textContent = 'Select Date Range';

  refreshBtn.classList.add('spin');
  setTimeout(() => refreshBtn.classList.remove('spin'), 700);

  applyFilters();
  showToast('Orders refreshed');
});

/* ═══════════ VIEW ORDER MODAL ═══════════ */
const orderModal = document.getElementById('orderModal');
const modalBody  = document.getElementById('modalBody');
const modalTitle = document.getElementById('modalTitle');

function openModal(order) {
  const lines = [];
  let sum = 0;

  for (let i = 0; i < order.items; i++) {
    const p = pizzaMenu[(parseInt(order.id.slice(4), 10) + i) % pizzaMenu.length];
    lines.push(p);
    sum += p[1];
  }

  // adjust last line so item total matches the order total
  const diff = order.total - sum;
  lines[lines.length - 1] = [lines[lines.length - 1][0], lines[lines.length - 1][1] + diff];

  modalTitle.textContent = `Order ${order.id}`;
  modalBody.innerHTML = `
    <div class="m-grid">
      <div><div class="m-label">Customer</div><div class="m-value">${order.customer}</div></div>
      <div><div class="m-label">Order Date</div><div class="m-value">${order.date}</div></div>
      <div><div class="m-label">Status</div>
        <div class="m-value"><span class="ostatus ${statusClass(order.status)}">${order.status}</span></div></div>
      <div><div class="m-label">Payment</div><div class="m-value">${order.payment}</div></div>
      <div><div class="m-label">Order Type</div><div class="m-value">${order.type}</div></div>
      <div><div class="m-label">Items</div><div class="m-value">${itemsText(order.items)}</div></div>
    </div>
    <div class="m-items">
      ${lines.map(l => `<div><span>🍕 ${l[0]}</span><span>${fmtMoney(l[1])}</span></div>`).join('')}
      <div><span>Total</span><span>${fmtMoney(order.total)}</span></div>
    </div>
  `;

  orderModal.classList.add('show');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  orderModal.classList.remove('show');
  document.body.style.overflow = '';
}

ordersBody.addEventListener('click', e => {
  const btn = e.target.closest('.btn-view');
  if (!btn) return;
  const order = allOrders.find(o => o.id === btn.dataset.id);
  if (order) openModal(order);
});

document.getElementById('modalClose').addEventListener('click', closeModal);
document.getElementById('modalCloseBtn').addEventListener('click', closeModal);
document.getElementById('modalPrint').addEventListener('click', () => window.print());
orderModal.addEventListener('click', e => { if (e.target === orderModal) closeModal(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

// ── Init ──
renderAll();