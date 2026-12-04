# Pizza-Ordering-System-UI

# 🍕 Pizza Manager — Pizza Ordering System UI

A modern, responsive **Pizza Management System** frontend, designed and developed for **EGOTECH WORLD**. It is a multi-page UI built from Figma designs using HTML, CSS, JavaScript and Bootstrap, with no build tools required.

---

## 🚀 Tech Stack

| Technology | Version | Purpose |
|---|---|---|
| HTML5 | — | Page structure |
| CSS3 | — | Styling and layout |
| JavaScript (ES6+) | — | Interactivity and data rendering |
| Bootstrap | 5.3.3 | Base styles and future grid usage |
| Font Awesome | 6.5.1 | Icons |
| Chart.js | 4.4.1 | Dashboard sales chart |
| Google Fonts | Poppins, Caveat | Body font and script headings |
| Figma | — | UI design |

---

## 📁 Project Structure

| Path | Description |
|---|---|
| `components/sidebar.html` | Dark left sidebar with logo, navigation and logout, shared by every page |
| `components/topbar.html` | Hamburger menu, search box, notifications and admin chip, shared by every page |
| `components/footer.html` | EgoTECH World footer, shared by every page |
| `images/` | Logo, admin avatar, banner and promo photos, and pizza photos (bbq, cheese, chicken, meat, mushroom, pepperoni, seafood and others) |
| `js/components.js` | Loads the sidebar, topbar and footer into each page and highlights the active menu item |
| `js/dashboard.js` | Dashboard chart, recent orders, top pizzas and inventory rendering |
| `js/menu.js` | Menu Management page logic |
| `js/orders.js` | Orders table, filters, pagination and order details modal |
| `styles/components.css` | Shared styles for the sidebar, topbar, footer and colour variables |
| `styles/dashboard.css` | Dashboard page styles |
| `styles/menu.css` | Menu Management page styles |
| `styles/orders.css` | Orders page styles |
| `dashboard.html` | 📊 Dashboard page |
| `menu.html` | 🍽️ Menu Management page |
| `orders.html` | 🛒 Orders Management page |
| `README.md` | Project documentation |

---

## 📄 Pages Overview

### ✅ Completed Pages

| Page | File | Description |
|---|---|---|
| Dashboard | `dashboard.html` | Welcome banner, KPI cards, sales overview chart, recent orders, top selling pizzas, inventory status and promo card |
| Menu Management | `menu.html` | Pizza menu management page |
| Orders | `orders.html` | Orders management with KPI cards, filters, a paginated orders table and an order details modal |

### 🔜 Planned Pages

| Page | File | Description |
|---|---|---|
| Inventory | `inventory.html` | Ingredient stock management |
| Reports | `reports.html` | Sales and business reports |
| Settings | `settings.html` | System configuration |
| Sign In | `signin.html` | Login page, which the sidebar Logout link points to |

---

## 🏗️ Architecture

### Shared Component System

Every page uses three shared HTML components, loaded dynamically with fetch() in `js/components.js`. Each page needs three placeholder divs with the ids `sidebar-placeholder`, `topbar-placeholder` and `footer-placeholder`.

Active sidebar highlighting is automatic. Each page body has a `data-page` attribute (for example dashboard, menu or orders) that matches the `data-page` on the matching sidebar link, and `components.js` adds the active class to that link.

The topbar includes a hamburger button. On screens narrower than 992px the sidebar is hidden, and the hamburger toggles it open and closed.

### CSS Architecture

`styles/components.css` holds the colour variables, the app layout, and the sidebar, topbar and footer styles. Every page must load it first, then its own page stylesheet. Page stylesheets only add page-specific styles and should not edit the shared ones.

### Adding a New Page

| Step | Action |
|---|---|
| 1 | Create the page HTML file and set the body `data-page` to the matching sidebar value |
| 2 | Link `components.css` first, then the page stylesheet |
| 3 | Add the three placeholder divs for sidebar, topbar and footer, with the page content inside the main area |
| 4 | Load `components.js` before the page script |
| 5 | Create the page stylesheet and the page script |

---

## 🎨 Design System

### Colour Palette

| Variable | Hex | Usage |
|---|---|---|
| `--orange` | `#f97316` | Primary brand colour, buttons, active menu item |
| `--orange-dark` | `#ea580c` | Hover states |
| `--orange-light` | `#fff1e6` | Soft backgrounds and hover tints |
| `--amber` | `#f5a623` | Top selling progress bars |
| `--dark` | `#1c1c1c` | Sidebar and banner background |
| `--cream` | `#fdf6f0` | Page background |
| `--card` | `#ffffff` | Cards |
| `--text` | `#1f1f1f` | Primary text |
| `--text-muted` | `#6b7280` | Secondary text |
| `--border` | `#eee3d9` | Borders and dividers |
| `--green` | `#16a34a` | Positive changes and healthy stock |
| `--red` | `#ef4444` | Alerts and low stock |
| Footer | `#0b3b50` | Footer background |

### Typography

| Use | Font |
|---|---|
| Body and headings | Poppins, weights 400 to 800 |
| Script headings (Welcome Back, Good Mood) | Caveat |

### Sidebar Navigation

