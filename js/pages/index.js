renderNavbar("index");
renderFooter();

async function loadCurrentWeather(city = "Hà Nội") {
  const box = document.getElementById("currentWeatherBox");
  try {
    const w = await fetchWeatherByCity(city);
    box.innerHTML = `
      <div class="row align-items-center">
        <div class="col-md-7">
          <h2 class="mb-1">${w.name}, ${w.country}</h2>
          <p class="text-capitalize opacity-75 mb-3">${w.description}</p>
          <div class="temp-display">${formatTemp(w.temp)}</div>
          <p class="mt-2 mb-0 opacity-75">Cảm giác như ${formatTemp(w.feels_like)}</p>
        </div>
        <div class="col-md-5 text-md-end mt-3 mt-md-0">
          <img src="${getWeatherIconUrl(w.icon)}" alt="${w.description}" width="96" height="96">
          <div class="mt-2">Độ ẩm: <strong>${w.humidity}%</strong></div>
          <div>Gió: <strong>${w.wind} m/s</strong></div>
        </div>
      </div>
    `;
  } catch (err) {
    box.innerHTML = `<p class="mb-0 text-warning">${err.message}</p>`;
  }
}

document.getElementById("btnLocation").addEventListener("click", () => {
  if (!navigator.geolocation) {
    alert("Trình duyệt không hỗ trợ GPS.");
    return;
  }
  navigator.geolocation.getCurrentPosition(
    () => {
      // Ở bản nâng cao, bạn dùng tọa độ lat/lon gọi API OpenWeatherMap
      loadCurrentWeather("TP. Hồ Chí Minh");
    },
    () => alert("Không thể lấy vị trí. Đang hiển thị mặc định Hà Nội.")
  );
});

loadCurrentWeather();
