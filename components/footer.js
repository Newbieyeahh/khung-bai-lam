// Component: Chân trang (Footer) dùng chung cho tất cả các trang
// Cách dùng: <div id="footer"></div> và gọi renderFooter()

function renderFooter() {
  const container = document.getElementById("footer");
  if (!container) return;

  container.innerHTML = `
    <footer class="bg-white border-top py-3 mt-5">
      <div class="container text-center text-muted small">
        <p class="mb-0">WeatherApp — Dự án mẫu HTML, CSS, JS & Bootstrap 5</p>
      </div>
    </footer>
  `;
}
