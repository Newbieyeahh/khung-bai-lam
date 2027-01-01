renderNavbar("alerts");
renderFooter();

function renderAlerts() {
  const container = document.getElementById("alertsList");
  const alerts = getAlerts();

  if (alerts.length === 0) {
    container.innerHTML = `<div class="list-group-item text-muted">Chưa có ghi chú nào.</div>`;
    return;
  }

  container.innerHTML = alerts
    .map(
      (item) => `
      <div class="list-group-item d-flex justify-content-between align-items-center">
        <div>
          <strong>${item.city}:</strong> ${item.note}
        </div>
        <button class="btn btn-sm btn-outline-danger" onclick="deleteAlert(${item.id})">Xóa</button>
      </div>
    `
    )
    .join("");
}

function deleteAlert(id) {
  const updated = getAlerts().filter((item) => item.id !== id);
  saveAlerts(updated);
  renderAlerts();
}

document.getElementById("alertForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const city = document.getElementById("alertCity").value.trim();
  const note = document.getElementById("alertNote").value.trim();
  const alerts = getAlerts();
  alerts.push({ id: Date.now(), city, note });
  saveAlerts(alerts);
  e.target.reset();
  renderAlerts();
});

renderAlerts();
