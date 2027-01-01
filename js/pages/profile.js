renderNavbar("profile");
renderFooter();

// Thiết lập radio đơn vị hiện tại
const currentUnit = getUnit();
document.getElementById(currentUnit === "imperial" ? "unitF" : "unitC").checked = true;

document.getElementById("saveUnitBtn").addEventListener("click", () => {
  const selected = document.querySelector('input[name="unit"]:checked').value;
  setUnit(selected);
  alert("Đã lưu đơn vị nhiệt độ!");
});

// Hiển thị thông tin user
const user = getCurrentUser();
const profileInfo = document.getElementById("profileInfo");

if (user) {
  profileInfo.innerHTML = `
    <p class="mb-1"><strong>Tên:</strong> ${user.name}</p>
    <p class="mb-3"><strong>Email:</strong> ${user.email}</p>
    <button id="logoutBtn" class="btn btn-outline-danger btn-sm">Đăng xuất</button>
  `;
  document.getElementById("logoutBtn").addEventListener("click", () => {
    setCurrentUser(null);
    window.location.href = "index.html";
  });
} else {
  profileInfo.innerHTML = `
    <p class="text-muted">Bạn chưa đăng nhập.</p>
    <a href="login.html" class="btn btn-primary btn-sm">Đăng nhập ngay</a>
  `;
}
