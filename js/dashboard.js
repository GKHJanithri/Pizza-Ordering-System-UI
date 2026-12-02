/* ═══════════════════════════════════════════
   Pizza Manager — dashboard.js
   Chart + recent orders + top pizzas + inventory
   ═══════════════════════════════════════════ */

// ── Sample data (replace with API later) ──
const salesData = {
  labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
  values: [50000, 68000, 100000, 72000, 102000, 135000, 120000]
};

const recentOrders = [
  { id: '#ORD1245', customer: 'Nimal Perera',      total: 'Rs. 2,850', status: 'Preparing', time: '12:15 PM' },
  { id: '#ORD1244', customer: 'Sasini Fernando',   total: 'Rs. 1,950', status: 'Delivered', time: '11:50 AM' },
  { id: '#ORD1243', customer: 'Dinesh Silva',      total: 'Rs. 2,700', status: 'Delivered', time: '11:30 AM' },
  { id: '#ORD1242', customer: 'Dinuka Jayasinghe', total: 'Rs. 1,450', status: 'Preparing', time: '11:20 AM' },
  { id: '#ORD1241', customer: 'Tharushi Madushani',total: 'Rs. 1,800', status: 'Pending',   time: '10:55 AM' }
];

const topPizzas = [
  { name: 'Pepperoni',    sales: 78, max: 100, img: '' },
  { name: 'Margherita',   sales: 65, max: 100, img: '' },
  { name: 'BBQ Chicken',  sales: 52, max: 100, img: '' }
];

const inventory = [
  { name: 'Tomatoes',  emoji: '🍅', pct: 80 },
  { name: 'Cheese',    emoji: '🧀', pct: 65 },
  { name: 'Mushrooms', emoji: '🍄', pct: 20 }
];

// ── Sales line chart ──
function initSalesChart() {
  const canvas = document.getElementById('salesChart');
  if (!canvas || typeof Chart === 'undefined') return;

  const ctx = canvas.getContext('2d');
  const gradient = ctx.createLinearGradient(0, 0, 0, 230);
  gradient.addColorStop(0, 'rgba(249,115,22,0.30)');
  gradient.addColorStop(1, 'rgba(249,115,22,0.02)');

  new Chart(ctx, {
    type: 'line',
    data: {
      labels: salesData.labels,
      datasets: [{
        data: salesData.values,
        borderColor: '#f97316',
        backgroundColor: gradient,
        borderWidth: 2,
        pointBackgroundColor: '#f97316',
        pointRadius: 4,
        pointHoverRadius: 6,
        fill: true,
        tension: 0.35
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false },
        tooltip: {
          callbacks: { label: c => ' Rs. ' + c.parsed.y.toLocaleString() }
        }
      },
      scales: {
        y: {
          beginAtZero: true,
          max: 150000,
          ticks: {
            stepSize: 50000,
            font: { size: 10 },
            callback: v => v === 0 ? '0' : (v / 1000) + 'k'
          },
          grid: { color: '#f3ebe3' }
        },
        x: { grid: { color: '#f3ebe3' }, ticks: { font: { size: 11 } } }
      }
    }
  });
}

// ── Recent orders table ──
function renderOrders() {
  const body = document.getElementById('ordersBody');
  if (!body) return;
  body.innerHTML = recentOrders.map(o => `
    <tr>
      <td class="order-id">${o.id}</td>
      <td>${o.customer}</td>
      <td>${o.total}</td>
      <td><span class="status ${o.status.toLowerCase()}">${o.status}</span></td>
      <td>${o.time}</td>
    </tr>
  `).join('');
}

// ── Top selling pizzas ──
function renderTopPizzas() {
  const list = document.getElementById('topPizzas');
  if (!list) return;
  list.innerHTML = topPizzas.map(p => {
    const icon = p.img
      ? `<img src="${p.img}" alt="${p.name}">`
      : '🍕';
    return `
      <div class="bar-row">
        <div class="bar-icon">${icon}</div>
        <div class="bar-info">
          <p class="bar-name">${p.name}</p>
          <div class="bar-track">
            <div class="bar-fill amber" style="width:${(p.sales / p.max) * 100}%"></div>
          </div>
        </div>
        <span class="bar-value">${p.sales} sales</span>
      </div>`;
  }).join('');
}

// ── Inventory status ──
function renderInventory() {
  const list = document.getElementById('inventoryList');
  if (!list) return;
  list.innerHTML = inventory.map(i => `
    <div class="inv-row">
      <div class="bar-icon">${i.emoji}</div>
      <span class="inv-name">${i.name}</span>
      <div class="bar-track">
        <div class="bar-fill ${i.pct < 30 ? 'danger' : 'green'}"
          style="width:${i.pct}%"></div>
      </div>
      <span class="bar-value">${i.pct}%</span>
    </div>
  `).join('');
}

document.addEventListener('DOMContentLoaded', () => {
  renderOrders();
  renderTopPizzas();
  renderInventory();
  initSalesChart();
});