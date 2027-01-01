renderNavbar("search");
renderFooter();

function handleSaveCity(cityName) {
  const added = addSavedCity(cityName);
  alert(added ? `Đã lưu ${cityName} vào danh sách yêu thích!` : `${cityName} đã có trong danh sách.`);
}

document.getElementById("searchForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  const city = document.getElementById("cityInput").value.trim();
  const msg = document.getElementById("searchMessage");
  const result = document.getElementById("searchResult");

  msg.innerHTML = "";
  result.innerHTML = "<p>Đang tìm...</p>";

  try {
    const weather = await fetchWeatherByCity(city);
    result.innerHTML = `<div class="col-md-5">${createWeatherCard(weather, { showSaveButton: true })}</div>`;
  } catch (err) {
    result.innerHTML = "";
    msg.innerHTML = `<div class="alert alert-danger">${err.message}</div>`;
  }
});
