const KEY = 'pizzaSettings';
const $ = id => document.getElementById(id);
// Every setting except the password and file picker
const fields = [...document.querySelectorAll('input[id], select[id]')]
  .filter(el => !['search', 'password', 'logo'].includes(el.id));

let saved = {};
try { saved = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) {}

function toast(message) {
  $('toast').textContent = message;
  $('toast').classList.add('show');
  clearTimeout(toast.timer);
  toast.timer = setTimeout(() => $('toast').classList.remove('show'), 2500);
}

function store(message) {
  try {
    localStorage.setItem(KEY, JSON.stringify(saved));
    toast(message);
  } catch (e) {
    toast('Could not save. Browser storage is full or blocked.');
  }
}

const valueOf = el => el.type === 'checkbox' ? el.checked : el.value;

function showInfo() {
  ['phone', 'email', 'address'].forEach(id => $(id + 'Text').textContent = saved[id] ?? $(id).value);
}

function showLogo() {
  if (!saved.logo) return;
  const currentLogo = document.querySelector('.sidebar-brand .brand-logo, .sidebar-brand .brand-logo-fallback');
  if (!currentLogo) return;
  const img = document.createElement('img');
  img.src = saved.logo;
  img.alt = 'Restaurant logo';
  img.className = 'brand-logo';
  currentLogo.replaceWith(img);
}

// Load saved values
fields.forEach(el => {
  if (saved[el.id] === undefined) return;
  if (el.type === 'checkbox') el.checked = saved[el.id];
  else el.value = saved[el.id];
});
showInfo();
showLogo();
document.addEventListener('componentsLoaded', showLogo);

// Tabs
document.querySelectorAll('[data-tab]').forEach(tab => tab.onclick = () => {
  document.querySelectorAll('[data-tab]').forEach(t => t.classList.toggle('active', t === tab));
  document.querySelectorAll('.panel').forEach(p => p.hidden = p.id !== tab.dataset.tab);
});

// Save buttons: each one saves only its own form
document.querySelectorAll('form').forEach(form => form.onsubmit = e => {
  e.preventDefault();
  form.querySelectorAll('input[id], select[id]').forEach(el => {
    if (fields.includes(el)) saved[el.id] = valueOf(el);
  });
  showInfo();
  // The password is never stored in the browser; that needs a server
  const passwordTyped = form.id === 'account' && $('password').value;
  store(passwordTyped ? 'Account saved. Password change needs a server.' : 'Changes saved');
  if (form.id === 'account') $('password').value = '';
});

// Switches save immediately
document.querySelectorAll('.toggle input').forEach(el => el.onchange = () => {
  saved[el.id] = el.checked;
  store('Preference saved');
});

$('logo').onchange = e => {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    saved.logo = reader.result;
    showLogo();
    store('Logo updated');
  };
  reader.readAsDataURL(file);
};

$('download').onclick = () => {
  const link = document.createElement('a');
  link.href = URL.createObjectURL(new Blob([JSON.stringify(saved, null, 2)], { type: 'application/json' }));
  link.download = 'pizza-settings-backup.json';
  link.click();
  URL.revokeObjectURL(link.href);
};

// Search highlights matching settings by hiding the other rows
document.addEventListener('input', e => {
  if (!e.target.matches('.topbar .search-box input')) return;
  const text = e.target.value.toLowerCase();
  document.querySelectorAll('.card label:not(.btn)').forEach(row =>
    row.hidden = !row.firstChild.textContent.toLowerCase().includes(text));
});