renderNavbar("saved-cities");
renderFooter();

async function renderSavedCities() {
  const container = document.getElementById("savedList");
  const cities = getSavedCities();

  if (cities.length === 0) {
    container.innerHTML = `<div class="col-12"><div class="alert alert-info">Chưa có thành phố nào được lưu.</div></div>`;
    return;
  }

  const cards = await Promise.all(
    cities.map(async (city) => {
      const w = await fetchWeatherByCity(city);
      return `<div class="col-sm-6 col-lg-4">${createWeatherCard(w, { showRemoveButton: true })}</div>`;
    })
  );

  container.innerHTML = cards.join("");
}

function handleRemoveCity(cityName) {
  removeSavedCity(cityName);
  renderSavedCities();
}

renderSavedCities();
