// Component: Thanh điều hướng (Navbar) dùng chung cho tất cả các trang
// Cách dùng: <div id="navbar"></div> và gọi renderNavbar("index")

function renderNavbar(activePage) {
  const container = document.getElementById("navbar");
  if (!container) return;

  const user = typeof getCurrentUser === "function" ? getCurrentUser() : null;

  const navItems = [
    { id: "index", label: "Trang chủ", href: "index.html" },
    { id: "search", label: "Tra cứu", href: "search.html" },
    { id: "forecast", label: "Dự báo 5 ngày", href: "forecast.html" },
    { id: "saved-cities", label: "Đã lưu", href: "saved-cities.html" },
    { id: "compare", label: "So sánh", href: "compare.html" },
    { id: "alerts", label: "Cảnh báo", href: "alerts.html" }
  ];

  const linksHtml = navItems
    .map(
      (item) => `
      <li class="nav-item">
        <a class="nav-link ${activePage === item.id ? "active fw-semibold" : ""}" href="${item.href}">
          ${item.label}
        </a>
      </li>`
    )
    .join("");

  const authHtml = user
    ? `
      <a class="btn btn-outline-light btn-sm me-2 ${activePage === "profile" ? "active" : ""}" href="profile.html">
        ${user.name}
      </a>
    `
    : `
      <a class="btn btn-outline-light btn-sm me-2" href="login.html">Đăng nhập</a>
      <a class="btn btn-warning btn-sm fw-semibold" href="register.html">Đăng ký</a>
    `;

  container.innerHTML = `
    <nav class="navbar navbar-expand-lg navbar-dark bg-primary shadow-sm">
      <div class="container">
        <a class="navbar-brand fw-bold" href="index.html">WeatherApp</a>
        <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#mainNavbar">
          <span class="navbar-toggler-icon"></span>
        </button>
        <div class="collapse navbar-collapse" id="mainNavbar">
          <ul class="navbar-nav me-auto mb-2 mb-lg-0">
            ${linksHtml}
          </ul>
          <div class="d-flex align-items-center">
            ${authHtml}
          </div>
        </div>
      </div>
    </nav>
  `;
}
