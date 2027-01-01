// Component: Thẻ thời tiết (Weather Card) tái sử dụng
// Dùng được ở search.html, saved-cities.html, compare.html...

function createWeatherCard(weather, options = {}) {
  const { showSaveButton = false, showRemoveButton = false } = options;

  const actionButton = showSaveButton
    ? `<button class="btn btn-sm btn-outline-primary mt-2" onclick="handleSaveCity('${weather.name}')">Lưu yêu thích</button>`
    : showRemoveButton
    ? `<button class="btn btn-sm btn-outline-danger mt-2" onclick="handleRemoveCity('${weather.name}')">Xóa</button>`
    : "";

  return `
    <div class="card weather-card shadow-sm h-100">
      <div class="card-body text-center">
        <h5 class="card-title mb-1">${weather.name} <span class="text-muted small">(${weather.country})</span></h5>
        <img src="${getWeatherIconUrl(weather.icon)}" alt="${weather.description}" width="64" height="64">
        <div class="fs-2 fw-bold text-primary">${formatTemp(weather.temp)}</div>
        <p class="text-capitalize text-muted mb-2">${weather.description}</p>
        <div class="d-flex justify-content-around small text-secondary border-top pt-2">
          <span>Độ ẩm: <strong>${weather.humidity}%</strong></span>
          <span>Gió: <strong>${weather.wind} m/s</strong></span>
        </div>
        ${actionButton}
      </div>
    </div>
  `;
}
