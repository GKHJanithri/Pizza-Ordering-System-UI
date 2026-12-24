/* ═══════════════════════════════════════════
   Pizza Manager — components.js
   Loads sidebar, topbar, and footer into pages with placeholders.
   Existing placeholder markup acts as a fallback when opened via file://.
   ═══════════════════════════════════════════ */

const componentBaseUrl = new URL('../components/', document.currentScript.src);

async function loadComponent(selector, fileName) {
  const target = document.querySelector(selector);
  if (!target) return;
  if (window.location.protocol === 'file:' && target.childElementCount > 0) return;
  try {
    const componentUrl = new URL(fileName, componentBaseUrl);
    const res = await fetch(componentUrl);
    if (!res.ok) throw new Error(`${res.status} ${componentUrl.pathname}`);
    target.innerHTML = await res.text();
  } catch (err) {
    console.error('Component load failed:', err.message,
      '— run the project with Live Server.');
  }
}

function setActiveNav() {
  const page = document.body.dataset.page || '';
  document.querySelectorAll('.sidebar .nav-item[data-page]').forEach(item => {
    item.classList.toggle('active', item.dataset.page === page);
  });
}

function bindMenuToggle() {
  const btn = document.getElementById('menuToggle');
  const sidebar = document.getElementById('sidebar');
  if (!btn || !sidebar) return;
  btn.addEventListener('click', () => {
    document.body.classList.toggle('sidebar-open');
  });
}

async function loadAllComponents() {
  await Promise.all([
    loadComponent('#sidebar-placeholder', 'sidebar.html'),
    loadComponent('#topbar-placeholder',  'topbar.html'),
    loadComponent('#footer-placeholder',  'footer.html')
  ]);
  setActiveNav();
  bindMenuToggle();
  document.dispatchEvent(new Event('componentsLoaded'));
}

document.addEventListener('DOMContentLoaded', loadAllComponents);