| Label | Icon | `data-page` | File | Status |
|---|---|---|---|---|
| Dashboard | house | `dashboard` | `dashboard.html` | ✅ Done |
| Menu Management | utensils | `menu` | `menu.html` | ✅ Done |
| Orders | cart | `orders` | `orders.html` | ✅ Done |
| Inventory | envelope | `inventory` | `inventory.html` | 🔜 Planned |
| Reports | chart | `reports` | `reports.html` | 🔜 Planned |
| Settings | gear | `settings` | `settings.html` | 🔜 Planned |
| Logout | sign-out | — | `signin.html` | 🔜 Planned |

---

## 📊 Dashboard Features

| Section | Description |
|---|---|
| Welcome Banner | Dark banner with a script greeting and a pizza photo that fades in from the right |
| KPI Cards | Total Orders, Total Sales, Popular Pizza and Current Stock Alerts, each with a coloured corner shape |
| Sales Overview | Orange gradient line chart (Chart.js) for the last 7 days with a range selector |
| Recent Orders | Table of the latest 5 orders with coloured status badges |
| Top Selling Pizzas | Progress bars showing sales per pizza |
| Inventory Status | Stock level bars, turning red when stock is low |
| Promo Card | "Good Mood!" photo card |

---

## 🛒 Orders Page Features

| Feature | Description |
|---|---|
| Page Banner | Peach banner with the cart icon and a date range selector |
| KPI Cards | Total Orders, Total Revenue, Completed Orders and Pending Orders |
| Order Type Filter | Filter by Dine-in, Takeaway or Delivery |
| Status Filter | Filter by Completed, Preparing, Out for Delivery or Pending |
| Date Range Filter | From and To date popover with Apply and Clear |
| Search | Real-time search by Order ID or customer name |
| Refresh Button | Clears all filters with a spinning icon and a confirmation toast |
| Orders Table | 245 orders, 8 per page, with status badges that include a dot indicator |
| Pagination | First, previous, numbered pages with an ellipsis, next and last, plus a Showing text |
| View Order | Modal with customer, date, status, payment, order type and item lines, with a Print button |
| Keyboard and Click | Esc key and clicking outside both close the modal |

---

## 🍽️ Menu Management

The menu page shows and manages the pizza menu, using the pizza photos stored in the images folder.

---

## 🛠️ How to Run

### Live Server (Required)

| Step | Action |
|---|---|
| 1 | Open the project folder in VS Code |
| 2 | Install the Live Server extension if it is not installed |
| 3 | Right-click `dashboard.html` and choose Open with Live Server |
| 4 | The page opens at http://127.0.0.1:5500/dashboard.html |

The shared components load with fetch(), so opening a page directly from the file system will not show the sidebar, topbar or footer. Always run the project through Live Server.

---

## 🖼️ Photo Placeholders

| Image | Used In |
|---|---|
| `images/logo.png` | Sidebar logo |
| `images/admin.jpg` | Topbar admin avatar |
| `images/banner-pizza.jpg` | Dashboard welcome banner |
| `images/promo-pizza.jpg` | Dashboard "Good Mood!" card |
| Pizza photos (bbq, cheese, chicken, meat, mushroom, pepperoni, seafood) | Menu page and top selling pizza icons |

Every photo spot has a fallback icon, so pages still look correct while images are missing.

---

## 🔗 Page Flow

| From | To | Trigger |
|---|---|---|
| Any page | Dashboard, Menu, Orders | Sidebar navigation |
| Orders | Order details modal | View button |
| Dashboard | Orders | Recent Orders, View All link |
| Dashboard | Reports | Top Selling, View Report link |
| Dashboard | Inventory | Inventory Status, View Details link |
| Any page | Sign In (planned) | Sidebar Logout |

---

## 🤝 Team and Contribution

| Guideline | Detail |
|---|---|
| Repository | Shared GitHub repository, pull before starting new work |
| Shared files | Do not edit the three component files or `components.css` for page-specific changes |
| Page work | Each page has its own HTML, CSS and JS files |
| Git workflow | Pull from origin main, commit page work, then push |

---

## 🔮 Future Improvements

| Item | Description |
|---|---|
| Inventory page | Ingredient stock tracking with low stock alerts |
| Reports page | Sales and order reports with export |
| Settings page | Business and account settings |
| Sign In page | Login screen to match the Logout link |
| Backend integration | Replace sample data with real API calls |
| Authentication | User login and role-based access |
| Real-time orders | Live order status updates |

---

## 🏢 Company

**EgoTECH World Pvt Ltd**
Developing ready made and custom solutions for modern challenges.

---

## 📅 Project Info

| Info | Detail |
|---|---|
| Project | Pizza Manager, Pizza Ordering System UI |
| Company | EGOTECHWORLD PVT LTD |
| Year | 2026 |
| Stack | HTML, CSS, JavaScript, Bootstrap |
| Charts | Chart.js 4.4.1 |
| Icons | Font Awesome 6.5.1 |
| Pages Done | 3 of 7 (Dashboard, Menu, Orders) |
| Status | 🟡 In Progress |

---

*© 2026 egotechworld.com — EGOTECHWORLD PVT LTD. All Rights Reserved.*