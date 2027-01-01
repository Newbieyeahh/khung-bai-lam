renderNavbar("compare");
renderFooter();

async function runCompare() {
  const a = document.getElementById("cityA").value.trim();
  const b = document.getElementById("cityB").value.trim();
  const container = document.getElementById("compareResult");

  const [weatherA, weatherB] = await Promise.all([
    fetchWeatherByCity(a),
    fetchWeatherByCity(b)
  ]);

  container.innerHTML = `
    <div class="col-md-6">${createWeatherCard(weatherA)}</div>
    <div class="col-md-6">${createWeatherCard(weatherB)}</div>
  `;
}

document.getElementById("compareForm").addEventListener("submit", (e) => {
  e.preventDefault();
  runCompare();
});

runCompare();
