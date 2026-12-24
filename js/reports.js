const pizzas = [
  ['Pepperoni Pizza', 68250, 28, 'Pepperoni_Pizza.jpg'],
  ['Margherita Pizza', 52400, 21, 'pizza.jpg'],
  ['BBQ Chicken Pizza', 45600, 19, 'meat_pizza.jpg'],
  ['Four Cheese Pizza', 37800, 15, 'pizza.jpg'],
  ['Veggie Delight', 32700, 13, 'Mushroom_Pizza.jpg']
];
const sales = [
  ['2026-12-02', '#ORD1245', 'Nimal Perera', 2850, 'Cash'],
  ['2026-12-02', '#ORD1244', 'Sasini Fernando', 1950, 'Card'],
  ['2026-12-02', '#ORD1243', 'Dinesh Silva', 2700, 'Online'],
  ['2026-12-02', '#ORD1242', 'Dinuka Jayasinghe', 1450, 'Cash'],
  ['2026-12-02', '#ORD1241', 'Tharushi Madushani', 1800, 'Card']
];

const $ = id => document.getElementById(id);
const rs = n => 'Rs. ' + n.toLocaleString('en-US');

function render(text = '') {
  const match = row => row.join(' ').toLowerCase().includes(text.toLowerCase());

  $('pizzas').innerHTML = pizzas.filter(match).map(([name, amount, pct, img]) =>
    `<li><img src="images/${img}" alt="${name}">
      <div><b>${name}</b><div class="bar"><div style="width:${pct * 2.8}%"></div></div></div>
      <span>${rs(amount)}</span><span>${pct}%</span></li>`).join('') || '<li>No pizzas match your search.</li>';

  $('sales').innerHTML = sales.filter(match).map(([date, id, name, amount, pay]) =>
    `<tr><td>${date}</td><td>${id}</td><td>${name}</td><td>${rs(amount)}</td><td>${pay}</td></tr>`).join('')
    || '<tr><td colspan="5">No sales match your search.</td></tr>';
}

function drawChart() {
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const x = i => 60 + i * 102;
  const y = v => 210 - v * 1.25; // values are in thousands

  let svg = [0, 50, 100, 150].map(v =>
    `<line x1="60" x2="672" y1="${y(v)}" y2="${y(v)}" stroke="#eee6df"/><text x="10" y="${y(v) + 4}">${v ? v + 'k' : 0}</text>`).join('');
  svg += days.map((d, i) =>
    `<line x1="${x(i)}" x2="${x(i)}" y1="${y(150)}" y2="210" stroke="#eee6df"/><text x="${x(i)}" y="238" text-anchor="middle">${d}</text>`).join('');

  const series = (data, color, label) => {
    const points = data.map((v, i) => `${x(i)},${y(v)}`).join(' ');
    return `<polygon points="60,210 ${points} 672,210" fill="${color}" opacity=".12"/>
      <polyline points="${points}" fill="none" stroke="${color}" stroke-width="3"/>` +
      data.map((v, i) => `<circle cx="${x(i)}" cy="${y(v)}" r="6" fill="${color}"><title>${label}, ${days[i]}: ${v}k</title></circle>`).join('');
  };

  $('chart').innerHTML = svg
    + series([35, 52, 68, 50, 74, 101, 93], '#ffcaa0', 'Last period')
    + series([57, 73, 101, 77, 102, 130, 121], '#ff6b0a', 'This period');
}

// Downloads a CSV file, which opens in Excel
$('excel').onclick = () => {
  const rows = [['Date', 'Order ID', 'Customer', 'Amount (Rs.)', 'Payment Method'], ...sales];
  const link = document.createElement('a');
  link.href = URL.createObjectURL(new Blob([rows.map(r => r.join(',')).join('\n')], { type: 'text/csv' }));
  link.download = 'sales-report.csv';
  link.click();
  URL.revokeObjectURL(link.href);
};

// Choose "Save as PDF" in the print window
$('pdf').onclick = () => window.print();
document.addEventListener('input', e => {
  if (e.target.matches('.topbar .search-box input')) render(e.target.value);
});

render();
drawChart();