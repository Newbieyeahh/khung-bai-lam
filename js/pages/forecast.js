renderNavbar("forecast");
renderFooter();

const list = document.getElementById("forecastList");
const forecast = getMockForecast5Days();

list.innerHTML = forecast
  .map(
    (item) => `
    <div class="col-6 col-md-4 col-lg">
      <div class="card weather-card shadow-sm text-center p-3 h-100">
        <h6 class="fw-semibold">${item.day}</h6>
        <img src="${getWeatherIconUrl(item.icon)}" alt="${item.description}" width="56" height="56" class="mx-auto">
        <div class="fs-4 fw-bold text-primary">${formatTemp(item.temp)}</div>
        <p class="small text-muted mb-1">${item.description}</p>
        <span class="small text-secondary">Độ ẩm: ${item.humidity}%</span>
      </div>
    </div>
  `
  )
  .join("");
